import React, { useState, useEffect } from 'react';
import {
  Construction,
  ArrowLeft,
  Users,
  ShieldCheck,
  Mail,
  Clock,
  HardDrive,
  FileText,
  Info,
  Calendar,
  UserCheck,
} from 'lucide-react';
import type { AcademicUnit } from '../../types';
import { ACADEMIC_UNITS_DATA, UNIT_DUTIES } from '../../data/schoolData';
import { UNIT_LOGOS } from '../../data/unitLogos';
import { DriveDocumentBrowser } from '../cpd/DriveDocumentBrowser';
import { UnitMembersSection } from './UnitMembersSection';
import { UnitExamsSection } from './UnitExamsSection';
import { UnitUploadedDocsSection } from './UnitUploadedDocsSection';

interface UnitUnderConstructionPageProps {
  unit: AcademicUnit;
  onBackHome: () => void;
  onViewAdvisors: () => void;
  onOpenDriveFolder?: (path: string[]) => void;
}

const UNIT_DRIVE_PATH_MAP: Record<string, string[]> = {
  SB: ['03_Testing'],
  MB: ['04_Mataryel'],
  PB: ['05_Program'],
  KAB: ['02_KAB'],
  CPD: ['01_CPD_Surekli_Mesleki_Gelisim'],
};

export const UnitUnderConstructionPage: React.FC<UnitUnderConstructionPageProps> = ({
  unit,
  onBackHome,
  onViewAdvisors,
}) => {
  const isExamUnit = unit.code === 'SB';
  const isUnitActive = unit.status === 'active' || isExamUnit;
  const [activeSubTab, setActiveSubTab] = useState<'exams' | 'documents' | 'about' | 'members'>(
    isExamUnit ? 'exams' : 'documents'
  );

  useEffect(() => {
    setActiveSubTab(unit.code === 'SB' ? 'exams' : 'documents');
  }, [unit.id, unit.code]);

  const unitData = ACADEMIC_UNITS_DATA.find((u) => u.code === unit.code);
  const unitDuty = UNIT_DUTIES.find((d) => d.code === unit.code);
  const drivePath = UNIT_DRIVE_PATH_MAP[unit.code] || [];
  const managerDisplay = unitData?.head || unit.managerName;
  const unitLogo = UNIT_LOGOS[unit.code];

  return (
    <div className="space-y-6">
      {/* Birim Başlık Kartı + Tek Satır Sekme Çubuğu */}
      <div className="bg-white rounded-3xl p-3.5 sm:p-5 border border-slate-200/80 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
          <div className="flex items-center space-x-3.5 sm:space-x-4 flex-1 min-w-0">
            {unitLogo ? (
              <img
                src={unitLogo}
                alt={`${unit.name} Logosu`}
                className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl object-contain bg-white p-1.5 shadow-md border border-slate-200 flex-shrink-0"
              />
            ) : isUnitActive ? (
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center text-white shadow-lg flex-shrink-0">
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
            ) : (
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl bg-gradient-to-br from-[#0f2942] to-indigo-900 flex items-center justify-center text-amber-400 shadow-lg flex-shrink-0">
                <Construction className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
            )}
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 tracking-wide uppercase">
                  {unit.code}
                </span>
                {isUnitActive ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    <UserCheck className="w-3 h-3" />
                    <span>Aktif Modül</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    <Clock className="w-3 h-3" />
                    <span>Yapım Aşamasında</span>
                  </span>
                )}
              </div>
              <h1 className="text-[clamp(0.95rem,2.1vw,1.35rem)] font-black text-slate-900 tracking-tight leading-snug">
                {unit.name}
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 max-w-2xl leading-snug">
                {unit.description || `${unit.shortName} modülü hazırlanmaktadır. Belge deposu, yönerge ve birim üyelerine aşağıdan erişebilirsiniz.`}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
            {managerDisplay && (
              <div className="bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200/80 text-xs text-slate-600 space-y-1 w-full sm:w-auto sm:min-w-[220px]">
                <div className="font-semibold text-slate-900 flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                  <span>Birim Sorumlusu</span>
                </div>
                <div className="font-bold text-slate-900 whitespace-nowrap">{managerDisplay}</div>
                {unit.managerEmail && (
                  <div className="text-[11px] text-slate-500 flex items-center space-x-1.5">
                    <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="break-all">{unit.managerEmail}</span>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onBackHome}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Genel Bakış</span>
            </button>
          </div>
        </div>

        {/* Tek Satırlık Sekme Çubuğu */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 border-t border-slate-100 mt-4 sm:mt-6 pt-3 sm:pt-4 overflow-x-auto no-scrollbar -mx-1 px-1 sm:mx-0">
          {isExamUnit && (
            <button
              type="button"
              onClick={() => setActiveSubTab('exams')}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer active:scale-95 ${
                activeSubTab === 'exams'
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Sınav Takvimi</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveSubTab('documents')}
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer active:scale-95 ${
              activeSubTab === 'documents'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5" />
            <span>Belge Deposu</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('about')}
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer active:scale-95 ${
              activeSubTab === 'about'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>Birim Yönergesi</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('members')}
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer active:scale-95 ${
              activeSubTab === 'members'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Birim Üyeleri</span>
          </button>
        </div>
      </div>

      {/* Seçili Sekme İçeriği */}
      {isExamUnit && activeSubTab === 'exams' && <UnitExamsSection />}

      {activeSubTab === 'documents' && (
        <div className="space-y-5">
          <UnitUploadedDocsSection unitId={unit.id} unitCode={unit.code} />
          <DriveDocumentBrowser documents={[]} initialPath={drivePath} />
        </div>
      )}

      {activeSubTab === 'about' && (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
          {unitDuty ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                <div className="space-y-1">
                  <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">
                    Misyon
                  </span>
                  <p className="text-slate-600 leading-relaxed">{unitDuty.mission}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">
                    Vizyon
                  </span>
                  <p className="text-slate-600 leading-relaxed">{unitDuty.vision}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Görev ve Sorumluluklar
                </h2>
                <div className="text-xs sm:text-sm text-slate-600 whitespace-pre-line leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                  {unitDuty.summary}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-amber-800 font-medium pt-1">
                <FileText className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{unitDuty.note}</span>
              </div>
            </>
          ) : (
            <p className="text-xs text-slate-500">
              {unit.description || 'Bu birime ait yönerge detayları hazırlanmaktadır.'}
            </p>
          )}
        </div>
      )}

      {activeSubTab === 'members' && (
        <UnitMembersSection
          unitCode={unit.code}
          managerEmail={unit.managerEmail}
          onViewAdvisors={onViewAdvisors}
        />
      )}
    </div>
  );
};
