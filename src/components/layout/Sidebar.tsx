import React, { useState, useEffect } from 'react';
import { getPortalUnits, PORTAL_CONFIG_EVENT } from '../../utils/portalConfig';
import type { AcademicUnit } from '../../types';
import { 
  Home, 
  GraduationCap, 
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
  Construction,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedTool: _selectedTool,
  setSelectedTool
}) => {
  const [units, setUnits] = useState(() => getPortalUnits());
  const [constructionUnit, setConstructionUnit] = useState<AcademicUnit | null>(null);

  useEffect(() => {
    const sync = () => setUnits(getPortalUnits());
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, []);

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex md:flex-col justify-between h-[calc(100vh-5rem)] sticky top-20 select-none overflow-y-auto">
      <div className="p-4 space-y-6">
        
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

            <button
              onClick={() => setActiveTab('cpd')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'cpd'
                  ? 'bg-blue-900 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center space-x-3 truncate">
                <GraduationCap className={`w-4 h-4 ${activeTab === 'cpd' ? 'text-amber-300' : 'text-blue-600'}`} />
                <span className="truncate">CPD Birimi (Pilot)</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                activeTab === 'cpd' ? 'bg-amber-400 text-slate-900' : 'bg-emerald-100 text-emerald-800'
              }`}>
                Aktif
              </span>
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
              const isSelected = activeTab === 'cpd' && isCpd;

              return (
                <button
                  key={unit.id}
                  onClick={() => {
                    if (isCpd) {
                      setActiveTab('cpd');
                    } else {
                      setConstructionUnit(unit);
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

      {/* Yapım Aşamasında Bilgi Penceresi */}
      {constructionUnit && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setConstructionUnit(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0f2942] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center">
                  <Construction className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    {constructionUnit.code} • Planlanan Modül
                  </span>
                  <h3 className="text-sm font-bold leading-snug">
                    {constructionUnit.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConstructionUnit(null)}
                aria-label="Kapat"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                <strong>Yapım Aşamasında:</strong> Bu akademik birim modülü şu anda yapım ve içerik hazırlık aşamasındadır. Tamamlandığında CPD Birimi gibi aktif olarak kullanıma açılacaktır.
              </div>

              {constructionUnit.description && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  {constructionUnit.description}
                </p>
              )}

              {constructionUnit.managerName && (
                <div className="text-xs text-slate-500 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200/80">
                  <span className="font-semibold text-slate-700">Birim Sorumlusu:</span>{' '}
                  {constructionUnit.managerName}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setConstructionUnit(null);
                    setActiveTab('tools');
                    setSelectedTool('advisors');
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
                >
                  Kadro & Danışmanları Gör
                </button>
                <button
                  type="button"
                  onClick={() => setConstructionUnit(null)}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
                >
                  Anladım
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </aside>
  );
};
