import React, { useRef, useState } from 'react';
import { Download, Upload, Database, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { exportFullPortalBackup, restoreFullPortalBackup } from '../../utils/portalConfig';
import { addAuditLog } from '../../utils/auditLog';
import type { User } from '../../types';

interface AdminBackupTabProps {
  currentUser: User;
  onRestored: () => void;
}

export const AdminBackupTab: React.FC<AdminBackupTabProps> = ({ currentUser, onRestored }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleDownloadBackup = () => {
    const json = exportFullPortalBackup();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `adu-portal-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);

    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'system_backup',
      description: 'Tam portal yedeği (JSON) indirildi',
    });
    setStatusMsg({ type: 'ok', text: 'Portal yedeği başarıyla indirildi.' });
    onRestored();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const res = restoreFullPortalBackup(text);
      if (res.success) {
        addAuditLog({
          userEmail: currentUser.email,
          userName: currentUser.name,
          userRole: currentUser.role,
          action: 'system_backup',
          description: `Portal yedeği geri yüklendi (${file.name})`,
        });
        setStatusMsg({ type: 'ok', text: res.message });
        onRestored();
      } else {
        setStatusMsg({ type: 'err', text: res.message });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Sistem Yedekleme ve Geri Yükleme</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Kullanıcı kayıtları, aktivite logları, duyurular, birim ayarları, linkler ve CPD faaliyetlerini JSON dosyası olarak dışa aktarın veya geri yükleyin.
            </p>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
              statusMsg.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {statusMsg.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Tam Yedek İndir (.json)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Yedekten Geri Yükle</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 flex items-start gap-2.5 text-xs text-blue-900">
          <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
          <div>
            <strong>Merkezi Veritabanı Notu:</strong> Şu an portal verileri tarayıcı belleğinde (
            <code className="font-mono">localStorage</code>) saklanır. Değişikliklerin farklı cihazlardaki tüm hocalara anında yansıması için ileride Firebase Firestore veya Supabase bağlantısı eklenebilir.
          </div>
        </div>
      </div>
    </div>
  );
};
