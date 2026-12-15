import React, { useState, useEffect } from 'react';
import { CPD_ACTIVITIES, CPD_DRIVE_DOCUMENTS } from '../../data/mockData';
import { ACADEMIC_UNITS_DATA, UNIT_DUTIES } from '../../data/schoolData';
import { EXAM_SCHEDULE_ITEMS } from '../../data/examScheduleData';
import type { ActivityItem } from '../../types';
import {
  getPortalAnnouncements,
  getPortalUnits,
  getPortalUsefulLinks,
  canUserViewAnnouncement,
  getAnnouncementAudienceLabel,
  PORTAL_CONFIG_EVENT,
} from '../../utils/portalConfig';
import { useAuth } from '../../context/AuthContext';
import { formatTurkishDate } from '../../utils/dateFormat';
import { 
  GraduationCap, 
  HardDrive, 
  Calendar, 
  Calculator, 
  FileText, 
  Clock,
  ExternalLink, 
  ChevronRight,
  Globe,
  X,
  Users,
  Info,
  Megaphone,
  Pin
} from 'lucide-react';

interface HomeDashboardProps {
  setActiveTab: (tab: string) => void;
  setSelectedTool: (tool: string) => void;
  onOpenAuth: () => void;
  activities?: ActivityItem[];
  onSelectActivity?: (activityId: string) => void;
  onOpenExamUnit?: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  setActiveTab,
  setSelectedTool,
  activities = CPD_ACTIVITIES,
  onSelectActivity,
  onOpenExamUnit,
}) => {
  const { user } = useAuth();
  const [selectedUnitCode, setSelectedUnitCode] = useState<string | null>(null);
  const [upcomingTab, setUpcomingTab] = useState<'events' | 'exams' | 'updates'>('events');
  const [examLangFilter, setExamLangFilter] = useState<'Tümü' | 'İngilizce' | 'Fransızca' | 'Almanca'>('Tümü');
  const [announcements, setAnnouncements] = useState(() => getPortalAnnouncements());
  const [units, setUnits] = useState(() => getPortalUnits());
  const [usefulLinks, setUsefulLinks] = useState(() => getPortalUsefulLinks());

  useEffect(() => {
    const sync = () => {
      setAnnouncements(getPortalAnnouncements());
      setUnits(getPortalUnits());
      setUsefulLinks(getPortalUsefulLinks());
    };
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, []);

  const activeAnnouncements = [...announcements]
    .filter((a) => a.isActive && canUserViewAnnouncement(a, user))
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  const generalAnnouncements = activeAnnouncements.filter(
    (a) => a.placement !== 'upcoming_events' && a.placement !== 'guncel_bilgilendirme'
  );
  const upcomingAnnouncements = activeAnnouncements.filter(
    (a) => a.placement === 'upcoming_events'
  );
  const guncelBilgilendirmeler = activeAnnouncements.filter(
    (a) => a.placement === 'guncel_bilgilendirme'
  );
  const todayIso = new Date().toISOString().slice(0, 10);
  const todayStart = new Date(`${todayIso}T00:00:00`);
  const getDayDiff = (dateStr: string) => {
    const target = new Date(`${dateStr}T00:00:00`);
    return Math.ceil((target.getTime() - todayStart.getTime()) / (1000 * 60 * 60 * 24));
  };

  const upcomingCpdActivities = activities
    .filter((a) => {
      if (a.status !== 'upcoming') return false;
      if (!a.sortDate) return true;
      return getDayDiff(a.sortDate) >= -7;
    })
    .slice()
    .sort((a, b) => (a.sortDate || '9999-99-99').localeCompare(b.sortDate || '9999-99-99'));

  const upcomingExams = EXAM_SCHEDULE_ITEMS.filter((ex) => {
    const startDiff = getDayDiff(ex.sortDate);
    const endDiff = getDayDiff(ex.endDate);
    const isOngoing = startDiff <= 0 && endDiff >= 0;
    const isRecentlyCompleted = endDiff >= -7 && endDiff < 0;
    return isOngoing || isRecentlyCompleted || (startDiff >= 0 && startDiff <= 10);
  }).sort((a, b) => a.sortDate.localeCompare(b.sortDate));
  const filteredUpcomingExams = upcomingExams.filter(
    (ex) => examLangFilter === 'Tümü' || ex.language === examLangFilter
  );

  const getProximityStyle = (sortDate?: string, endDate?: string) => {
    if (!sortDate) {
      return {
        card: 'border-l-4 border-l-blue-500 border-blue-200 bg-blue-50/50 hover:border-blue-400',
        badge: 'bg-blue-600 text-white',
        label: 'Planlandı',
      };
    }
    const diffDays = getDayDiff(sortDate);
    const endDiffDays = endDate ? getDayDiff(endDate) : diffDays;

    if (endDiffDays < 0) {
      return {
        card: 'border-l-4 border-l-emerald-500 border-emerald-200/80 bg-emerald-50/40 hover:border-emerald-300',
        badge: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
        label: 'Tamamlandı',
      };
    }
    if (diffDays <= 0) {
      return {
        card: 'border-l-4 border-l-rose-600 border-rose-300 bg-rose-50/90 hover:border-rose-500 shadow-sm',
        badge: 'bg-rose-600 text-white animate-pulse',
        label: diffDays === 0 ? 'Bugün!' : 'Devam Ediyor',
      };
    }
    if (diffDays <= 7) {
      return {
        card: 'border-l-4 border-l-rose-500 border-rose-300 bg-rose-50/80 hover:border-rose-400 shadow-sm',
        badge: 'bg-rose-600 text-white',
        label: diffDays === 1 ? 'Yarın!' : `${diffDays} gün kaldı`,
      };
    }
    if (diffDays <= 21) {
      return {
        card: 'border-l-4 border-l-amber-500 border-amber-300 bg-amber-50/80 hover:border-amber-400 shadow-sm',
        badge: 'bg-amber-400 text-slate-950',
        label: `${diffDays} gün kaldı`,
      };
    }
    if (diffDays <= 60) {
      return {
        card: 'border-l-4 border-l-blue-500 border-blue-200 bg-blue-50/60 hover:border-blue-400',
        badge: 'bg-blue-600 text-white',
        label: `${diffDays} gün kaldı`,
      };
    }
    return {
      card: 'border-l-4 border-l-emerald-500 border-emerald-200 bg-emerald-50/50 hover:border-emerald-400',
      badge: 'bg-emerald-600 text-white',
      label: `${diffDays} gün kaldı`,
    };
  };

  const recentActivities = CPD_ACTIVITIES.slice(0, 3);
  const pinnedDocs = CPD_DRIVE_DOCUMENTS.filter(d => d.isPinned).slice(0, 3);

  const unitCodeMap: Record<string, string> = {
    'testing': 'SB',
    'material': 'MB',
    'program': 'PB',
    'cpd': 'CPD',
    'kab': 'KAB',
    'sb': 'SB',
    'mb': 'MB',
    'pb': 'PB',
    'SB': 'SB',
    'MB': 'MB',
    'PB': 'PB',
    'CPD': 'CPD',
    'KAB': 'KAB',
    'Testing': 'SB',
    'Materyal': 'MB',
    'Program': 'PB'
  };

  const activeUnitDuty = UNIT_DUTIES.find(d => 
    d.code === selectedUnitCode || 
    unitCodeMap[d.code] === selectedUnitCode ||
    (selectedUnitCode === 'SB' && (d.code === 'SB' || d.code === 'Testing' || d.name.includes('SINAV'))) ||
    (selectedUnitCode === 'MB' && (d.code === 'MB' || d.code === 'Materyal' || d.name.includes('MATERYAL'))) ||
    (selectedUnitCode === 'PB' && (d.code === 'PB' || d.code === 'Program' || d.name.includes('PROGRAM'))) ||
    (selectedUnitCode === 'CPD' && (d.code === 'CPD' || d.name.includes('MESLEKİ'))) ||
    (selectedUnitCode === 'KAB' && (d.code === 'KAB' || d.name.includes('KALİTE')))
  );

  const activeUnitData = ACADEMIC_UNITS_DATA.find(u => 
    u.code === selectedUnitCode || 
    unitCodeMap[u.code] === selectedUnitCode ||
    (selectedUnitCode === 'SB' && (u.code === 'SB' || u.name.includes('SINAV'))) ||
    (selectedUnitCode === 'MB' && (u.code === 'MB' || u.name.includes('MATERYAL'))) ||
    (selectedUnitCode === 'PB' && (u.code === 'PB' || u.name.includes('PROGRAM'))) ||
    (selectedUnitCode === 'CPD' && (u.code === 'CPD' || u.name.includes('MESLEKİ'))) ||
    (selectedUnitCode === 'KAB' && (u.code === 'KAB' || u.name.includes('KALİTE')))
  );

  const getUnitBadgeStyle = (code: string, isCpd: boolean) => {
    if (isCpd) {
      return 'bg-blue-900 text-white shadow-sm ring-1 ring-blue-950';
    }
    switch (code) {
      case 'SB':
        return 'bg-purple-100 text-purple-900 border border-purple-300 font-black';
      case 'MB':
        return 'bg-amber-100 text-amber-950 border border-amber-300 font-black';
      case 'PB':
        return 'bg-teal-100 text-teal-950 border border-teal-300 font-black';
      case 'KAB':
        return 'bg-emerald-100 text-emerald-950 border border-emerald-300 font-black';
      default:
        return 'bg-blue-50 text-blue-800 border border-blue-200 font-black';
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Panelinden Yayınlanan Genel Duyurular */}
      {generalAnnouncements.length > 0 && (
        <div className="space-y-2.5">
          {generalAnnouncements.map((ann) => {
            const levelStyle =
              ann.level === 'urgent'
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : ann.level === 'warning'
                ? 'bg-amber-50 border-amber-200 text-amber-950'
                : 'bg-blue-50 border-blue-200 text-blue-950';
            return (
              <div
                key={ann.id}
                className={`p-3.5 sm:p-4 rounded-2xl border shadow-2xs flex items-start gap-3 ${levelStyle}`}
              >
                <Megaphone className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold">{ann.title}</span>
                    {ann.isPinned && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/70 border border-current/20">
                        <Pin className="w-2.5 h-2.5" /> Sabit
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-0.5 opacity-90">{ann.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Fast Shortcuts: 4 Pillars (Kompakt Mobil 2x2 / Masaüstü 4x1 Grid) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        
        {/* Shortcut 1 - CPD */}
        <div 
          onClick={() => setActiveTab('cpd')}
          className="bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs hover:border-blue-400 hover:shadow-md transition active:scale-95 cursor-pointer group flex items-center gap-2.5 sm:flex-col sm:items-start sm:justify-between sm:gap-2 min-h-[52px]"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-bold group-hover:scale-105 transition shrink-0">
            <GraduationCap className="w-4 h-4 text-blue-700" />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-700 transition truncate">
              CPD Faaliyetleri
            </h4>
            <p className="hidden sm:block text-[11px] text-slate-500 leading-snug line-clamp-1 mt-0.5">
              Çalıştaylar, seminerler ve belgeler.
            </p>
          </div>
        </div>

        {/* Shortcut 2 - Drive */}
        <div 
          onClick={() => setActiveTab('documents')}
          className="bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs hover:border-amber-400 hover:shadow-md transition active:scale-95 cursor-pointer group flex items-center gap-2.5 sm:flex-col sm:items-start sm:justify-between sm:gap-2 min-h-[52px]"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold group-hover:scale-105 transition shrink-0">
            <HardDrive className="w-4 h-4 text-amber-700" />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-amber-700 transition truncate">
              Ortak Drive
            </h4>
            <p className="hidden sm:block text-[11px] text-slate-500 leading-snug line-clamp-1 mt-0.5">
              Resmi belge arşivi ve yönergeler.
            </p>
          </div>
        </div>

        {/* Shortcut 3 - Ders Programı */}
        <div 
          onClick={() => { setActiveTab('tools'); setSelectedTool('schedule'); }}
          className="bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs hover:border-teal-400 hover:shadow-md transition active:scale-95 cursor-pointer group flex items-center gap-2.5 sm:flex-col sm:items-start sm:justify-between sm:gap-2 min-h-[52px]"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center font-bold group-hover:scale-105 transition shrink-0">
            <Clock className="w-4 h-4 text-teal-700" />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-teal-700 transition truncate">
              Ders Programı
            </h4>
            <p className="hidden sm:block text-[11px] text-slate-500 leading-snug line-clamp-1 mt-0.5">
              Hoca, şube ve oda durum sorgusu.
            </p>
          </div>
        </div>

        {/* Shortcut 4 - Not Hesaplayıcı */}
        <div 
          onClick={() => { setActiveTab('tools'); setSelectedTool('grade'); }}
          className="bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-400 hover:shadow-md transition active:scale-95 cursor-pointer group flex items-center gap-2.5 sm:flex-col sm:items-start sm:justify-between sm:gap-2 min-h-[52px]"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold group-hover:scale-105 transition shrink-0">
            <Calculator className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700 transition truncate">
              Not Hesaplama
            </h4>
            <p className="hidden sm:block text-[11px] text-slate-500 leading-snug line-clamp-1 mt-0.5">
              Vize-final harf notu simülatörü.
            </p>
          </div>
        </div>

      </div>

      {/* Yaklaşan Etkinlikler & Yaklaşan Sınavlar */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-amber-300/90 shadow-md space-y-4">
        <div className="flex flex-col gap-3 pb-3 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center shadow-sm shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm sm:text-base font-black text-slate-900">
                    {upcomingTab === 'events'
                      ? 'Yaklaşan Etkinlikler'
                      : upcomingTab === 'exams'
                      ? 'Yaklaşan Sınavlar'
                      : 'Güncel Bilgilendirme'}
                  </h3>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                    {upcomingTab === 'events'
                      ? `${upcomingCpdActivities.length + upcomingAnnouncements.length} Etkinlik`
                      : upcomingTab === 'exams'
                      ? `${filteredUpcomingExams.length} Sınav`
                      : `${guncelBilgilendirmeler.length} Bilgilendirme`}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {upcomingTab === 'updates'
                    ? 'Birim sorumluları tarafından paylaşılan güncel duyuru ve bilgilendirmeler.'
                    : 'Tarih yaklaştıkça renk yoğunluğu artar (Acil: ≤7 gün • Yakın: 8–21 gün • Planlı: 22+ gün).'}
                </p>
              </div>
            </div>

            {upcomingTab !== 'updates' && (
              <button
                type="button"
                onClick={() => {
                  if (upcomingTab === 'events') {
                    setActiveTab('cpd');
                  } else if (onOpenExamUnit) {
                    onOpenExamUnit();
                  } else {
                    setActiveTab('tools');
                    setSelectedTool('exams');
                  }
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900 hover:underline self-start sm:self-auto cursor-pointer min-h-[36px]"
              >
                <span>{upcomingTab === 'events' ? 'Tüm CPD Takvimi' : 'Sınav Birimi Takvimi'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sekmeler: Yaklaşan Etkinlikler | Yaklaşan Sınavlar | Güncel Bilgilendirme */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="grid grid-cols-1 sm:inline-flex sm:flex-wrap p-1 bg-slate-100 rounded-xl gap-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setUpcomingTab('events')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer active:scale-95 ${
                  upcomingTab === 'events'
                    ? 'bg-[#0f2942] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Yaklaşan Etkinlikler ({upcomingCpdActivities.length + upcomingAnnouncements.length})
              </button>
              <button
                type="button"
                onClick={() => setUpcomingTab('exams')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer active:scale-95 ${
                  upcomingTab === 'exams'
                    ? 'bg-[#0f2942] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Yaklaşan Sınavlar ({upcomingExams.length})
              </button>
              <button
                type="button"
                onClick={() => setUpcomingTab('updates')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer active:scale-95 ${
                  upcomingTab === 'updates'
                    ? 'bg-[#0f2942] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Güncel Bilgilendirme ({guncelBilgilendirmeler.length})
              </button>
            </div>

            {upcomingTab === 'exams' && (
              <div className="flex flex-wrap items-center gap-1">
                {(['Tümü', 'İngilizce', 'Fransızca', 'Almanca'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setExamLangFilter(lang)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      examLangFilter === lang
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {upcomingTab === 'events' && (
          upcomingCpdActivities.length === 0 && upcomingAnnouncements.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70 text-center text-xs text-slate-500">
              Şu an planlanmış yaklaşan etkinlik bulunmamaktadır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {upcomingAnnouncements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-4 rounded-2xl border border-l-4 border-l-indigo-600 border-indigo-200/80 bg-indigo-50/50 space-y-2 flex flex-col justify-between shadow-2xs"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-600 text-white">
                        Yönetim Duyurusu
                      </span>
                      {ann.eventDate && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200">
                          {ann.eventDate}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{ann.title}</h4>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {ann.content}
                    </p>
                  </div>
                </div>
              ))}

              {upcomingCpdActivities.map((act) => {
                const prox = getProximityStyle(act.sortDate);
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => (onSelectActivity ? onSelectActivity(act.id) : setActiveTab('cpd'))}
                    className={`text-left p-4 rounded-2xl border transition active:scale-[0.99] cursor-pointer space-y-2 flex flex-col justify-between ${prox.card}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${prox.badge}`}>
                            {prox.label}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200">
                            {act.date}
                          </span>
                        </div>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">
                        {act.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {act.summary}
                      </p>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 pt-1.5 border-t border-slate-200/60 flex items-center justify-between gap-2">
                      <span className="truncate">{act.trainers || act.organizer}</span>
                      <span className="text-blue-700 font-bold shrink-0">Detay →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )
        )}

        {upcomingTab === 'exams' && (
          filteredUpcomingExams.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70 text-center text-xs text-slate-500">
              Önümüzdeki 10 gün içinde planlanmış sınav bulunmamaktadır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredUpcomingExams.map((exam) => {
                const prox = getProximityStyle(exam.sortDate, exam.endDate);
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => {
                      if (onOpenExamUnit) {
                        onOpenExamUnit();
                      } else {
                        setActiveTab('tools');
                        setSelectedTool('exams');
                      }
                    }}
                    className={`text-left p-4 rounded-2xl border transition active:scale-[0.99] cursor-pointer space-y-2 flex flex-col justify-between ${prox.card}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${prox.badge}`}>
                          {prox.label}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-600 text-white">
                          {exam.groupLabel}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200">
                          {exam.category}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {exam.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {exam.dateText}
                      </p>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 pt-1.5 border-t border-slate-200/60 flex items-center justify-between gap-2">
                      <span className="truncate">Şubeler: {exam.branches}</span>
                      <span className="text-blue-700 font-bold shrink-0">Sınav Takvimi →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )
        )}

        {upcomingTab === 'updates' && (
          guncelBilgilendirmeler.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70 text-center text-xs text-slate-500">
              Birim sorumluları tarafından eklenmiş güncel bilgilendirme bulunmamaktadır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {guncelBilgilendirmeler.map((ann) => (
                <div
                  key={ann.id}
                  className={`p-4 rounded-2xl border border-l-4 space-y-2 flex flex-col justify-between shadow-2xs ${
                    ann.level === 'urgent'
                      ? 'border-l-rose-600 border-rose-200 bg-rose-50/50'
                      : ann.level === 'warning'
                      ? 'border-l-amber-500 border-amber-200 bg-amber-50/50'
                      : 'border-l-blue-600 border-blue-200/80 bg-blue-50/40'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#0f2942] text-white">
                        {ann.unitCode ? `${ann.unitCode}${ann.unitName ? ` · ${ann.unitName}` : ''}` : 'Birim Bilgilendirmesi'}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          ann.level === 'urgent'
                            ? 'bg-rose-600 text-white'
                            : ann.level === 'warning'
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-blue-600 text-white'
                        }`}
                      >
                        {ann.level === 'urgent'
                          ? 'Acil'
                          : ann.level === 'warning'
                          ? 'Önemli'
                          : 'Bilgilendirme'}
                      </span>
                      {ann.audience && ann.audience !== 'all' && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {getAnnouncementAudienceLabel(ann)}
                        </span>
                      )}
                      {(ann.eventDate || ann.createdAt) && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200">
                          {formatTurkishDate(ann.eventDate || ann.createdAt.slice(0, 10))}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{ann.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {ann.content}
                    </p>
                  </div>
                  {ann.authorName && (
                    <div className="text-[11px] font-semibold text-slate-500 pt-1.5 border-t border-slate-200/60">
                      {ann.authorName}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Two Column Layout: Academic Units & Recent Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left (2 cols): 5 Academic Units */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900">Yüksekokulumuz Akademik Birimleri</h3>
              <p className="text-[11px] sm:text-xs text-slate-500">Birimlerimizin faaliyetleri, komisyon kararları ve Drive arşivleri.</p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 hidden xs:inline-block">
              Modüler
            </span>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {units.map((unit) => {
              const isCpd = unit.id === 'cpd';
              const excelUnit = ACADEMIC_UNITS_DATA.find(u => 
                u.code === unit.code ||
                (unit.id === 'testing' && (u.code === 'SB' || u.name.includes('SINAV'))) ||
                (unit.id === 'material' && (u.code === 'MB' || u.name.includes('MATERYAL'))) ||
                (unit.id === 'program' && (u.code === 'PB' || u.name.includes('PROGRAM'))) ||
                (unit.id === 'cpd' && (u.code === 'CPD' || u.name.includes('MESLEKİ'))) ||
                (unit.id === 'kab' && (u.code === 'KAB' || u.name.includes('KALİTE')))
              );
              const displayCode = excelUnit?.code || unit.code;
              const targetCode = displayCode;
              const managerTitle = excelUnit?.head || unit.managerName;

              return (
                <div
                  key={unit.id}
                  onClick={() => setSelectedUnitCode(targetCode)}
                  className="p-3 sm:p-4 rounded-2xl border border-slate-200/90 bg-white hover:border-blue-400 hover:shadow-md transition active:scale-[0.99] cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3 truncate">
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-black text-xs sm:text-sm tracking-wider flex-shrink-0 transition group-hover:scale-105 shadow-2xs ${getUnitBadgeStyle(displayCode, isCpd)}`}>
                      {displayCode}
                    </div>
                    <div className="truncate">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-700 transition truncate">
                          {unit.name}
                        </span>
                        {isCpd ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 uppercase flex-shrink-0">
                            Pilot
                          </span>
                        ) : managerTitle ? (
                          <span className="text-[9px] font-medium px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 hidden sm:inline-block">
                            {managerTitle.split(' ')[0]}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 truncate mt-0.5">
                        {unit.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 flex-shrink-0 pl-2">
                    <span className="text-xs font-bold text-blue-700 group-hover:translate-x-0.5 transition hidden sm:inline">
                      Görev & Bilgi
                    </span>
                    <div className="w-7 h-7 sm:w-auto sm:h-auto rounded-lg bg-slate-50 sm:bg-transparent flex items-center justify-center text-blue-700">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right (1 col): Recent Activities & Pinned Documents */}
        <div className="space-y-6">

          {/* Latest CPD Activities */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">
                Son Faaliyetler
              </h4>
              <button
                onClick={() => setActiveTab('cpd')}
                className="text-xs text-blue-700 hover:underline font-bold cursor-pointer"
              >
                Tümü
              </button>
            </div>

            <div className="space-y-3">
              {recentActivities.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-400 space-y-1">
                  <Calendar className="w-6 h-6 mx-auto text-slate-300" />
                  <p>Henüz kayıtlı faaliyet bulunmuyor.</p>
                </div>
              ) : (
                recentActivities.map((act) => (
                  <div key={act.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-800 bg-blue-100/70 px-2 py-0.2 rounded-full">
                        {act.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {act.date.split(',')[0]}
                      </span>
                    </div>
                    <h5 className="font-bold text-xs text-slate-800 line-clamp-1">
                      {act.title}
                    </h5>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {act.summary}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pinned Drive Documents */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">
                Önemli Drive Evrakları
              </h4>
              <button
                onClick={() => setActiveTab('documents')}
                className="text-xs text-blue-700 hover:underline font-bold cursor-pointer"
              >
                Depo
              </button>
            </div>

            <div className="space-y-2">
              {pinnedDocs.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-400 space-y-1">
                  <FileText className="w-6 h-6 mx-auto text-slate-300" />
                  <p>Henüz sabitlenmiş evrak bulunmuyor.</p>
                </div>
              ) : (
                pinnedDocs.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 bg-white flex items-center justify-between transition group"
                  >
                    <div className="flex items-center space-x-2 truncate">
                      <FileText className="w-4 h-4 text-rose-600 flex-shrink-0" />
                      <span className="text-xs font-semibold text-slate-800 group-hover:text-blue-700 truncate">
                        {doc.title}
                      </span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 flex-shrink-0 ml-2" />
                  </a>
                ))
              )}
            </div>
          </div>

          {/* Sık Kullanılan Hızlı Portallar */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-blue-700" />
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                  Hızlı Portallar & Linkler
                </h4>
              </div>
              <button
                onClick={() => { setActiveTab('tools'); setSelectedTool('links'); }}
                className="text-xs text-blue-700 hover:underline font-bold cursor-pointer"
              >
                Tümü ({usefulLinks.length})
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {usefulLinks.slice(0, 6).map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-blue-800 bg-blue-100/70 px-1.5 py-0.2 rounded">
                      {item.title.split(' - ')[0]}
                    </span>
                    <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-blue-700" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-800 group-hover:text-blue-700 truncate">
                    {item.title.split(' - ')[1] || item.title}
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Academic Unit Detail Modal */}
      {selectedUnitCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 font-mono">
                  {activeUnitDuty?.code || selectedUnitCode}
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {activeUnitDuty?.name || activeUnitData?.name || selectedUnitCode}
                </h3>
                <p className="text-xs text-slate-500">
                  Birim Sorumlusu: <strong className="text-slate-900">{activeUnitDuty?.head || activeUnitData?.head}</strong>
                </p>
              </div>

              <button
                onClick={() => setSelectedUnitCode(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Kalite El Kitabı Notice Banner */}
            <div className="bg-blue-50 border border-blue-200/80 rounded-2xl p-3.5 flex items-start space-x-2.5 text-blue-900 text-xs">
              <Info className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold">Kalite Güvencesi ve Görev Tanımı Notu:</span>
                <p className="text-blue-800/90 leading-snug">
                  Görev ve sorumluluklar <strong>YDYO Kalite El Kitabı</strong>'ndan özetlenmiştir. Tam ve detaylı görev tanımları ile yönergeler için Kalite El Kitabı'na başvurunuz.
                </p>
              </div>
            </div>

            {/* Misyon & Vizyon */}
            {activeUnitDuty && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="space-y-1">
                  <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Misyon</span>
                  <p className="text-slate-600 leading-relaxed">{activeUnitDuty.mission}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Vizyon</span>
                  <p className="text-slate-600 leading-relaxed">{activeUnitDuty.vision}</p>
                </div>
              </div>
            )}

            {/* Summary Duties */}
            {activeUnitDuty && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Özet Görev ve Sorumluluklar:
                </h4>
                <div className="text-xs text-slate-600 whitespace-pre-line leading-relaxed bg-slate-50/60 p-3.5 rounded-xl border border-slate-100">
                  {activeUnitDuty.summary}
                </div>
              </div>
            )}

            {/* Unit Members */}
            {activeUnitData && activeUnitData.members.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5 text-blue-700" />
                  <span>Birim Komisyon Üyeleri ({activeUnitData.members.length})</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeUnitData.members.map((m, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              {selectedUnitCode === 'CPD' ? (
                <button
                  onClick={() => {
                    setSelectedUnitCode(null);
                    setActiveTab('cpd');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>CPD Modülüne Git</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-[11px] text-slate-400 italic">
                  Bu birimin dijital modülü hazırlık aşamasındadır.
                </span>
              )}

              <button
                onClick={() => setSelectedUnitCode(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
