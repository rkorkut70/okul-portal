import React from 'react';
import {
  Construction,
  ArrowLeft,
  Users,
  ShieldCheck,
  Mail,
  Clock,
  HardDrive,
  ExternalLink,
  FileText,
  BookOpen,
  UserCheck,
} from 'lucide-react';
import type { AcademicUnit } from '../../types';
import { ACADEMIC_UNITS_DATA, UNIT_DUTIES } from '../../data/schoolData';
import { GOOGLE_DRIVE_FOLDER_URL } from '../../data/mockData';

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
  onOpenDriveFolder,
}) => {
  const unitData = ACADEMIC_UNITS_DATA.find((u) => u.code === unit.code);
  const unitDuty = UNIT_DUTIES.find((d) => d.code === unit.code);
  const drivePath = UNIT_DRIVE_PATH_MAP[unit.code] || [];
  const managerDisplay = unitData?.head || unit.managerName;
  const members = unitData?.members || [];

  return (
    <div className="space-y-6">
      {/* Üst Başlık ve Yapım Aşamasında Bilgisi */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0f2942] text-amber-400 flex items-center justify-center shadow-lg shrink-0">
              <Construction className="w-6 h-6 sm:w-7 sm:h-7" />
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
              <h1 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight mt-1.5">
                {unit.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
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

        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>Bilgilendirme:</strong> <strong>{unit.name}</strong> etkileşimli modülü şu anda yapım aşamasındadır. Aşağıdan birime ait <strong>Belge Deposu</strong>, <strong>Birim Yönergesi</strong> ve <strong>Birim Üyeleri</strong> bilgilerine şimdiden ulaşabilirsiniz.
        </div>
      </div>

      {/* 1. Belge Deposu */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center shrink-0">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Birim Belge Deposu
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {unit.shortName} klasöründeki resmi evrak, şablon ve paylaşılan belgelere doğrudan erişin.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenDriveFolder && (
              <button
                type="button"
                onClick={() => onOpenDriveFolder(drivePath)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
              >
                <HardDrive className="w-4 h-4 text-amber-400" />
                <span>Portal Belge Deposunda Aç</span>
              </button>
            )}

            <a
              href={unitData?.driveUrl || GOOGLE_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95"
            >
              <span>Google Drive&apos;da Aç</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Birim Yönergesi (Misyon, Vizyon ve Görev Tanımları) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Birim Yönergesi ve Görev Tanımları
            </h2>
            <p className="text-xs text-slate-500">
              YDYO Kalite El Kitabı esas alınarak derlenen birim yönergesi özeti.
            </p>
          </div>
        </div>

        {unitDuty ? (
          <div className="space-y-4">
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
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Görev ve Sorumluluklar
              </h3>
              <div className="text-xs sm:text-sm text-slate-600 whitespace-pre-line leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                {unitDuty.summary}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-amber-800 font-medium pt-1">
              <FileText className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{unitDuty.note}</span>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            {unit.description || 'Bu birime ait yönerge detayları hazırlanmaktadır.'}
          </p>
        )}
      </div>

      {/* 3. Birim Üyeleri */}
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

          <button
            type="button"
            onClick={onViewAdvisors}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer self-start sm:self-auto"
          >
            <Users className="w-4 h-4" />
            <span>Tüm Kadro & İletişim</span>
          </button>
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
            {unit.managerEmail && (
              <a
                href={`mailto:${unit.managerEmail}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{unit.managerEmail}</span>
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
    </div>
  );
};
