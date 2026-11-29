import React from 'react';
import { Construction, ArrowLeft, Users, ShieldCheck, Mail, Clock } from 'lucide-react';
import type { AcademicUnit } from '../../types';

interface UnitUnderConstructionPageProps {
  unit: AcademicUnit;
  onBackHome: () => void;
  onViewAdvisors: () => void;
}

export const UnitUnderConstructionPage: React.FC<UnitUnderConstructionPageProps> = ({
  unit,
  onBackHome,
  onViewAdvisors,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0f2942] text-amber-400 flex items-center justify-center shadow-lg shrink-0">
              <Construction className="w-7 h-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200 uppercase">
                  {unit.code}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                  <Clock className="w-3 h-3" />
                  Yapım Aşamasında
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1.5">
                {unit.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {unit.shortName} Modülü
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Genel Bakışa Dön</span>
          </button>
        </div>

        <div className="py-6 space-y-5">
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
            <strong>Bilgilendirme:</strong> <strong>{unit.name}</strong> modülü şu anda yapım ve içerik hazırlık aşamasındadır. İlgili çalışma takvimi, belgeler ve birim araçları tamamlandığında CPD Birimi gibi aktif olarak kullanıma açılacaktır.
          </div>

          {unit.description && (
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-1.5">
              <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Birim Kapsamı
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {unit.description}
              </p>
            </div>
          )}

          {unit.managerName && (
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  <span>Birim Sorumlusu</span>
                </div>
                <div className="text-sm font-bold text-slate-900">{unit.managerName}</div>
              </div>
              {unit.managerEmail && (
                <a
                  href={`mailto:${unit.managerEmail}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  <span>{unit.managerEmail}</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onViewAdvisors}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            <Users className="w-4 h-4 text-amber-400" />
            <span>Kadro & Danışmanları Gör</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            <span>Ana Sayfaya Dön</span>
          </button>
        </div>
      </div>
    </div>
  );
};
