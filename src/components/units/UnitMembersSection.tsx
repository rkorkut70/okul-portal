import React from 'react';
import { Users, ShieldCheck, Mail, UserCheck } from 'lucide-react';
import { ACADEMIC_UNITS_DATA } from '../../data/schoolData';

interface UnitMembersSectionProps {
  unitCode: string;
  managerEmail?: string;
  onViewAdvisors?: () => void;
}

export const UnitMembersSection: React.FC<UnitMembersSectionProps> = ({
  unitCode,
  managerEmail,
  onViewAdvisors,
}) => {
  const unitData = ACADEMIC_UNITS_DATA.find((u) => u.code === unitCode);
  const managerDisplay = unitData?.head;
  const members = unitData?.members || [];

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Birim Üyeleri ({members.length + (managerDisplay ? 1 : 0)})
            </h2>
            <p className="text-xs text-slate-500">
              2026–2027 Akademik Yılı görevli öğretim elemanları.
            </p>
          </div>
        </div>

        {onViewAdvisors && (
          <button
            type="button"
            onClick={onViewAdvisors}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer self-start sm:self-auto"
          >
            <Users className="w-4 h-4" />
            <span>Tüm Kadro &amp; İletişim</span>
          </button>
        )}
      </div>

      {managerDisplay && (
        <div className="bg-blue-50/70 rounded-2xl p-4 border border-blue-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#0f2942] text-amber-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-800">
                Birim Sorumlusu
              </div>
              <div className="text-sm font-bold text-slate-900">{managerDisplay}</div>
            </div>
          </div>
          {managerEmail && (
            <a
              href={`mailto:${managerEmail}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{managerEmail}</span>
            </a>
          )}
        </div>
      )}

      {members.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {members.map((member) => (
            <div
              key={member}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs font-semibold text-slate-800"
            >
              <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{member}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-500">Bu birime atanmış ek üye kaydı bulunmuyor.</p>
      )}
    </div>
  );
};
