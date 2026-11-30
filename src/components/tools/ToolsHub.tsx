import React from 'react';
import { TemplatesHub } from './TemplatesHub';
import { AcademicCalendarView } from './AcademicCalendarView';
import { CourseScheduleQuery } from './CourseScheduleQuery';
import { GradeCalculator } from './GradeCalculator';
import { UsefulLinksView } from './UsefulLinksView';
import { AdvisorDirectoryView } from './AdvisorDirectoryView';
import { 
  FileText, 
  Calendar, 
  Calculator, 
  Wrench, 
  Clock, 
  Globe, 
  Users,
  Construction
} from 'lucide-react';

interface ToolsHubProps {
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
}

const TOOL_TABS = [
  { id: 'links', label: 'Faydalı Linkler', Icon: Globe, iconColor: 'text-blue-600' },
  { id: 'schedule', label: 'Ders Programı', Icon: Clock, iconColor: 'text-teal-600' },
  { id: 'advisors', label: 'Kadro & Rehber', Icon: Users, iconColor: 'text-purple-600' },
  { id: 'calendar', label: 'Akademik Takvim', Icon: Calendar, iconColor: 'text-indigo-600' },
  { id: 'forms', label: 'Formlar', Icon: FileText, iconColor: 'text-amber-600' },
  { id: 'grade', label: 'Not Hesaplama', Icon: Calculator, iconColor: 'text-emerald-600' },
];

export const ToolsHub: React.FC<ToolsHubProps> = ({ selectedTool, setSelectedTool }) => {
  return (
    <div className="space-y-4">
      {/* Yalnızca Faydalı Linkler görünümünde gösterilen kompakt araç çubuğu */}
      {selectedTool === 'links' && (
        <div className="bg-white px-4 py-3 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-800 flex items-center justify-center border border-amber-500/25 shrink-0">
              <Wrench className="w-4 h-4 text-amber-700" />
            </div>
            <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
              Faydalı Linkler
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {TOOL_TABS.map(({ id, label, Icon, iconColor }) => {
              const isActive = selectedTool === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedTool(id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-xl text-[11px] sm:text-xs font-bold transition cursor-pointer active:scale-95 ${
                    isActive
                      ? 'bg-[#0f2942] text-white shadow-xs'
                      : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-300' : iconColor}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Render active tool */}
      {selectedTool === 'links' && <UsefulLinksView />}
      {selectedTool === 'schedule' && <CourseScheduleQuery />}
      {(selectedTool === 'advisors' || selectedTool === 'duties') && (
        <AdvisorDirectoryView initialTab={selectedTool === 'duties' ? 'duties' : 'staff'} />
      )}
      {selectedTool === 'calendar' && <AcademicCalendarView />}
      {selectedTool === 'forms' && <TemplatesHub />}
      {selectedTool === 'grade' && <GradeCalculator />}
      {selectedTool === 'assignment' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0f2942] text-amber-400 flex items-center justify-center shadow-lg shrink-0">
              <Construction className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <span className="inline-flex items-center text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                Yapım Aşamasında
              </span>
              <h2 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                Ödev Takip Portalı
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Öğrenci ödev teslim, değerlendirme ve süreç izleme modülü.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
            <strong>Bilgilendirme:</strong> Ödev Takip Modülü şu anda yapım aşamasındadır. Tasarım ve sistem entegrasyonu tamamlandığında öğretim elemanlarımızın kullanımına açılacaktır.
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedTool('forms')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              Form & Şablonlara Git
            </button>
            <button
              type="button"
              onClick={() => setSelectedTool('links')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              Faydalı Linklere Git
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
