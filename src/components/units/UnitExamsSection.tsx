import React, { useMemo, useState } from 'react';
import { Calendar, Search, CheckCircle2, Clock } from 'lucide-react';
import { EXAM_SCHEDULE_ITEMS } from '../../data/examScheduleData';
import { formatTurkishDate } from '../../utils/dateFormat';

export const UnitExamsSection: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const todayIso = new Date().toISOString().slice(0, 10);

  const enriched = useMemo(() => {
    const today = new Date(`${todayIso}T00:00:00`);
    return EXAM_SCHEDULE_ITEMS.map((ex) => {
      const isCompleted = ex.endDate < todayIso;
      const target = new Date(`${ex.sortDate}T00:00:00`);
      const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return { ...ex, isCompleted, diffDays };
    });
  }, [todayIso]);

  const upcomingCount = enriched.filter((e) => !e.isCompleted).length;
  const completedCount = enriched.filter((e) => e.isCompleted).length;

  const groups = useMemo(() => {
    const map = new Map<string, { groupLabel: string; shortTitle: string; branches: string }>();
    for (const item of EXAM_SCHEDULE_ITEMS) {
      if (!map.has(item.groupLabel)) {
        const shortTitle = item.groupLabel.replace(/\s*\([^)]*\)\s*$/, '').trim();
        map.set(item.groupLabel, {
          groupLabel: item.groupLabel,
          shortTitle,
          branches: item.branches,
        });
      }
    }
    return Array.from(map.values());
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enriched.filter((ex) => {
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'upcoming' && !ex.isCompleted) ||
        (statusFilter === 'completed' && ex.isCompleted);
      const matchGroup = selectedGroup === 'all' || ex.groupLabel === selectedGroup;
      const matchSearch =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.dateText.toLowerCase().includes(q) ||
        ex.groupLabel.toLowerCase().includes(q) ||
        ex.branches.toLowerCase().includes(q);
      return matchStatus && matchGroup && matchSearch;
    });
  }, [enriched, statusFilter, selectedGroup, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                2026–2027 Güz Yarıyılı Sınav Takvimi
              </h2>
              <p className="text-xs text-slate-500">
                İngilizce Alt/Üst Kur, Fransızca Alt/Üst Kur ve Almanca hazırlık şubeleri.
              </p>
            </div>
          </div>

          <div className="inline-flex p-1 bg-slate-100 rounded-xl gap-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-[#0f2942] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tümü ({enriched.length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('upcoming')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                statusFilter === 'upcoming'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Yaklaşan ({upcomingCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('completed')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                statusFilter === 'completed'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tamamlanan ({completedCount})
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Sınav adı, şube (İHS 101, FHS 102, AHS 101) veya tarih ara..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            className={`w-full md:w-auto min-w-0 min-h-[48px] px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition cursor-pointer flex flex-col items-center justify-center text-center leading-tight active:scale-95 ${
              selectedGroup === 'all'
                ? 'bg-[#0f2942] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>Tüm Programlar</span>
            <span className="text-[10px] font-medium opacity-80 mt-0.5">
              {EXAM_SCHEDULE_ITEMS.length} Sınav
            </span>
          </button>
          {groups.map((grp) => (
            <button
              key={grp.groupLabel}
              type="button"
              onClick={() => setSelectedGroup(grp.groupLabel)}
              className={`w-full md:w-auto min-w-0 min-h-[48px] px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold transition cursor-pointer flex flex-col items-center justify-center text-center leading-tight active:scale-95 ${
                selectedGroup === grp.groupLabel
                  ? 'bg-teal-600 text-white font-bold'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{grp.shortTitle}</span>
              <span className="text-[10px] font-medium opacity-85 mt-0.5">
                {grp.branches}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Seçili filtreye uygun sınav kaydı bulunamadı.
          </div>
        ) : (
          filtered.map((ex) => (
            <div
              key={ex.id}
              className={`p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors ${
                ex.isCompleted ? 'opacity-80 bg-slate-50/40' : 'hover:bg-slate-50/70'
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {ex.isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      Tamamlandı
                    </span>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        ex.diffDays <= 7
                          ? 'bg-rose-600 text-white'
                          : ex.diffDays <= 21
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {ex.diffDays <= 0
                        ? 'Bugün / Devam Ediyor'
                        : ex.diffDays === 1
                        ? 'Yarın'
                        : `${ex.diffDays} gün kaldı`}
                    </span>
                  )}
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
          ))
        )}
      </div>
    </div>
  );
};
