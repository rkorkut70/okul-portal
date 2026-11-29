import React, { useState } from 'react';
import { Layers, Calendar, Globe, GraduationCap, Trash2, Plus, Edit3, Check, X } from 'lucide-react';
import {
  getPortalUnits,
  savePortalUnits,
  getPortalUsefulLinks,
  savePortalUsefulLinks,
  getPortalCalendarEvents,
  savePortalCalendarEvents,
} from '../../utils/portalConfig';
import { addAuditLog } from '../../utils/auditLog';
import type { AcademicUnit, ActivityItem, CalendarEvent, UsefulLinkItem, User } from '../../types';

interface AdminUnitsAndContentTabProps {
  currentUser: User;
  activities: ActivityItem[];
  onUpdateActivity: (activity: ActivityItem) => void;
  onDeleteActivity: (id: string) => void;
  onChanged: () => void;
}

export const AdminUnitsAndContentTab: React.FC<AdminUnitsAndContentTabProps> = ({
  currentUser,
  activities,
  onUpdateActivity,
  onDeleteActivity,
  onChanged,
}) => {
  const [units, setUnits] = useState<AcademicUnit[]>(() => getPortalUnits());
  const [links, setLinks] = useState<UsefulLinkItem[]>(() => getPortalUsefulLinks());
  const [events, setEvents] = useState<CalendarEvent[]>(() => getPortalCalendarEvents());

  // Birim düzenleme
  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [unitDraft, setUnitDraft] = useState<Partial<AcademicUnit>>({});

  // CPD faaliyet düzenleme
  const [editingActId, setEditingActId] = useState<string | null>(null);
  const [actDraft, setActDraft] = useState<Partial<ActivityItem>>({});

  // Yeni Faydalı Link
  const [linkName, setLinkName] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkCat, setLinkCat] = useState('Genel');
  const [linkDesc, setLinkDesc] = useState('');

  // Yeni Akademik Takvim Olayı
  const [evTitle, setEvTitle] = useState('');
  const [evStart, setEvStart] = useState('');
  const [evCat, setEvCat] = useState('Ders Dönemi');
  const [evTerm, setEvTerm] = useState('2026-2027 Güz');

  const toggleUnitStatus = (unit: AcademicUnit) => {
    const nextStatus: AcademicUnit['status'] = unit.status === 'active' ? 'planning' : 'active';
    const next = units.map((u) => (u.id === unit.id ? { ...u, status: nextStatus } : u));
    setUnits(next);
    savePortalUnits(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'unit_change',
      description: `${unit.shortName} birimi durumu "${nextStatus === 'active' ? 'Aktif' : 'Planlanan'}" olarak güncellendi`,
    });
    onChanged();
  };

  const saveUnitEdit = (unitId: string) => {
    const next = units.map((u) => (u.id === unitId ? { ...u, ...unitDraft } : u));
    setUnits(next);
    savePortalUnits(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'unit_change',
      description: `Birim bilgileri güncellendi: ${unitDraft.shortName || unitId}`,
    });
    setEditingUnitId(null);
    onChanged();
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkName.trim() || !linkUrl.trim()) return;
    const nextId = links.reduce((m, l) => Math.max(m, l.id), 0) + 1;
    const item: UsefulLinkItem = {
      id: nextId,
      title: linkName.trim(),
      url: linkUrl.trim(),
      category: linkCat.trim() || 'Genel',
      description: linkDesc.trim() || 'Kurumsal bağlantı',
    };
    const next = [item, ...links];
    setLinks(next);
    savePortalUsefulLinks(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'content_change',
      description: `Yeni faydalı link eklendi: ${item.title}`,
    });
    setLinkName('');
    setLinkUrl('');
    setLinkDesc('');
    onChanged();
  };

  const handleDeleteLink = (id: number, name: string) => {
    const next = links.filter((l) => l.id !== id);
    setLinks(next);
    savePortalUsefulLinks(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'content_change',
      description: `Faydalı link silindi: ${name}`,
    });
    onChanged();
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim() || !evStart.trim()) return;
    const item: CalendarEvent = {
      id: `cal-${Date.now()}`,
      title: evTitle.trim(),
      startDate: evStart.trim(),
      category: evCat,
      term: evTerm.trim() || '2026-2027',
    };
    const next = [item, ...events];
    setEvents(next);
    savePortalCalendarEvents(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'content_change',
      description: `Akademik takvim kaydı eklendi: ${item.title}`,
    });
    setEvTitle('');
    setEvStart('');
    onChanged();
  };

  const handleDeleteEvent = (id: string, title: string) => {
    const next = events.filter((ev) => ev.id !== id);
    setEvents(next);
    savePortalCalendarEvents(next);
    addAuditLog({
      userEmail: currentUser.email,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'content_change',
      description: `Akademik takvim kaydı silindi: ${title}`,
    });
    onChanged();
  };

  return (
    <div className="space-y-6">
      {/* 1. Akademik Birimler Yönetimi */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Akademik Birimler ve Modül Durumu</h3>
            <p className="text-xs text-slate-500">
              Birimlerin Canlı / Planlanan durumunu ve birim sorumlusu bilgilerini güncelleyin.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {units.map((unit) => {
            const isEditing = editingUnitId === unit.id;
            return (
              <div key={unit.id} className="py-3.5 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                        {unit.code}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{unit.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Sorumlu: {unit.managerName || 'Atanmadı'} ({unit.managerEmail || '-'})
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleUnitStatus(unit)}
                      className={`min-h-[38px] px-3 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        unit.status === 'active'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {unit.status === 'active' ? 'Aktif (Canlı)' : 'Planlanan'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingUnitId(isEditing ? null : unit.id);
                        setUnitDraft({
                          managerName: unit.managerName || '',
                          managerEmail: unit.managerEmail || '',
                          description: unit.description || '',
                        });
                      }}
                      className="min-w-[38px] min-h-[38px] rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={unitDraft.managerName || ''}
                      onChange={(e) => setUnitDraft((d) => ({ ...d, managerName: e.target.value }))}
                      placeholder="Birim sorumlusu adı"
                      className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                    <input
                      type="email"
                      value={unitDraft.managerEmail || ''}
                      onChange={(e) => setUnitDraft((d) => ({ ...d, managerEmail: e.target.value }))}
                      placeholder="Sorumlu e-posta (@adu.edu.tr)"
                      className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      value={unitDraft.description || ''}
                      onChange={(e) => setUnitDraft((d) => ({ ...d, description: e.target.value }))}
                      placeholder="Birim açıklaması"
                      className="sm:col-span-2 min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingUnitId(null)}
                        className="min-h-[36px] px-3 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        İptal
                      </button>
                      <button
                        type="button"
                        onClick={() => saveUnitEdit(unit.id)}
                        className="min-h-[36px] px-4 rounded-lg bg-[#0f2942] text-white text-xs font-semibold cursor-pointer"
                      >
                        Kaydet
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CPD Faaliyet Düzenleme / Silme */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              CPD Faaliyet Yönetimi ({activities.length})
            </h3>
            <p className="text-xs text-slate-500">
              Mevcut CPD etkinliklerinin başlık, tarih ve özetini düzenleyin veya hatalı kaydı silin.
            </p>
          </div>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 pr-1">
          {activities.map((act) => {
            const isEditing = editingActId === act.id;
            return (
              <div key={act.id} className="py-3 space-y-2">
                {!isEditing ? (
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-slate-900">{act.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {act.date} • {act.category} • {act.organizer}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingActId(act.id);
                          setActDraft({
                            title: act.title,
                            date: act.date,
                            summary: act.summary,
                            participantCount: act.participantCount,
                          });
                        }}
                        className="min-w-[36px] min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                        title="Düzenle"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`"${act.title}" faaliyetini silmek istediğinize emin misiniz?`)) {
                            onDeleteActivity(act.id);
                            onChanged();
                          }
                        }}
                        className="min-w-[36px] min-h-[36px] rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={actDraft.title || ''}
                        onChange={(e) => setActDraft((d) => ({ ...d, title: e.target.value }))}
                        className="sm:col-span-2 min-h-[38px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                        placeholder="Etkinlik başlığı"
                      />
                      <input
                        type="text"
                        value={actDraft.date || ''}
                        onChange={(e) => setActDraft((d) => ({ ...d, date: e.target.value }))}
                        className="min-h-[38px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                        placeholder="Tarih"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={actDraft.summary || ''}
                      onChange={(e) => setActDraft((d) => ({ ...d, summary: e.target.value }))}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs"
                      placeholder="Özet"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingActId(null)}
                        className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> İptal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateActivity({ ...act, ...actDraft });
                          setEditingActId(null);
                          onChanged();
                        }}
                        className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-[#0f2942] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Kaydet
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Faydalı Linkler & Akademik Takvim */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Faydalı Linkler */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">Faydalı Linkler ({links.length})</h3>
          </div>

          <form onSubmit={handleAddLink} className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <input
              type="text"
              required
              value={linkName}
              onChange={(e) => setLinkName(e.target.value)}
              placeholder="Bağlantı adı (ör. ADÜ OBİS)"
              className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
            <input
              type="url"
              required
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://..."
              className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={linkCat}
                onChange={(e) => setLinkCat(e.target.value)}
                placeholder="Kategori"
                className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
              />
              <input
                type="text"
                value={linkDesc}
                onChange={(e) => setLinkDesc(e.target.value)}
                placeholder="Kısa açıklama"
                className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[40px] rounded-xl bg-[#0f2942] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Bağlantı Ekle
            </button>
          </form>

          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100">
            {links.map((l) => (
              <div key={l.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                <div className="truncate">
                  <div className="font-semibold text-slate-800 truncate">{l.title}</div>
                  <div className="text-[10px] text-slate-400 truncate">{l.url}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteLink(l.id, l.title)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg shrink-0 cursor-pointer"
                  title="Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Akademik Takvim */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Akademik Takvim Kayıtları ({events.length})
            </h3>
          </div>

          <form onSubmit={handleAddEvent} className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <input
              type="text"
              required
              value={evTitle}
              onChange={(e) => setEvTitle(e.target.value)}
              placeholder="Etkinlik / Sınav / Tatil adı"
              className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                required
                value={evStart}
                onChange={(e) => setEvStart(e.target.value)}
                className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
              />
              <select
                value={evCat}
                onChange={(e) => setEvCat(e.target.value)}
                className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
              >
                <option value="Ders Dönemi">Ders Dönemi</option>
                <option value="Sınavlar">Sınavlar</option>
                <option value="Kayıt & Harç">Kayıt & Harç</option>
                <option value="Resmi Tatil">Resmi Tatil</option>
                <option value="Senato & Kurul">Senato & Kurul</option>
              </select>
            </div>
            <input
              type="text"
              value={evTerm}
              onChange={(e) => setEvTerm(e.target.value)}
              placeholder="Dönem (ör. 2026-2027 Güz)"
              className="w-full min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
            <button
              type="submit"
              className="w-full min-h-[40px] rounded-xl bg-[#0f2942] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Takvim Kaydı Ekle
            </button>
          </form>

          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100">
            {events.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                Henüz takvim kaydı eklenmedi.
              </div>
            ) : (
              events.map((ev) => (
                <div key={ev.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                  <div className="truncate">
                    <div className="font-semibold text-slate-800 truncate">{ev.title}</div>
                    <div className="text-[10px] text-slate-400">
                      {ev.startDate} • {ev.category}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(ev.id, ev.title)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg shrink-0 cursor-pointer"
                    title="Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
