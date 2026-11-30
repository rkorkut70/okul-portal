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
  Users 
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

    </div>
  );
};
