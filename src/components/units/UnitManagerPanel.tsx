import React, { useMemo, useState, useEffect } from 'react';
import {
  ShieldCheck,
  Megaphone,
  FolderPlus,
  Upload,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Download,
  FileText,
  ArrowLeft,
  Pin,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  getPortalAnnouncements,
  savePortalAnnouncements,
  getPortalUnits,
  getPortalUnitDocuments,
  savePortalUnitDocuments,
  getAnnouncementAudienceLabel,
  PORTAL_CONFIG_EVENT,
} from '../../utils/portalConfig';
import { addAuditLog } from '../../utils/auditLog';
import { formatTurkishDate } from '../../utils/dateFormat';
import type { AnnouncementAudience, PortalAnnouncement, UnitDocument } from '../../types';

interface UnitManagerPanelProps {
  onBackHome: () => void;
  onOpenUnit?: (unitId: string) => void;
}

const DOC_CATEGORIES = [
  'Yönerge & Mevzuat',
  'Form & Şablon',
  'Toplantı Tutanağı',
  'Duyuru Eki',
  'Diğer',
];

const MAX_LOCAL_FILE_BYTES = 700 * 1024; // 700 KB (Firestore 1 MB belge sınırı için güvenli)

const formatSizeLabel = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const UnitManagerPanel: React.FC<UnitManagerPanelProps> = ({
  onBackHome,
  onOpenUnit,
}) => {
  const { user } = useAuth();
  const units = useMemo(() => getPortalUnits(), []);
  const isGlobalAdmin = user?.role === 'admin';

  const defaultUnitId = useMemo(() => {
    if (user?.managedUnitId && units.some((u) => u.id === user.managedUnitId)) {
      return user.managedUnitId;
    }
    return units[0]?.id || 'cpd';
  }, [user?.managedUnitId, units]);

  const [selectedUnitId, setSelectedUnitId] = useState<string>(defaultUnitId);
  const [activeTab, setActiveTab] = useState<'announcement' | 'document'>('announcement');

  const activeUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) || units[0],
    [units, selectedUnitId]
  );

  // Bilgilendirme durumu
  const [announcements, setAnnouncements] = useState<PortalAnnouncement[]>(() =>
    getPortalAnnouncements()
  );
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annLevel, setAnnLevel] = useState<'info' | 'warning' | 'urgent'>('info');
  const [annAudience, setAnnAudience] = useState<AnnouncementAudience>('all');
  const [annTargetEmails, setAnnTargetEmails] = useState('');
  const [annDate, setAnnDate] = useState('');
  const [annPinned, setAnnPinned] = useState(true);

  // Belge yükleme durumu
  const [unitDocs, setUnitDocs] = useState<UnitDocument[]>(() => getPortalUnitDocuments());
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState(DOC_CATEGORIES[0]);
  const [docDesc, setDocDesc] = useState('');
  const [docExternalUrl, setDocExternalUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileDataUrl, setSelectedFileDataUrl] = useState<string>('');

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const sync = () => {
      setAnnouncements(getPortalAnnouncements());
      setUnitDocs(getPortalUnitDocuments());
    };
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, []);

  if (!user || (user.role !== 'cpd_manager' && user.role !== 'admin')) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="text-base font-bold text-slate-900">Yetkisiz Erişim</h2>
        <p className="text-xs text-slate-500">
          Bu alan yalnızca birim sorumluları ve sistem yöneticileri içindir.
        </p>
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0f2942] text-white text-xs font-bold cursor-pointer"
        >
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  const unitAnnouncements = useMemo(
    () =>
      announcements.filter(
        (a) =>
          a.placement === 'guncel_bilgilendirme' &&
          (!activeUnit || !a.unitId || a.unitId === activeUnit.id)
      ),
    [announcements, activeUnit]
  );

  const currentUnitDocs = useMemo(
    () =>
      unitDocs.filter(
        (d) => d.unitId === activeUnit?.id || d.unitCode === activeUnit?.code
      ),
    [unitDocs, activeUnit]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFeedback(null);
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      setSelectedFileDataUrl('');
      return;
    }

    if (file.size > MAX_LOCAL_FILE_BYTES) {
      setFeedback({
        type: 'error',
        text: 'Seçilen dosya 700 KB sınırını aşıyor. Büyük dosyalar için Drive / harici bağlantı URL’si girebilirsiniz.',
      });
      setSelectedFile(null);
      setSelectedFileDataUrl('');
      return;
    }

    setSelectedFile(file);
    if (!docTitle.trim()) {
      setDocTitle(file.name.replace(/\.[^/.]+$/, ''));
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!annTitle.trim() || !annContent.trim() || !activeUnit) {
      setFeedback({ type: 'error', text: 'Lütfen bilgilendirme başlığı ve içeriğini girin.' });
      return;
    }

    const parsedTargetEmails =
      annAudience === 'custom'
        ? annTargetEmails
            .split(/[,;\s]+/)
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean)
        : undefined;

    if (annAudience === 'custom' && (!parsedTargetEmails || parsedTargetEmails.length === 0)) {
      setFeedback({
        type: 'error',
        text: 'Belirli kişiler seçeneği için en az bir @adu.edu.tr e-posta adresi girin.',
      });
      return;
    }

    const newAnn: PortalAnnouncement = {
      id: `guncel-${Date.now()}`,
      title: annTitle.trim(),
      content: annContent.trim(),
      level: annLevel,
      placement: 'guncel_bilgilendirme',
      audience: annAudience,
      targetEmails: parsedTargetEmails,
      eventDate: annDate.trim() || undefined,
      unitId: activeUnit.id,
      unitCode: activeUnit.code,
      unitName: activeUnit.shortName || activeUnit.name,
      authorName: `${user.title} ${user.name}`.trim(),
      authorEmail: user.email.trim().toLowerCase(),
      createdAt: new Date().toISOString(),
      isPinned: annPinned,
      isActive: true,
    };

    const next = [newAnn, ...announcements];
    savePortalAnnouncements(next);

    addAuditLog({
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      action: 'announcement_change',
      description: `${activeUnit.code} için Güncel Bilgilendirme eklendi: ${newAnn.title}`,
    });

    setAnnTitle('');
    setAnnContent('');
    setAnnDate('');
    setAnnLevel('info');
    setAnnAudience('all');
    setAnnTargetEmails('');
    setFeedback({
      type: 'success',
      text: 'Güncel Bilgilendirme eklendi ve Ana Sayfadaki "Güncel Bilgilendirme" sekmesinde yayınlandı.',
    });
  };

  const handleDeleteAnnouncement = (id: string) => {
    const target = announcements.find((a) => a.id === id);
    const next = announcements.filter((a) => a.id !== id);
    savePortalAnnouncements(next);

    if (target) {
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'announcement_change',
        description: `Güncel Bilgilendirme silindi: ${target.title}`,
      });
    }
    setFeedback({ type: 'success', text: 'Bilgilendirme kaydı kaldırıldı.' });
  };

  const handleUploadDocument = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!activeUnit) return;
    if (!docTitle.trim()) {
      setFeedback({ type: 'error', text: 'Lütfen belge başlığı girin.' });
      return;
    }
    if (!selectedFileDataUrl && !docExternalUrl.trim()) {
      setFeedback({
        type: 'error',
        text: 'Lütfen bilgisayardan bir dosya seçin veya geçerli bir Drive/bağlantı adresi girin.',
      });
      return;
    }

    const newDoc: UnitDocument = {
      id: `udoc-${Date.now()}`,
      unitId: activeUnit.id,
      unitCode: activeUnit.code,
      title: docTitle.trim(),
      description: docDesc.trim() || undefined,
      category: docCategory,
      fileName: selectedFile?.name || docTitle.trim(),
      fileSize: selectedFile ? formatSizeLabel(selectedFile.size) : 'Bağlantı',
      mimeType: selectedFile?.type || 'text/uri-list',
      dataUrl: selectedFileDataUrl || undefined,
      externalUrl: docExternalUrl.trim() || undefined,
      uploadedBy: `${user.title} ${user.name}`.trim(),
      uploadedAt: new Date().toISOString(),
    };

    try {
      const next = [newDoc, ...unitDocs];
      savePortalUnitDocuments(next);
    } catch {
      setFeedback({
        type: 'error',
        text: 'Tarayıcı depolama alanı doldu. Büyük dosyalar için Drive bağlantısı kullanın.',
      });
      return;
    }

    addAuditLog({
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      action: 'content_change',
      description: `${activeUnit.code} birimine belge eklendi: ${newDoc.title}`,
    });

    setDocTitle('');
    setDocDesc('');
    setDocExternalUrl('');
    setSelectedFile(null);
    setSelectedFileDataUrl('');
    setFeedback({
      type: 'success',
      text: `Belge "${activeUnit.name}" biriminin Belgeler dizinine başarıyla eklendi.`,
    });
  };

  const handleDeleteDoc = (id: string) => {
    const target = unitDocs.find((d) => d.id === id);
    const next = unitDocs.filter((d) => d.id !== id);
    savePortalUnitDocuments(next);
    if (target) {
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'content_change',
        description: `${target.unitCode} birim belgesi silindi: ${target.title}`,
      });
    }
    setFeedback({ type: 'success', text: 'Belge birim dizininden kaldırıldı.' });
  };

  return (
    <div className="space-y-6">
      {/* Üst Başlık Kartı */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#0f2942] text-amber-400 flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 uppercase tracking-wide">
                  Birim Sorumlusu Yönetim Alanı
                </span>
                {activeUnit && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 uppercase">
                    {activeUnit.code}
                  </span>
                )}
              </div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
                {activeUnit ? activeUnit.name : 'Birim Yönetimi'}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Kendi biriminizin dizinine belge yükleyebilir ve ana sayfadaki "Güncel Bilgilendirme" sekmesine duyuru ekleyebilirsiniz.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeUnit && onOpenUnit && (
              <button
                type="button"
                onClick={() => onOpenUnit(activeUnit.id)}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-bold transition cursor-pointer active:scale-95"
              >
                Birim Sayfasını Gör
              </button>
            )}
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Genel Bakış</span>
            </button>
          </div>
        </div>

        {/* Admin ise birim seçici */}
        {isGlobalAdmin && (
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="text-xs font-bold text-slate-700 shrink-0">
              İşlem Yapılacak Birim:
            </label>
            <select
              value={selectedUnitId}
              onChange={(e) => setSelectedUnitId(e.target.value)}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.code} — {u.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Alt Sekmeler */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              setActiveTab('announcement');
              setFeedback(null);
            }}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
              activeTab === 'announcement'
                ? 'bg-[#0f2942] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Megaphone className="w-4 h-4 shrink-0" />
            <span>Güncel Bilgilendirme Ekle ({unitAnnouncements.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('document');
              setFeedback(null);
            }}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
              activeTab === 'document'
                ? 'bg-[#0f2942] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FolderPlus className="w-4 h-4 shrink-0" />
            <span>Birim Dizinine Belge Yükle ({currentUnitDocs.length})</span>
          </button>
        </div>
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

      {/* Sekme 1: Güncel Bilgilendirme Ekle & Yönet */}
      {activeTab === 'announcement' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleAddAnnouncement}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4 self-start"
          >
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-amber-500" />
              <span>Yeni Güncel Bilgilendirme</span>
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Bilgilendirme Başlığı *</label>
              <input
                type="text"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="Örn: Ara Sınav Gözetmenlik Programı Güncellendi"
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">İçerik / Detay *</label>
              <textarea
                rows={4}
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                placeholder="Öğretim elemanlarının bilmesi gereken kısa açıklama..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Önem Derecesi</label>
                <select
                  value={annLevel}
                  onChange={(e) => setAnnLevel(e.target.value as 'info' | 'warning' | 'urgent')}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="info">Bilgilendirme</option>
                  <option value="warning">Önemli</option>
                  <option value="urgent">Acil</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">İlgili Tarih (Opsiyonel)</label>
                <input
                  type="date"
                  value={annDate}
                  onChange={(e) => setAnnDate(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Kimler Görebilir? (Görünürlük)</label>
              <select
                value={annAudience}
                onChange={(e) => setAnnAudience(e.target.value as AnnouncementAudience)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="all">Herkes (Tüm Portal Kullanıcıları)</option>
                <option value="unit_members">
                  Sadece Birim Üyeleri ({activeUnit?.code || 'Birim'})
                </option>
                <option value="managers">Sadece Birim Sorumluları &amp; Yönetim</option>
                <option value="custom">Belirli Kişiler (E-posta ile)</option>
              </select>
            </div>

            {annAudience === 'custom' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  Hedef E-posta Adresleri (Virgülle ayırın) *
                </label>
                <input
                  type="text"
                  value={annTargetEmails}
                  onChange={(e) => setAnnTargetEmails(e.target.value)}
                  placeholder="ornek1@adu.edu.tr, ornek2@adu.edu.tr"
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
            )}

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={annPinned}
                onChange={(e) => setAnnPinned(e.target.checked)}
                className="rounded border-slate-300"
              />
              <Pin className="w-3.5 h-3.5 text-amber-500" />
              <span>Listenin üstünde sabitle</span>
            </label>

            <button
              type="submit"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f2942] hover:bg-blue-900 text-white text-xs font-bold transition active:scale-95 cursor-pointer"
            >
              <Megaphone className="w-4 h-4" />
              <span>Güncel Bilgilendirme Yayınla</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <h2 className="text-sm font-black text-slate-900">
              Yayındaki Güncel Bilgilendirmeler ({unitAnnouncements.length})
            </h2>

            {unitAnnouncements.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/70 text-center text-xs text-slate-500">
                Bu birim için henüz eklenmiş güncel bilgilendirme yok.
              </div>
            ) : (
              <div className="space-y-2.5">
                {unitAnnouncements.map((ann) => (
                  <div
                    key={ann.id}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ann.unitCode && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                            {ann.unitCode}
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            ann.level === 'urgent'
                              ? 'bg-rose-600 text-white'
                              : ann.level === 'warning'
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-slate-200 text-slate-800'
                          }`}
                        >
                          {ann.level === 'urgent'
                            ? 'Acil'
                            : ann.level === 'warning'
                            ? 'Önemli'
                            : 'Bilgilendirme'}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                          Görünürlük: {getAnnouncementAudienceLabel(ann)}
                        </span>
                        {ann.eventDate && (
                          <span className="text-[10px] font-semibold text-slate-600">
                            {formatTurkishDate(ann.eventDate)}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900">{ann.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{ann.content}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteAnnouncement(ann.id)}
                      className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer shrink-0"
                      title="Bilgilendirmeyi Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sekme 2: Birim Dizinine Belge Yükle & Yönet */}
      {activeTab === 'document' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleUploadDocument}
            className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4 self-start"
          >
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Upload className="w-4 h-4 text-blue-600" />
              <span>Birim Dizinine Belge Ekle</span>
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Belge Başlığı *</label>
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="Örn: 2026-2027 Güz Sınav Uygulama Yönergesi"
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Kategori</label>
              <select
                value={docCategory}
                onChange={(e) => setDocCategory(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                {DOC_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                Dosya Seç (PDF, DOCX, XLSX, Görsel — Maks. 700 KB)
              </label>
              <input
                type="file"
                onChange={handleFileChange}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-800 hover:file:bg-blue-100 cursor-pointer"
              />
              {selectedFile && (
                <div className="text-[11px] text-emerald-700 font-semibold">
                  Seçildi: {selectedFile.name} ({formatSizeLabel(selectedFile.size)})
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                veya Drive / Harici Bağlantı URL'si
              </label>
              <input
                type="url"
                value={docExternalUrl}
                onChange={(e) => setDocExternalUrl(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Kısa Açıklama (Opsiyonel)</label>
              <textarea
                rows={2}
                value={docDesc}
                onChange={(e) => setDocDesc(e.target.value)}
                placeholder="Belgenin kapsamı hakkında kısa bilgi..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f2942] hover:bg-blue-900 text-white text-xs font-bold transition active:scale-95 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Birim Dizinine Kaydet</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Birim Dizinine Yüklenen Belgeler ({currentUnitDocs.length})</span>
            </h2>

            {currentUnitDocs.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/70 text-center text-xs text-slate-500">
                Bu birime henüz dosya eklenmemiş. Soldaki formdan dosya veya bağlantı ekleyebilirsiniz.
              </div>
            ) : (
              <div className="space-y-2.5">
                {currentUnitDocs.map((doc) => {
                  const href = doc.dataUrl || doc.externalUrl || '#';
                  const isLocal = Boolean(doc.dataUrl);
                  return (
                    <div
                      key={doc.id}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                            {doc.category}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500">
                            {doc.fileSize} · {formatTurkishDate(doc.uploadedAt.slice(0, 10))}
                          </span>
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                          {doc.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={href}
                          download={isLocal ? doc.fileName : undefined}
                          target={isLocal ? undefined : '_blank'}
                          rel={isLocal ? undefined : 'noopener noreferrer'}
                          className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-800 transition"
                          title={isLocal ? 'İndir' : 'Aç'}
                        >
                          {isLocal ? <Download className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteDoc(doc.id)}
                          className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          title="Belgeyi Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
