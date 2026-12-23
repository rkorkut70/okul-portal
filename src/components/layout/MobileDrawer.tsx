import React, { useEffect, useState } from 'react';
import {
  X,
  Home,
  HardDrive,
  Globe,
  Clock,
  Users,
  Calendar,
  FileText,
  Calculator,
  ExternalLink,
  Layers,
  Sparkles,
  ShieldCheck,
  Mic,
} from 'lucide-react';
import { getPortalUnits, PORTAL_CONFIG_EVENT } from '../../utils/portalConfig';
import { useAuth } from '../../context/AuthContext';
import { GOOGLE_DRIVE_FOLDER_URL } from '../../data/mockData';
import type { AcademicUnit } from '../../types';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
  selectedUnitId?: string | null;
  onSelectUnit: (unit: AcademicUnit) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  selectedTool,
  setSelectedTool,
  selectedUnitId,
  onSelectUnit,
}) => {
  const [units, setUnits] = useState(() => getPortalUnits());

  const { user } = useAuth();
  const isUnitManager = user?.role === 'cpd_manager' || user?.role === 'admin';
  const managedUnit = units.find((u) => u.id === user?.managedUnitId);

  useEffect(() => {
    const sync = () => setUnits(getPortalUnits());
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, []);

  if (!isOpen) return null;

  const navigateTab = (tab: string) => {
    setActiveTab(tab);
    onClose();
  };

  const navigateTool = (tool: string) => {
    setActiveTab('tools');
    setSelectedTool(tool);
    onClose();
  };

  return (
    <div
      className="md:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex"
      onClick={onClose}
    >
      <div
        className="w-[82%] max-w-xs bg-white h-full shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Üst Başlık */}
        <div className="bg-[#0f2942] text-white px-4 py-4 flex items-center justify-between shrink-0">
          <div>
            <div className="font-extrabold text-sm tracking-tight">ADÜ YDYO PORTAL</div>
            <div className="text-[11px] text-slate-300">Hızlı Mobil Menü</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Menüyü kapat"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 active:scale-95 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Kaydırılabilir Menü İçeriği */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-8">
          {/* Birim Sorumlusu Admin Bölümü */}
          {isUnitManager && (
            <div className="space-y-1.5 pb-4 border-b border-slate-100">
              <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wider px-2 flex items-center justify-between">
                <span>Birim Yönetimi</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-extrabold">
                  {managedUnit?.code || 'Admin'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigateTab('unit-admin')}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition active:scale-95 ${
                  activeTab === 'unit-admin'
                    ? 'bg-[#0f2942] text-white'
                    : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                <ShieldCheck className={`w-4 h-4 shrink-0 ${activeTab === 'unit-admin' ? 'text-amber-400' : 'text-amber-700'}`} />
                <span>Belge &amp; Bilgilendirme Ekle</span>
              </button>
            </div>
          )}

          {/* Ana Menü */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
              Ana Menü
            </div>
            <button
              type="button"
              onClick={() => navigateTab('home')}
              className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition active:scale-95 ${
                activeTab === 'home'
                  ? 'bg-blue-50 text-blue-900 font-bold border border-blue-200'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Home className="w-4 h-4 text-blue-700 shrink-0" />
              <span>Genel Bakış & Pano</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTab('documents')}
              className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition active:scale-95 ${
                activeTab === 'documents'
                  ? 'bg-blue-50 text-blue-900 font-bold border border-blue-200'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <HardDrive className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Ortak Belge Deposu</span>
            </button>
          </div>

          {/* 5 Akademik Birim */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
              <span>Akademik Birimler (5)</span>
              <Layers className="w-3.5 h-3.5" />
            </div>
            {units.map((unit) => {
              const isCpd = unit.id === 'cpd';
              const isActive = unit.status === 'active';
              const isSelected =
                (activeTab === 'cpd' && isCpd) ||
                (activeTab === 'unit-preview' && selectedUnitId === unit.id);
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => {
                    if (isCpd) {
                      navigateTab('cpd');
                    } else {
                      onSelectUnit(unit);
                      onClose();
                    }
                  }}
                  className={`w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs transition active:scale-95 text-left ${
                    isSelected
                      ? 'bg-blue-50 text-blue-900 font-bold border border-blue-200'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate pr-2">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
                      {unit.code}
                    </span>
                    <span className="truncate">{unit.name.split(' (')[0]}</span>
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                      isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {isActive ? 'Canlı' : 'Planlanan'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Faydalı Araçlar */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
              Faydalı Araçlar
            </div>
            {[
              { id: 'links', label: 'Faydalı Linkler', Icon: Globe, color: 'text-blue-600' },
              { id: 'schedule', label: 'Ders Programı', Icon: Clock, color: 'text-teal-600' },
              { id: 'advisors', label: 'Kadro & Danışmanlar', Icon: Users, color: 'text-purple-600' },
              { id: 'calendar', label: 'Akademik Takvim', Icon: Calendar, color: 'text-indigo-600' },
              { id: 'forms', label: 'Form & Şablonlar', Icon: FileText, color: 'text-amber-600' },
              { id: 'grade', label: 'Not Hesaplama', Icon: Calculator, color: 'text-emerald-600' },
              { id: 'speaking_audio', label: 'Sınav Ses Dosyası Yükleme', Icon: Mic, color: 'text-rose-600' },
              { id: 'assignment', label: 'Ödev Takip Portalı', Icon: Sparkles, color: 'text-rose-600' },
            ].map(({ id, label, Icon, color }) => (
              <button
                key={id}
                type="button"
                onClick={() => navigateTool(id)}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition active:scale-95 ${
                  activeTab === 'tools' && selectedTool === id
                    ? 'bg-amber-50 text-amber-900 font-bold border border-amber-200'
                    : 'text-slate-700 hover:bg-slate-50 font-medium'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${color}`} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Ortak Drive Bağlantısı */}
          <a
            href={GOOGLE_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition active:scale-95"
          >
            <span className="flex items-center gap-2.5">
              <HardDrive className="w-4 h-4 text-blue-700" />
              <span>Ortak Google Drive'ı Aç</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>
      </div>
    </div>
  );
};
