import React, { useState, useEffect } from 'react';
import { getPortalUnits, PORTAL_CONFIG_EVENT } from '../../utils/portalConfig';
import { useAuth } from '../../context/AuthContext';
import type { AcademicUnit } from '../../types';
import { 
  Home, 
  Wrench, 
  FileText, 
  Calendar, 
  Calculator, 
  ExternalLink, 
  HardDrive,
  Sparkles,
  Layers,
  Clock,
  Globe,
  Users,
  ShieldCheck,
  Mic
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
  selectedUnitId?: string | null;
  onSelectUnit?: (unit: AcademicUnit) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedTool: _selectedTool,
  setSelectedTool,
  selectedUnitId,
  onSelectUnit
}) => {
  const { user } = useAuth();
  const [units, setUnits] = useState(() => getPortalUnits());
  const isUnitManager = user?.role === 'cpd_manager' || user?.role === 'admin';
  const managedUnit = units.find((u) => u.id === user?.managedUnitId);

  useEffect(() => {
    const sync = () => setUnits(getPortalUnits());
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, []);

  return (
    <aside className="w-64 bg-white border border-slate-200/80 rounded-2xl shadow-2xs hidden md:flex md:flex-col justify-between self-start select-none shrink-0">
      <div className="p-3.5 space-y-4">

        {/* Birim Sorumlusu Admin Bölümü (Sol Menünün En Üstünde) */}
        {isUnitManager && (
          <div className="pb-3 border-b border-slate-100">
            <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wider mb-2 px-3 flex items-center justify-between">
              <span>Birim Yönetimi</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-extrabold">
                {managedUnit?.code || 'Admin'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('unit-admin')}
              className={`w-full min-h-[42px] flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
                activeTab === 'unit-admin'
                  ? 'bg-[#0f2942] text-white shadow-sm'
                  : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              <ShieldCheck className={`w-4 h-4 shrink-0 ${activeTab === 'unit-admin' ? 'text-amber-400' : 'text-amber-700'}`} />
              <span className="truncate">Belge &amp; Bilgilendirme Ekle</span>
            </button>
          </div>
        )}
        
        {/* Main Navigation */}
        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
            Ana Menü
          </div>
          <div className="space-y-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'home'
                  ? 'bg-blue-50 text-blue-800 font-bold border border-blue-200/60'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Home className={`w-4 h-4 ${activeTab === 'home' ? 'text-blue-700' : 'text-slate-400'}`} />
              <span>Genel Bakış & Pano</span>
            </button>
          </div>
        </div>

        {/* 5 Academic Units */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
            <span>Akademik Birimler (5)</span>
            <Layers className="w-3 h-3 text-slate-400" />
          </div>
          <div className="space-y-1">
            {units.map((unit) => {
              const isCpd = unit.id === 'cpd';
              const isActive = unit.status === 'active';
              const isSelected =
                (activeTab === 'cpd' && isCpd) ||
                (activeTab === 'unit-preview' && selectedUnitId === unit.id);

              return (
                <button
                  key={unit.id}
                  onClick={() => {
                    if (isCpd) {
                      setActiveTab('cpd');
                    } else if (onSelectUnit) {
                      onSelectUnit(unit);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition text-left cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-blue-800 font-semibold border-l-4 border-blue-700'
                      : isActive
                      ? 'text-slate-700 hover:bg-slate-100'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-2 truncate pr-2">
                    <span className="font-bold text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 flex-shrink-0">
                      {unit.code}
                    </span>
                    <span className="font-medium truncate">{unit.name.split(' (')[0]}</span>
                  </div>
                  {isActive ? (
                    <span className="text-[10px] text-blue-600 font-bold bg-blue-100 px-1.5 py-0.5 rounded">
                      Canlı
                    </span>
                  ) : (
                    <span className="text-[9px] text-slate-400 bg-slate-100 px-1 py-0.5 rounded">
                      Planlanan
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Faydalı Araçlar (Tools Section) */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
            <span>Faydalı Araçlar</span>
            <Wrench className="w-3 h-3 text-slate-400" />
          </div>
          <div className="space-y-1">
            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('links'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'links'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>Faydalı Linkler</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('schedule'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'schedule'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-teal-600" />
              <span>Ders Programı</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('advisors'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'advisors'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-purple-600" />
              <span>Kadro & Danışmanlar</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('calendar'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'calendar'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span>Akademik Takvim</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('forms'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'forms'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-amber-600" />
              <span>Form & Şablonlar</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('grade'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'grade'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-600" />
              <span>Not Hesaplama</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('speaking_audio'); }}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'speaking_audio'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Mic className="w-3.5 h-3.5 text-rose-600" />
              <span>Sınav Ses Dosyası Yükleme</span>
            </button>

            <button
              onClick={() => { setActiveTab('tools'); setSelectedTool('assignment'); }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition ${
                activeTab === 'tools' && _selectedTool === 'assignment'
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center space-x-2.5 truncate">
                <ExternalLink className="w-3.5 h-3.5 text-rose-600" />
                <span className="truncate">Ödev Takip Portalı</span>
              </div>
              <Sparkles className="w-3 h-3 text-amber-500 flex-shrink-0" />
            </button>
          </div>
        </div>

      </div>

      {/* Footer Info Box */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/70">
        <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs shadow-xs space-y-2">
          <div className="flex items-center space-x-2 text-slate-800 font-semibold">
            <HardDrive className="w-3.5 h-3.5 text-blue-700" />
            <span>Kurumsal Google Drive</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-snug">
            Belgeler ortak Drive dizininde arşivlenir. Tüm YDYO personeli anlık erişebilir.
          </p>
        </div>
      </div>

    </aside>
  );
};
