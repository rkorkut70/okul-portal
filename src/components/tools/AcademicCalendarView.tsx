import React, { useState, useEffect } from 'react';
import { getPortalCalendarEvents, PORTAL_CONFIG_EVENT } from '../../utils/portalConfig';
import { UNIVERSITY_CALENDAR_SECTIONS } from '../../data/academicCalendarData';
import { EXAM_SCHEDULE_ITEMS } from '../../data/examScheduleData';
import { formatTurkishDate, formatTurkishDateRange } from '../../utils/dateFormat';
import type { CalendarEvent } from '../../types';
import { 
  Calendar as CalendarIcon, 
  Search, 
  Star, 
  Clock, 
  ExternalLink, 
  CalendarCheck,
  Plus,
  Trash2,
  X,
  CalendarRange
} from 'lucide-react';

const OFFICIAL_CALENDAR_URL = 'https://idari.adu.edu.tr/db/ogrenciisleri/tr/page-810';
const STORAGE_KEY = 'adu_portal_user_calendar_v2';

interface AcademicCalendarViewProps {
  defaultScope?: 'ydyo' | 'university' | 'exams';
}

export const AcademicCalendarView: React.FC<AcademicCalendarViewProps> = ({
  defaultScope = 'ydyo',
}) => {
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    localStorage.removeItem('adu_portal_user_calendar');
    const official = getPortalCalendarEvents();
    const officialIds = new Set(official.map((e) => e.id));
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const customOnly = parsed.filter((e: CalendarEvent) => !officialIds.has(e.id));
          return [...customOnly, ...official];
        }
      } catch {
        // ignore
      }
    }
    return official;
  });

  useEffect(() => {
    const sync = () => {
      const official = getPortalCalendarEvents();
      const officialIds = new Set(official.map((e) => e.id));
      const saved = localStorage.getItem(STORAGE_KEY);
      let customOnly: CalendarEvent[] = [];
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            customOnly = parsed.filter((e: CalendarEvent) => !officialIds.has(e.id));
          }
        } catch {
          // ignore
        }
      }
      setEvents([...customOnly, ...official]);
    };
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, []);

  const [calendarScope, setCalendarScope] = useState<'ydyo' | 'university' | 'exams'>(defaultScope);
  const [selectedUnivSection, setSelectedUnivSection] = useState<string>('all');
  const [univSearch, setUnivSearch] = useState<string>('');
  const [selectedExamGroup, setSelectedExamGroup] = useState<string>('all');
  const [examSearch, setExamSearch] = useState<string>('');

  useEffect(() => {
    setCalendarScope(defaultScope);
  }, [defaultScope]);
  const [selectedTerm, setSelectedTerm] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Event Form State
  const [newTitle, setNewTitle] = useState('');
  const [newStartDate, setNewStartDate] = useState('');
  const [newEndDate, setNewEndDate] = useState('');
  const [newCategory, setNewCategory] = useState<CalendarEvent['category']>('Sınavlar');
  const [newTerm, setNewTerm] = useState('2026-2027 Güz');
  const [newIsImportant, setNewIsImportant] = useState(false);

  const categories = ['all', 'Sınavlar', 'Kayıt & Harç', 'Ders Dönemi', 'Resmi Tatil'];

  useEffect(() => {
    const officialIds = new Set(getPortalCalendarEvents().map((e) => e.id));
    const customOnly = events.filter((e) => !officialIds.has(e.id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
  }, [events]);

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStartDate.trim()) return;

    const newEv: CalendarEvent = {
      id: 'cal-' + Date.now(),
      title: newTitle.trim(),
      startDate: newStartDate.trim(),
      endDate: newEndDate.trim() || undefined,
      category: newCategory,
      term: newTerm.trim(),
      isImportant: newIsImportant
    };

    setEvents(prev => [newEv, ...prev]);
    setIsModalOpen(false);

    // Reset Form
    setNewTitle('');
    setNewStartDate('');
    setNewEndDate('');
    setNewIsImportant(false);
  };

  const handleDeleteEvent = (id: string) => {
    if (window.confirm('Bu takvim kaydını silmek istediğinize emin misiniz?')) {
      setEvents(prev => prev.filter(ev => ev.id !== id));
    }
  };

  const filteredEvents = events.filter((ev) => {
    const matchesTerm = selectedTerm === 'all' || ev.term === selectedTerm;
    const matchesCategory = selectedCategory === 'all' || ev.category === selectedCategory;
    const matchesSearch = ev.title.toLowerCase().includes(search.toLowerCase());
    return matchesTerm && matchesCategory && matchesSearch;
  });

  const getCategoryColor = (cat: CalendarEvent['category']) => {
    switch (cat) {
      case 'Sınavlar':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'Kayıt & Harç':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Ders Dönemi':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Resmi Tatil':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-800 border-slate-200';
    }
  };

  // Unique terms in events list
  const availableTerms = Array.from(new Set(events.map(e => e.term).filter(Boolean)));

  return (
    <div className="space-y-6">

      {/* Header Banner */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold border border-indigo-100 flex-shrink-0">
              <CalendarCheck className="w-6 h-6 text-indigo-700" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base sm:text-lg text-slate-900">ADÜ Akademik Takvimi</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
                  2026–2027
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Öncelikli Yabancı Diller Yüksekokulu takvimi ile genel üniversite ve diğer birim takvimleri.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {calendarScope === 'ydyo' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center space-x-2 px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs font-bold bg-indigo-900 hover:bg-indigo-800 text-white shadow-sm transition active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Yeni Tarih Ekle</span>
              </button>
            )}

            <a
              href={OFFICIAL_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-bold bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100 shadow-sm transition active:scale-95 cursor-pointer"
              title="Öğrenci İşleri Daire Başkanlığı Akademik Takvim Sayfasını Aç"
            >
              <span>Resmi Takvim Sayfası</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Scope Switcher: YDYO Öncelikli vs Genel & Diğer Birimler */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setCalendarScope('ydyo')}
            className={`min-h-[42px] w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 text-center ${
              calendarScope === 'ydyo'
                ? 'bg-[#0f2942] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Yabancı Diller Yüksekokulu ({events.length})
          </button>
          <button
            type="button"
            onClick={() => setCalendarScope('university')}
            className={`min-h-[42px] w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 text-center ${
              calendarScope === 'university'
                ? 'bg-[#0f2942] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Genel Takvim &amp; Diğer Birimler ({UNIVERSITY_CALENDAR_SECTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => setCalendarScope('exams')}
            className={`min-h-[42px] w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 text-center ${
              calendarScope === 'exams'
                ? 'bg-[#0f2942] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Hazırlık Sınav Takvimi ({EXAM_SCHEDULE_ITEMS.length})
          </button>
        </div>
      </div>

      {/* Direct Official Link Callout Box */}
      <div className="bg-gradient-to-r from-indigo-50/80 via-blue-50/50 to-slate-50 p-4 sm:p-5 rounded-2xl border border-indigo-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start sm:items-center space-x-3">
          <div className="p-2 rounded-xl bg-indigo-100 text-indigo-800 flex-shrink-0 mt-0.5 sm:mt-0">
            <ExternalLink className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <span className="font-bold text-indigo-950 text-xs sm:text-sm">
              ADÜ Öğrenci İşleri Daire Başkanlığı Akademik Takvimi
            </span>
            <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed">
              Senato tarafından onaylanan güncel önlisans, lisans ve lisansüstü akademik takvim belgelerine doğrudan resmi web sayfasından ulaşabilirsiniz.
            </p>
          </div>
        </div>

        <a
          href={OFFICIAL_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white border border-indigo-300 font-bold text-indigo-800 hover:bg-indigo-50 shadow-2xs transition whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <span>idari.adu.edu.tr'de Aç</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {calendarScope === 'ydyo' && (
        <>
          {/* Toolbar: Term Tabs, Search & Category Filters */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          {/* Term Selector */}
          <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-1 p-1 bg-slate-100 rounded-xl text-xs font-semibold w-full sm:w-auto">
            <button
              onClick={() => setSelectedTerm('all')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg transition text-center cursor-pointer active:scale-95 ${
                selectedTerm === 'all' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tümü ({events.length})
            </button>
            {availableTerms.map(term => (
              <button
                key={term}
                onClick={() => setSelectedTerm(term)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg transition text-center cursor-pointer active:scale-95 ${
                  selectedTerm === term ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {term}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Sınav veya etkinlik ara..."
              className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
            />
          </div>

        </div>

        {/* Category Pills */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-100">
          <span className="col-span-2 sm:col-span-1 text-[11px] font-semibold text-slate-400 mr-1">Filtre:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] text-xs px-3 py-1.5 rounded-xl transition font-semibold cursor-pointer active:scale-95 text-center truncate ${
                selectedCategory === cat
                  ? 'bg-indigo-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'Tümü' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Timeline / List */}
      {filteredEvents.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200/80 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-400 mx-auto flex items-center justify-center">
            <CalendarRange className="w-7 h-7 text-indigo-300" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-sm text-slate-800">Henüz Kayıtlı Takvim Etkinliği Yok</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Sistemdeki örnek etkinlikler temizlenmiştir. Senato onaylı resmi takvimi yukarıdaki bağlantıdan görüntüleyebilir, okulunuz için takip etmek istediğiniz önemli tarihleri <strong>"Yeni Tarih Ekle"</strong> butonuyla kaydedebilirsiniz.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-900 hover:bg-indigo-800 text-white transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>İlk Tarihi Ekle</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100 shadow-xs">
          {filteredEvents.map((ev) => (
            <div
              key={ev.id}
              className={`p-4 transition hover:bg-slate-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                ev.isImportant ? 'bg-amber-50/20' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-slate-100 text-slate-700 flex-shrink-0 mt-0.5">
                  <CalendarIcon className="w-4 h-4 text-indigo-700" />
                </div>
                <div>
                  <div className="flex items-center space-x-2 flex-wrap gap-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getCategoryColor(ev.category)}`}>
                      {ev.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {ev.term}
                    </span>
                    {ev.isImportant && (
                      <span className="inline-flex items-center text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded">
                        <Star className="w-3 h-3 mr-0.5 fill-amber-500 text-amber-500" />
                        Kritik Tarih
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 mt-1">
                    {ev.title}
                  </h4>
                </div>
              </div>

              {/* Date Box & Actions */}
              <div className="sm:text-right pl-11 sm:pl-0 flex items-center justify-between sm:justify-end space-x-3 flex-shrink-0">
                <div className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>
                    {formatTurkishDateRange(ev.startDate, ev.endDate)}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteEvent(ev.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  title="Etkinliği Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
        </>
      )}

      {/* Genel Takvim (2. Sayfa) ve Diğer Birimler */}
      {calendarScope === 'university' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={univSearch}
                onChange={(e) => setUnivSearch(e.target.value)}
                placeholder="Genel takvimde veya diğer birimlerde tarih ya da başlık ara..."
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedUnivSection('all')}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedUnivSection === 'all'
                    ? 'bg-[#0f2942] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tümü ({UNIVERSITY_CALENDAR_SECTIONS.length})
              </button>
              {UNIVERSITY_CALENDAR_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSelectedUnivSection(sec.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    selectedUnivSection === sec.id
                      ? 'bg-indigo-100 text-indigo-900 border border-indigo-300 font-bold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {UNIVERSITY_CALENDAR_SECTIONS.filter(
              (sec) => selectedUnivSection === 'all' || sec.id === selectedUnivSection
            ).map((sec) => {
              const q = univSearch.trim().toLowerCase();
              const rows = sec.rows.filter(
                (r) =>
                  !q ||
                  r.title.toLowerCase().includes(q) ||
                  r.dateText.toLowerCase().includes(q) ||
                  r.group.toLowerCase().includes(q) ||
                  sec.title.toLowerCase().includes(q)
              );
              if (rows.length === 0) return null;

              return (
                <div
                  key={sec.id}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm sm:text-base font-black text-slate-900">
                        {sec.title}
                      </h4>
                      <p className="text-xs text-slate-500">{sec.subtitle}</p>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 self-start sm:self-auto">
                      {rows.length} kayıt
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {rows.map((row, rIdx) => (
                      <div
                        key={`${sec.id}-${rIdx}`}
                        className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs hover:bg-slate-50/70"
                      >
                        <div className="space-y-0.5">
                          <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 mr-2">
                            {row.group}
                          </span>
                          <span className="font-semibold text-slate-900">{row.title}</span>
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg self-start sm:self-auto shrink-0">
                          {row.dateText}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Hazırlık Sınav Takvimi (İngilizce Alt/Üst, Fransızca Alt/Üst, Almanca) */}
      {calendarScope === 'exams' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={examSearch}
                onChange={(e) => setExamSearch(e.target.value)}
                placeholder="Sınav adı, şube (İHS 101, FHS 102, AHS 101) veya tarih ara..."
                className="w-full min-h-[42px] pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedExamGroup('all')}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedExamGroup === 'all'
                    ? 'bg-[#0f2942] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tümü ({EXAM_SCHEDULE_ITEMS.length})
              </button>
              {Array.from(new Set(EXAM_SCHEDULE_ITEMS.map((e) => e.groupLabel))).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSelectedExamGroup(grp)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    selectedExamGroup === grp
                      ? 'bg-teal-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
            {EXAM_SCHEDULE_ITEMS.filter((ex) => {
              const matchGrp = selectedExamGroup === 'all' || ex.groupLabel === selectedExamGroup;
              const q = examSearch.trim().toLowerCase();
              const matchQ =
                !q ||
                ex.title.toLowerCase().includes(q) ||
                ex.dateText.toLowerCase().includes(q) ||
                ex.groupLabel.toLowerCase().includes(q) ||
                ex.branches.toLowerCase().includes(q);
              return matchGrp && matchQ;
            }).map((ex) => (
              <div
                key={ex.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-slate-50/70"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-600 text-white">
                      {ex.groupLabel}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                      {ex.category}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900">{ex.title}</div>
                  <div className="text-xs text-slate-600">{ex.dateText}</div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 self-start sm:self-center shrink-0">
                  {formatTurkishDate(ex.sortDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  <Plus className="w-4 h-4 stroke-[3]" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Yeni Takvim Etkinliği Ekle</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Etkinlik Başlığı *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Örn: Yarıyıl Sonu Genel Sınavları (Finaller)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Başlangıç Tarihi *
                  </label>
                  <input
                    type="text"
                    required
                    value={newStartDate}
                    onChange={(e) => setNewStartDate(e.target.value)}
                    placeholder="Örn: 05 Ocak 2027"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Bitiş Tarihi (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={newEndDate}
                    onChange={(e) => setNewEndDate(e.target.value)}
                    placeholder="Örn: 16 Ocak 2027"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategori
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as CalendarEvent['category'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none bg-white"
                  >
                    <option value="Sınavlar">Sınavlar</option>
                    <option value="Kayıt & Harç">Kayıt & Harç</option>
                    <option value="Ders Dönemi">Ders Dönemi</option>
                    <option value="Resmi Tatil">Resmi Tatil</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Akademik Dönem
                  </label>
                  <input
                    type="text"
                    value={newTerm}
                    onChange={(e) => setNewTerm(e.target.value)}
                    placeholder="2026-2027 Güz"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="importantCheck"
                  checked={newIsImportant}
                  onChange={(e) => setNewIsImportant(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <label htmlFor="importantCheck" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Kritik / Önemli Tarih Olarak Vurgula
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  Tarihi Kaydet
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
