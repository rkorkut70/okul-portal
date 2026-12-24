import React, { useEffect, useMemo, useState } from 'react';
import {
  Mic,
  Upload,
  FolderOpen,
  ExternalLink,
  Search,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Settings,
  Volume2,
  UserCheck,
  Calendar,
  Link2,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  addSpeakingAudioRecord,
  deleteSpeakingAudioRecord,
  getAudioUploadScriptUrl,
  getSpeakingAudioRecords,
  saveAudioUploadScriptUrl,
  SPEAKING_AUDIO_EVENT,
} from '../../utils/firestoreSync';
import { addAuditLog } from '../../utils/auditLog';
import { formatTurkishDate } from '../../utils/dateFormat';
import { ACADEMIC_STAFF } from '../../data/schoolData';
import type { SpeakingAudioRecord, SpeakingExamType } from '../../types';

const SES_ROOT_URL = 'https://drive.google.com/drive/folders/1VS8IjWLVlyGLz5aP6OGvu8UlTd69M6gN';

const EXAM_CATEGORIES: Array<{
  id: SpeakingExamType;
  label: string;
  folderUrl: string;
  subFolders?: string[];
}> = [
  {
    id: 'sozlu-sinav',
    label: 'Sözlü Sınav',
    folderUrl: 'https://drive.google.com/drive/folders/1kCh7oroRWUS-VmegbWIm42gUgt0SdIIv',
  },
  {
    id: 'ara-sinav',
    label: 'Ara Sınav',
    folderUrl: 'https://drive.google.com/drive/folders/16xK9lIDIDyjdROxVLsYH3kGiv2zDxQiE',
    subFolders: [
      'Ara-Sinav-1',
      'Ara-Sinav-2',
      'Ara-Sinav-3',
      'Ara-Sinav-4',
      'Ara-Sinav-5',
      'Ara-Sinav-6',
    ],
  },
  {
    id: 'final',
    label: 'Final',
    folderUrl: 'https://drive.google.com/drive/folders/1uGcDoPKA8B85ZxwhFGAsRgptPinpRhs_',
  },
  {
    id: 'quiz',
    label: 'Quiz',
    folderUrl: 'https://drive.google.com/drive/folders/1y3ScLf6VKYayAtWIz73udfMz5WaC4CJo',
  },
  {
    id: 'ydys',
    label: 'YDYS',
    folderUrl: 'https://drive.google.com/drive/folders/1zGb6YJgeD0HnFeHbGflddVaR91O3I1uy',
  },
];

const BRANCH_OPTIONS = [
  'İHS 101', 'İHS 102', 'İHS 103', 'İHS 104', 'İHS 105', 'İHS 106',
  'İHS 107', 'İHS 108', 'İHS 109', 'İHS 110', 'İHS 111', 'İHS 112',
  'İHS 113', 'İHS 114', 'İHS 115', 'İHS 116', 'İHS 117',
  'AHS 101', 'AHS 102', 'AHS 103',
  'FHS 101', 'FHS 102', 'FHS 103',
];

const YDYS_ROOM_OPTIONS = Array.from({ length: 18 }, (_, i) => `D${i + 1}`);

const MAX_ARCHIVE_BYTES = 100 * 1024 * 1024; // 100 MB

function isAllowedArchiveFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return name.endsWith('.zip') || name.endsWith('.rar');
}

