import React from 'react';
import { TemplatesHub } from './TemplatesHub';
import { AcademicCalendarView } from './AcademicCalendarView';
import { CourseScheduleQuery } from './CourseScheduleQuery';
import { GradeCalculator } from './GradeCalculator';
import { UsefulLinksView } from './UsefulLinksView';
import { AdvisorDirectoryView } from './AdvisorDirectoryView';
import { SpeakingAudioUploadView } from './SpeakingAudioUploadView';
import { Construction } from 'lucide-react';

interface ToolsHubProps {
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
}

export const ToolsHub: React.FC<ToolsHubProps> = ({ selectedTool, setSelectedTool }) => {
  return (
    <div className="space-y-4">
      {/* Render active tool */}
      {selectedTool === 'links' && <UsefulLinksView />}
      {selectedTool === 'schedule' && <CourseScheduleQuery />}
      {(selectedTool === 'advisors' || selectedTool === 'duties') && (
        <AdvisorDirectoryView initialTab={selectedTool === 'duties' ? 'duties' : 'staff'} />
      )}
      {(selectedTool === 'calendar' || selectedTool === 'exams') && (
        <AcademicCalendarView defaultScope={selectedTool === 'exams' ? 'exams' : 'ydyo'} />
      )}
      {selectedTool === 'forms' && <TemplatesHub />}
      {selectedTool === 'grade' && <GradeCalculator />}
      {selectedTool === 'speaking_audio' && <SpeakingAudioUploadView />}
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
