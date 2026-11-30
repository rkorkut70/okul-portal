import React, { useState } from 'react';
import { Megaphone, Pin, Trash2, Plus, AlertTriangle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import {
  getPortalAnnouncements,
  savePortalAnnouncements,
  getPortalSettings,
  savePortalSettings,
} from '../../utils/portalConfig';
import { addAuditLog } from '../../utils/auditLog';
import type { PortalAnnouncement, PortalSettings, User } from '../../types';

interface AdminAnnouncementsTabProps {
  currentUser: User;
  onChanged: () => void;
}

const LEVEL_META: Record<PortalAnnouncement['level'], { label: string; cls: string }> = {
  info: { label: 'Bilgilendirme', cls: 'bg-blue-100 text-blue-800 border-blue-200' },
  warning: { label: 'Uyarı', cls: 'bg-amber-100 text-amber-900 border-amber-200' },
  urgent: { label: 'Acil', cls: 'bg-rose-100 text-rose-800 border-rose-200' },
};

export const AdminAnnouncementsTab: React.FC<AdminAnnouncementsTabProps> = ({
  currentUser,
  onChanged,
}) => {
  const [announcements, setAnnouncements] = useState<PortalAnnouncement[]>(() =>
    getPortalAnnouncements()
  );
  const [settings, setSettings] = useState<PortalSettings>(() => getPortalSettings());
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [level, setLevel] = useState<PortalAnnouncement['level']>('info');
  const [placement, setPlacement] = useState<'general' | 'upcoming_events'>('general');
  const [eventDate, setEventDate] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [savedBannerMsg, setSavedBannerMsg] = useState<string | null>(null);

  const persistAnnouncements = (next: PortalAnnouncement[], logDesc: string) => {
    setAnnouncements(next);
    savePortalAnnouncements(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'announcement_change',
      description: logDesc,
    });
    onChanged();
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const item: PortalAnnouncement = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      level,
      placement,
      eventDate: placement === 'upcoming_events' && eventDate.trim() ? eventDate.trim() : undefined,
      createdAt: new Date().toISOString(),
      isPinned,
      isActive: true,
    };
    persistAnnouncements(
      [item, ...announcements],
      `${placement === 'upcoming_events' ? 'Yaklaşan etkinlik duyurusu' : 'Yeni duyuru'} yayınlandı: ${item.title}`
    );
    setTitle('');
    setContent('');
    setEventDate('');
    setIsPinned(false);
  };

  const handleSaveMaintenance = (e: React.FormEvent) => {
    e.preventDefault();
    savePortalSettings(settings);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'announcement_change',
      description: `Bakım/uyarı şeridi ${settings.maintenanceEnabled ? 'aktif edildi' : 'kapatıldı'}`,
    });
    setSavedBannerMsg('Bakım / bilgilendirme şeridi ayarları kaydedildi.');
    setTimeout(() => setSavedBannerMsg(null), 3000);
    onChanged();
  };

  return (
    <div className="space-y-6">
      {/* Bakım / Acil Uyarı Şeridi */}
      <form
        onSubmit={handleSaveMaintenance}
        className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Üst Bilgilendirme / Bakım Şeridi</h3>
              <p className="text-xs text-slate-500">
                Aktif edildiğinde tüm kullanıcıların ekranının en üstünde görünür.
              </p>
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none min-h-[44px] px-3 rounded-xl bg-slate-50 border border-slate-200">
            <input
              type="checkbox"
              checked={settings.maintenanceEnabled}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, maintenanceEnabled: e.target.checked }))
              }
              className="w-4 h-4 accent-[#0f2942]"
            />
            <span className="text-xs font-bold text-slate-800">
              {settings.maintenanceEnabled ? 'Şerit Aktif' : 'Şerit Kapalı'}
            </span>
          </label>
        </div>

        <input
          type="text"
          value={settings.maintenanceMessage}
          onChange={(e) =>
            setSettings((prev) => ({ ...prev, maintenanceMessage: e.target.value }))
          }
          placeholder="Üst uyarı şeridi metni..."
          className="w-full min-h-[44px] px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2942]/20"
        />

        <div className="flex items-center justify-between gap-3">
          {savedBannerMsg ? (
            <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {savedBannerMsg}
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            Şerit Ayarını Kaydet
          </button>
        </div>
      </form>

      {/* Yeni Duyuru Ekle */}
      <form
        onSubmit={handleAddAnnouncement}
        className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Ana Sayfa & Yaklaşan Etkinlik Duyurusu Ekle</h3>
            <p className="text-xs text-slate-500">
              Genel duyuru olarak üstte veya "Yaklaşan Etkinlikler" bölümünde yayınlanır.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Duyuru / etkinlik başlığı..."
            className="sm:col-span-2 min-h-[44px] px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2942]/20"
          />
          <select
            value={placement}
            onChange={(e) => setPlacement(e.target.value as 'general' | 'upcoming_events')}
            aria-label="Yayın alanı"
            className="min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
          >
            <option value="general">Genel Duyuru (Üst)</option>
            <option value="upcoming_events">Yaklaşan Etkinlikler Alanı</option>
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as PortalAnnouncement['level'])}
            aria-label="Önem seviyesi"
            className="min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
          >
            <option value="info">Bilgilendirme</option>
            <option value="warning">Uyarı</option>
            <option value="urgent">Acil Duyuru</option>
          </select>
        </div>

        {placement === 'upcoming_events' && (
          <input
            type="text"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            placeholder="Etkinlik tarihi / saati (ör. 18 Aralık 2026, 14:00)"
            className="w-full min-h-[44px] px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2942]/20"
          />
        )}

        <textarea
          required
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Duyuru içeriği..."
          className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2942]/20"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 min-h-[44px]">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="w-4 h-4 accent-[#0f2942]"
            />
            <span>En üste sabitle</span>
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Duyuru Yayınla</span>
          </button>
        </div>
      </form>

      {/* Mevcut Duyurular */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            Yayınlanan Duyurular ({announcements.length})
          </h3>
        </div>
        {announcements.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Henüz eklenmiş bir ana sayfa duyurusu yok.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${LEVEL_META[a.level].cls}`}>
                      {LEVEL_META[a.level].label}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                      {a.placement === 'upcoming_events' ? 'Yaklaşan Etkinlik' : 'Genel Duyuru'}
                    </span>
                    {a.eventDate && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {a.eventDate}
                      </span>
                    )}
                    {a.isPinned && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                        Sabit
                      </span>
                    )}
                    {!a.isActive && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                        Gizli
                      </span>
                    )}
                    <span className="text-xs font-bold text-slate-900">{a.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">{a.content}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    title={a.isPinned ? 'Sabitlemeyi kaldır' : 'Sabitle'}
                    onClick={() =>
                      persistAnnouncements(
                        announcements.map((item) =>
                          item.id === a.id ? { ...item, isPinned: !item.isPinned } : item
                        ),
                        `Duyuru sabitleme güncellendi: ${a.title}`
                      )
                    }
                    className={`min-w-[40px] min-h-[40px] rounded-lg border flex items-center justify-center transition cursor-pointer ${
                      a.isPinned
                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Pin className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    title={a.isActive ? 'Yayından gizle' : 'Yayına al'}
                    onClick={() =>
                      persistAnnouncements(
                        announcements.map((item) =>
                          item.id === a.id ? { ...item, isActive: !item.isActive } : item
                        ),
                        `Duyuru görünürlüğü değiştirildi: ${a.title}`
                      )
                    }
                    className="min-w-[40px] min-h-[40px] rounded-lg border bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"
                  >
                    {a.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    title="Duyuruyu sil"
                    onClick={() =>
                      persistAnnouncements(
                        announcements.filter((item) => item.id !== a.id),
                        `Duyuru silindi: ${a.title}`
                      )
                    }
                    className="min-w-[40px] min-h-[40px] rounded-lg border bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100 flex items-center justify-center transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