function buildGeneratedArchiveName(params: {
  branch: string;
  examDate: string;
  examLabel: string;
  subFolder?: string;
  title?: string;
  originalFileName?: string;
}): string {
  const branchSlug = params.branch.replace(/\s+/g, '');
  const dateSlug = params.examDate
    ? params.examDate.split('-').reverse().join('.')
    : new Date().toLocaleDateString('tr-TR');
  const examPart = params.subFolder || params.examLabel;
  const descPart = (params.title || '').trim() || 'konuşma sınavı';
  const extMatch = (params.originalFileName || '').match(/\.(zip|rar)$/i);
  const ext = extMatch ? `.${extMatch[1].toLowerCase()}` : '.zip';
  return `${branchSlug}-${dateSlug}-${examPart}-${descPart}${ext}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function extractDriveFileId(url: string): string | undefined {
  const m =
    url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return m?.[1];
}

function uploadFileToResumableUrl(
  uploadUrl: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<{ id: string }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', uploadUrl, true);
    xhr.setRequestHeader('Content-Type', file.type || 'application/zip');

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && ev.total > 0) {
        onProgress(Math.min(99, Math.round((ev.loaded / ev.total) * 100)));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const parsed = JSON.parse(xhr.responseText || '{}');
          if (parsed?.id) {
            onProgress(100);
            resolve({ id: parsed.id });
            return;
          }
        } catch {
          // ignore
        }
        reject(new Error('Drive yanıtından dosya kimliği okunamadı.'));
      } else {
        reject(new Error(`Google Drive aktarımı başarısız oldu (HTTP ${xhr.status}).`));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Ağ veya CORS hatası nedeniyle Google Drive aktarımı kesildi.'));
    };

    xhr.send(file);
  });
}

export const SpeakingAudioUploadView: React.FC = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState<SpeakingAudioRecord[]>(() => getSpeakingAudioRecords());
  const [scriptUrl, setScriptUrl] = useState<string>(() => getAudioUploadScriptUrl());
  const [showAdminConfig, setShowAdminConfig] = useState(false);
  const [draftScriptUrl, setDraftScriptUrl] = useState<string>(() => getAudioUploadScriptUrl());

  // Form state
  const [examType, setExamType] = useState<SpeakingExamType>('sozlu-sinav');
  const [academicYear, setAcademicYear] = useState('2026-2027');
  const [examDate, setExamDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [subFolder, setSubFolder] = useState('Ara-Sinav-1');
  const [branch, setBranch] = useState('İHS 101');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [manualDriveUrl, setManualDriveUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const uploaderOptions = useMemo(() => {
    const names = ACADEMIC_STAFF.map((s) =>
      `${s.title ? `${s.title} ` : ''}${s.name}`.trim()
    );
    const currentUserFull = user ? `${user.title ? `${user.title} ` : ''}${user.name}`.trim() : '';
    if (currentUserFull && !names.includes(currentUserFull)) {
      names.unshift(currentUserFull);
    }
    return Array.from(new Set(names)).sort((a, b) => a.localeCompare(b, 'tr'));
  }, [user]);

  const [selectedUploader, setSelectedUploader] = useState<string>(() =>
    user ? `${user.title ? `${user.title} ` : ''}${user.name}`.trim() : ''
  );

  useEffect(() => {
    if (!selectedUploader && uploaderOptions.length > 0) {
      const currentUserFull = user ? `${user.title ? `${user.title} ` : ''}${user.name}`.trim() : '';
      setSelectedUploader(
        currentUserFull && uploaderOptions.includes(currentUserFull)
          ? currentUserFull
          : uploaderOptions[0]
      );
    }
  }, [user, uploaderOptions, selectedUploader]);

  // Filter state
  const [filterType, setFilterType] = useState<'all' | SpeakingExamType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const sync = () => {
      setRecords(getSpeakingAudioRecords());
      const latestUrl = getAudioUploadScriptUrl();
      setScriptUrl(latestUrl);
      setDraftScriptUrl(latestUrl);
    };
    window.addEventListener(SPEAKING_AUDIO_EVENT, sync);
    return () => window.removeEventListener(SPEAKING_AUDIO_EVENT, sync);
  }, []);

  const currentExamMeta = useMemo(
    () => EXAM_CATEGORIES.find((c) => c.id === examType) || EXAM_CATEGORIES[0],
    [examType]
  );

  const generatedFileName = useMemo(
    () =>
      buildGeneratedArchiveName({
        branch,
        examDate,
        examLabel: currentExamMeta.label,
        subFolder: currentExamMeta.subFolders ? subFolder : undefined,
        title,
        originalFileName: selectedFile?.name,
      }),
    [branch, examDate, currentExamMeta, subFolder, title, selectedFile?.name]
  );

  const isManagerOrAdmin =
    user?.role === 'admin' ||
    (user?.role === 'cpd_manager' && user?.managedUnitId === 'testing');

  const canDeleteRecord = (rec: SpeakingAudioRecord) => {
    if (!user) return false;
    if (isManagerOrAdmin) return true;
    return rec.uploadedByEmail.toLowerCase() === user.email.toLowerCase();
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return records.filter((rec) => {
      const matchType = filterType === 'all' || rec.examType === filterType;
      const matchQuery =
        !q ||
        rec.title.toLocaleLowerCase('tr-TR').includes(q) ||
        rec.branch.toLocaleLowerCase('tr-TR').includes(q) ||
        rec.uploadedBy.toLocaleLowerCase('tr-TR').includes(q) ||
        rec.fileName.toLocaleLowerCase('tr-TR').includes(q);
      return matchType && matchQuery;
    });
  }, [records, filterType, searchQuery]);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFeedback(null);
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }
    if (!isAllowedArchiveFile(file)) {
      setFeedback({
        type: 'error',
        text: 'Yalnızca .zip veya .rar arşiv dosyaları yüklenebilir. Tek tek ses dosyası yüklenemez; lütfen ses kayıtlarını ve sınav tutanağını tek bir arşivde toplayın.',
      });
      setSelectedFile(null);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_ARCHIVE_BYTES) {
      setFeedback({
        type: 'error',
        text: 'Seçilen arşiv dosyası 100 MB sınırını aşıyor. Daha büyük dosyaları doğrudan Drive klasörüne yükleyip bağlantısını yapıştırabilirsiniz.',
      });
      setSelectedFile(null);
      e.target.value = '';
      return;
    }
    setSelectedFile(file);
  };

  const handleSaveScriptUrl = (e: React.FormEvent) => {
    e.preventDefault();
    saveAudioUploadScriptUrl(draftScriptUrl);
    setShowAdminConfig(false);
    setFeedback({
      type: 'success',
      text: 'Google Drive Apps Script yükleme köprüsü kaydedildi ve tüm kullanıcılarla senkronize edildi.',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!user) {
      setFeedback({ type: 'error', text: 'Ses dosyası yüklemek için giriş yapmalısınız.' });
      return;
    }

    const activeSubFolder = currentExamMeta.subFolders ? subFolder : undefined;
    const effectiveTitle = title.trim() || generatedFileName.replace(/\.(zip|rar)$/i, '');

    // 1. Doğrudan dosya yükleme (Apps Script Web App üzerinden Google Drive 'ses' klasörüne)
    if (selectedFile) {
      if (!scriptUrl) {
        setFeedback({
          type: 'error',
          text: 'Otomatik Drive yükleme köprüsü henüz tanımlanmamış. Yönetici ayarından Apps Script URL’si ekleyin veya dosyayı Drive klasörüne yükleyip bağlantısını yapıştırın.',
        });
        return;
      }

      setIsUploading(true);
      setUploadProgress(0);
      try {
        const targetFileName = generatedFileName;
        const mimeType = selectedFile.type || 'application/zip';

        // 1. Apps Script üzerinden Google Drive Resumable Upload oturumu başlat
        const initResp = await fetch(scriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'initUpload',
            examType,
            academicYear,
            subFolder: activeSubFolder || '',
            branch,
            fileName: targetFileName,
            mimeType,
            fileSize: selectedFile.size,
            origin: window.location.origin,
          }),
        });

        const initRaw = await initResp.text();
        if (initRaw.trim().startsWith('<')) {
          throw new Error(
            'Apps Script Web App erişim izni kapalı görünüyor. script.google.com -> Dağıt -> Dağıtımları yönet -> Erişimi olanlar: "Herkes (Anyone)" seçip yeni sürüm yayınlayın.'
          );
        }
        const initData = JSON.parse(initRaw);
        if (!initData?.ok || !initData?.uploadUrl) {
          throw new Error(initData?.error || 'Google Drive yükleme oturumu başlatılamadı.');
        }

        // 2. Dosyayı doğrudan tarayıcıdan Google Drive'a yükle (100 MB+ destekli)
        const uploaded = await uploadFileToResumableUrl(
          initData.uploadUrl,
          selectedFile,
          (pct) => setUploadProgress(pct)
        );

        // 3. Paylaşım iznini ve Drive URL'lerini kesinleştir
        const finalResp = await fetch(scriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'finalizeUpload',
            fileId: uploaded.id,
          }),
        });

        const result = await finalResp.json();
        if (!result?.ok || !result?.viewUrl) {
          throw new Error(result?.error || 'Drive dosya paylaşımı tamamlanamadı.');
        }

        const record: SpeakingAudioRecord = {
          id: `aud-${Date.now()}`,
          examType,
          examLabel: currentExamMeta.label,
          academicYear,
          examDate: examDate || undefined,
          subFolder: activeSubFolder,
          branch,
          title: effectiveTitle,
          notes: notes.trim() || undefined,
          fileName: targetFileName,
          fileSize: Math.max(0, Math.round(selectedFile.size)),
          driveFileId: result.fileId,
          driveViewUrl: result.viewUrl,
          driveStreamUrl: result.streamUrl,
          uploadedBy: selectedUploader || `${user.title} ${user.name}`.trim(),
          uploadedByEmail: user.email.trim().toLowerCase(),
          uploadedAt: new Date().toISOString(),
        };

        addSpeakingAudioRecord(record);
        addAuditLog({
          userEmail: user.email,
          userName: user.name,
          userRole: user.role,
          action: 'content_change',
          description: `Konuşma sınavı arşivi Drive'a yüklendi: ${record.branch} - ${record.title}`,
        });

        setTitle('');
        setNotes('');
        setSelectedFile(null);
        setUploadProgress(0);
        setFeedback({
          type: 'success',
          text: `Arşiv dosyası doğrudan Google Drive "ses/${examType}" dizinine yüklendi ve portala kaydedildi.`,
        });
      } catch (err) {
        setFeedback({
          type: 'error',
          text:
            err instanceof Error
              ? err.message
              : 'Drive yüklemesi sırasında bir hata oluştu.',
        });
      } finally {
        setIsUploading(false);
      }
      return;
    }

    // 2. Harici Drive bağlantısı ile kayıt
    if (manualDriveUrl.trim()) {
      const driveId = extractDriveFileId(manualDriveUrl.trim());
      const record: SpeakingAudioRecord = {
        id: `aud-${Date.now()}`,
        examType,
        examLabel: currentExamMeta.label,
        academicYear,
        examDate: examDate || undefined,
        subFolder: activeSubFolder,
        branch,
        title: effectiveTitle,
        notes: notes.trim() || undefined,
        fileName: `${effectiveTitle} (Drive Bağlantısı)`,
        fileSize: 0,
        driveFileId: driveId,
        driveViewUrl: manualDriveUrl.trim(),
        driveStreamUrl: driveId ? `https://drive.google.com/uc?export=download&id=${driveId}` : undefined,
        uploadedBy: selectedUploader || `${user.title} ${user.name}`.trim(),
        uploadedByEmail: user.email.trim().toLowerCase(),
        uploadedAt: new Date().toISOString(),
      };

      addSpeakingAudioRecord(record);
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'content_change',
        description: `Konuşma sınavı ses kaydı eklendi: ${record.branch} - ${record.title}`,
      });

      setTitle('');
      setNotes('');
      setManualDriveUrl('');
      setFeedback({
        type: 'success',
        text: 'Konuşma sınavı ses kaydı başarıyla listeye eklendi.',
      });
      return;
    }

    setFeedback({
      type: 'error',
      text: 'Lütfen bilgisayardan bir ses dosyası seçin veya Google Drive dosya bağlantısı girin.',
    });
  };

  const handleDelete = (rec: SpeakingAudioRecord) => {
    deleteSpeakingAudioRecord(rec.id);
    if (user) {
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'content_change',
        description: `Konuşma sınavı ses kaydı listeden kaldırıldı: ${rec.branch} - ${rec.title}`,
      });
    }
    setFeedback({ type: 'success', text: 'Ses kaydı listeden kaldırıldı.' });
  };

  return (
    <div className="space-y-6">
      {/* Üst Başlık */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-600 to-indigo-800 text-white flex items-center justify-center shadow-md shrink-0">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  Sınav Ses Dosyası Yükleme
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Google Drive Arşivi (0 TL Maliyet)
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Konuşma sınavlarına ait ses kayıtlarını doğrudan kurumsal Drive <strong>ses/</strong> dizinine yükleyin, şube ve sınav türüne göre arşivleyin.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={SES_ROOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition active:scale-95"
            >
              <FolderOpen className="w-4 h-4 text-amber-600" />
              <span>Drive "ses" Klasörü</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>

            {isManagerOrAdmin && (
              <button
                type="button"
                onClick={() => setShowAdminConfig((v) => !v)}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0f2942] hover:bg-blue-900 text-white text-xs font-bold transition active:scale-95 cursor-pointer"
              >
                <Settings className="w-4 h-4 text-amber-400" />
                <span>Drive Köprü Ayarı</span>
              </button>
            )}
          </div>
        </div>

        {/* Yönetici Apps Script Ayar Kutusu */}
        {showAdminConfig && isManagerOrAdmin && (
          <form
            onSubmit={handleSaveScriptUrl}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <div className="text-xs font-bold text-slate-900">
              Google Apps Script Web App Bağlantısı (Doğrudan Drive Yüklemesi İçin)
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              <code>scripts/google_apps_script_audio_upload.gs</code> dosyasını{' '}
              <a
                href="https://script.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline font-semibold"
              >
                script.google.com
              </a>{' '}
              üzerinde Web App olarak yayınlayıp oluşan <code>/exec</code> URL'sini aşağıya yapıştırın.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={draftScriptUrl}
                onChange={(e) => setDraftScriptUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="flex-1 min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition cursor-pointer shrink-0"
              >
                Kaydet &amp; Yayınla
              </button>
            </div>
          </form>
        )}
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Tek Sayfada 4 Adımlı Yönlendirme Çubuğu */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {[
          {
            num: 1,
            label: 'Sınav & Şube Seç',
            done: Boolean(examType && branch),
          },
          {
            num: 2,
            label: 'Arşiv & Tutanak Hazırla',
            done: Boolean(selectedFile || manualDriveUrl.trim()),
          },
          {
            num: 3,
            label: 'Dosya & Detay Ekle',
            done: Boolean(selectedFile || manualDriveUrl.trim()),
          },
          {
            num: 4,
            label: "Drive'a Yükle & Arşivle",
            done: feedback?.type === 'success',
          },
        ].map((step) => (
          <div
            key={step.num}
            className={`p-3 rounded-2xl border flex items-center gap-2.5 transition ${
              step.done
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                : 'bg-white border-slate-200/80 text-slate-700'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                step.done
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0f2942] text-white'
              }`}
            >
              {step.done ? <CheckCircle2 className="w-4 h-4" /> : step.num}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                {step.num}. Adım
              </div>
              <div className="text-xs font-bold truncate">{step.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Ana İçerik: Üstte Tam Genişlikli Adım Adım Yükleme Alanı */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
            <Upload className="w-4 h-4 text-rose-600" />
            <span>Yeni Sınav Arşivi Yükle (.zip / .rar)</span>
          </h3>
          <a
            href={currentExamMeta.folderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[11px] font-bold text-blue-800 inline-flex items-center gap-1.5 transition"
          >
            <span>Hedef Drive Klasörü</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 1. ve 2. Adımlar: Dengeli Üst Sıra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* 1. ADIM */}
          <div className="lg:col-span-7 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#0f2942] text-white text-xs font-black flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <div className="text-xs sm:text-sm font-black text-slate-900">1. Adım: Sınav Türü ve Şube Seçimi</div>
                <div className="text-[11px] text-slate-500">Dosyanın kaydedileceği Drive klasörünü belirleyin.</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Sınav Türü *</label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {EXAM_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setExamType(cat.id);
                      if (cat.id === 'ydys') {
                        if (!YDYS_ROOM_OPTIONS.includes(branch)) {
                          setBranch('D1');
                        }
                      } else if (YDYS_ROOM_OPTIONS.includes(branch)) {
                        setBranch('İHS 101');
                      }
                    }}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
                      examType === cat.id
                        ? 'bg-[#0f2942] text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Akademik Yıl</label>
                <select
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="2026-2027">2026-2027</option>
                  <option value="2025-2026">2025-2026</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  {examType === 'ydys' ? 'Derslik Adı *' : 'Şube / Program *'}
                </label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  {(examType === 'ydys' ? YDYS_ROOM_OPTIONS : BRANCH_OPTIONS).map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Sınav Tarihi *</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Yükleyen Öğretim Elemanı *</label>
                <select
                  value={selectedUploader}
                  onChange={(e) => setSelectedUploader(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                >
                  {uploaderOptions.map((person) => (
                    <option key={person} value={person}>
                      {person}
                    </option>
                  ))}
                </select>
              </div>

              {currentExamMeta.subFolders && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Ara Sınav Klasörü</label>
                  <select
                    value={subFolder}
                    onChange={(e) => setSubFolder(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    {currentExamMeta.subFolders.map((sf) => (
                      <option key={sf} value={sf}>
                        {sf}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* 2. ADIM */}
          <div className="lg:col-span-5 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 font-black text-amber-950">
                <span className="w-7 h-7 rounded-full bg-amber-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                  2
                </span>
                <span className="text-xs sm:text-sm">2. Adım: Arşiv Hazırlığı &amp; Tutanak</span>
              </div>
              <ul className="space-y-1.5 pl-2 text-[11px] sm:text-xs leading-relaxed">
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Yalnızca <strong>.zip</strong> veya <strong>.rar</strong> arşiv dosyası yüklenebilir (tek tek ses dosyası yüklenemez).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Arşivin içine konuşma sınavı ses kayıtlarıyla birlikte imzalı <strong>Sınav Tutanağını</strong> da mutlaka ekleyiniz.
                  </span>
                </li>
              </ul>
            </div>
            <div className="px-3 py-2 rounded-xl bg-white/80 border border-amber-200 text-[11px] font-bold text-amber-900">
              Maksimum Dosya Boyutu: 100 MB
            </div>
          </div>
        </div>

        {/* 3. ADIM */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#0f2942] text-white text-xs font-black flex items-center justify-center shrink-0">
              3
            </span>
            <div>
              <div className="text-xs sm:text-sm font-black text-slate-900">3. Adım: Kayıt Bilgileri ve Dosya Seçimi</div>
              <div className="text-[11px] text-slate-500">Dosyayı kurala uygun adlandırın, seçin ve başlığı kontrol edin.</div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-[11px] sm:text-xs text-indigo-950 leading-relaxed flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <strong>Otomatik Drive Dosya Adı:</strong> Yüklediğiniz dosyanın mevcut adı ne olursa olsun sistem girilen bilgilere göre Drive'a aşağıdaki standart isimle kaydeder:
              <code className="block mt-1 px-2 py-1 rounded bg-white border border-indigo-200 font-bold text-indigo-900 break-all">
                {generatedFileName}
              </code>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-1.5 p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <label className="text-xs font-bold text-slate-800 flex items-center justify-between gap-2">
                <span>Arşiv Dosyası Seç (.zip / .rar — Maks. 100 MB)</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-bold shrink-0 ${
                    scriptUrl
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {scriptUrl ? 'Drive Köprüsü Aktif' : 'Köprü Ayarı Bekliyor'}
                </span>
              </label>
              <input
                type="file"
                accept=".zip,.rar,application/zip,application/x-zip-compressed,application/x-rar-compressed,application/vnd.rar"
                onChange={handleFilePick}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-rose-50 file:text-rose-800 hover:file:bg-rose-100 cursor-pointer"
              />
              {selectedFile && (
                <div className="text-[11px] font-semibold text-emerald-700">
                  Seçildi: {selectedFile.name} ({formatBytes(selectedFile.size)})
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Açıklama / Oturum Adı (Opsiyonel)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: Oturum 1 veya boş bırakın (konuşma sınavı)"
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>veya Drive Dosya Bağlantısı (Doğrudan Klasöre Yüklediyseniz)</span>
                </label>
                <input
                  type="url"
                  value={manualDriveUrl}
                  onChange={(e) => setManualDriveUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Not (Opsiyonel)</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Sınav oturumu veya değerlendirme ile ilgili kısa not..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* 4. ADIM */}
        {feedback && (
          <div
            className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-full bg-[#0f2942] text-white text-xs font-black flex items-center justify-center shrink-0">
              4
            </span>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-black text-slate-900">4. Adım: Yükle &amp; Arşivle</div>
              <div className="text-[11px] text-slate-600 truncate">
                Hedef: ses / {examType} / {academicYear}
                {currentExamMeta.subFolders ? ` / ${subFolder}` : ''} / {branch}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isUploading}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0f2942] hover:bg-blue-900 disabled:opacity-60 text-white text-xs font-bold transition active:scale-95 cursor-pointer shrink-0"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Google Drive'a Yükleniyor (%{uploadProgress})...</span>
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Ses Kaydını Yükle &amp; Arşivle</span>
              </>
            )}
          </button>
        </div>

        {isUploading && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
              <span>Google Drive'a Aktarılıyor...</span>
              <span>%{uploadProgress}</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-150"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}
      </form>

      {/* Sayfanın Altında: Yüklenen Ses Kayıtları Listesi */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-indigo-600" />
            <span>Yüklenen Ses Kayıtları ({filteredRecords.length})</span>
          </h3>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Şube, hoca veya başlık ara..."
              className="w-full min-h-[42px] pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
              filterType === 'all'
                ? 'bg-[#0f2942] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tümü ({records.length})
          </button>
          {EXAM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterType(cat.id)}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer active:scale-95 ${
                filterType === cat.id
                  ? 'bg-indigo-700 text-white font-bold'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filteredRecords.length === 0 ? (
          <div className="p-10 rounded-2xl bg-slate-50 border border-slate-200/70 text-center space-y-2 text-slate-500">
            <Mic className="w-8 h-8 mx-auto text-slate-300" />
            <div className="text-xs font-bold text-slate-700">
              Henüz kayıtlı ses dosyası bulunmuyor
            </div>
            <p className="text-[11px] max-w-md mx-auto">
              Yukarıdaki 1–4 adımları izleyerek konuşma sınavı arşivinizi (.zip / .rar) doğrudan Google Drive <strong>ses/</strong> klasörüne yükleyebilirsiniz.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#0f2942] text-white">
                        {rec.branch}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                        {rec.examLabel}
                        {rec.subFolder ? ` · ${rec.subFolder}` : ''}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-slate-600 border border-slate-200">
                        {rec.fileSize > 0 ? formatBytes(rec.fileSize) : 'Google Drive'}
                      </span>
                      {rec.examDate && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200">
                          Sınav: {formatTurkishDate(rec.examDate)}
                        </span>
                      )}
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 break-words">
                      {rec.title}
                    </h4>
                    {rec.notes && (
                      <p className="text-xs text-slate-600 leading-relaxed">{rec.notes}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={rec.driveViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-blue-50 text-blue-800 text-xs font-bold transition"
                    >
                      <span>Drive'da Aç</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {canDeleteRecord(rec) && (
                      <button
                        type="button"
                        onClick={() => handleDelete(rec)}
                        className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                        title="Kaydı Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {rec.driveStreamUrl && /\.(mp3|wav|m4a|ogg|aac|webm)$/i.test(rec.fileName) && (
                  <audio
                    controls
                    preload="none"
                    src={rec.driveStreamUrl}
                    className="w-full h-9"
                  />
                )}

                <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                    <span>{rec.uploadedBy}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{formatTurkishDate(rec.uploadedAt.slice(0, 10))}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
