import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { GOOGLE_DRIVE_FOLDER_URL } from '../../data/mockData';
import ydyLogo from '../../assets/ydy-logo.jpg';
import { 
  LogOut, 
  User as UserIcon,
  ExternalLink,
  Menu,
  Sun,
  Moon,
  Wrench,
  ChevronDown,
  Globe,
  Clock,
  Users,
  Calendar,
  FileText,
  Calculator
} from 'lucide-react';

interface HeaderProps {
  onOpenAuth: () => void;
  onOpenMobileMenu?: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setSelectedTool?: (tool: string) => void;
}

const HEADER_TOOLS = [
  { id: 'links', label: 'Faydalı Linkler', Icon: Globe },
  { id: 'schedule', label: 'Ders Programı', Icon: Clock },
  { id: 'advisors', label: 'Kadro & Danışmanlar', Icon: Users },
  { id: 'calendar', label: 'Akademik Takvim', Icon: Calendar },
  { id: 'forms', label: 'Form & Şablonlar', Icon: FileText },
  { id: 'grade', label: 'Not Hesaplama', Icon: Calculator },
  { id: 'assignment', label: 'Ödev Takip Portalı', Icon: ExternalLink },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenAuth,
  onOpenMobileMenu,
  activeTab,
  setActiveTab,
  setSelectedTool,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const toolsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(e.target as Node)) {
        setIsToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0f2942] text-white shadow-md border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & University Title */}
          <div className="flex items-center space-x-2.5 sm:space-x-4 min-w-0">
            {onOpenMobileMenu && (
              <button
                type="button"
                onClick={onOpenMobileMenu}
                aria-label="Mobil menüyü aç"
                className="md:hidden min-w-[44px] min-h-[44px] -ml-1.5 rounded-xl flex items-center justify-center text-white hover:bg-white/10 active:scale-95 transition cursor-pointer shrink-0"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}
            <img
              src={ydyLogo}
              alt="ADÜ Yabancı Diller Yüksekokulu Logosu"
              className="w-9 h-9 sm:w-12 sm:h-12 rounded-full object-cover bg-white p-0.5 shadow-lg border border-white/30 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm sm:text-xl tracking-tight text-white truncate">ADÜ YDYO PORTAL</span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Pilot Sürüm v1.0
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium hidden sm:block">
                Aydın Adnan Menderes Üniversitesi • Yabancı Diller Yüksekokulu
              </p>
            </div>
          </div>

          {/* Right Action Area */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Tema Seçici (Aydınlık / Karanlık) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aydınlık temaya geç' : 'Karanlık temaya geç'}
              title={theme === 'dark' ? 'Aydınlık Temaya Geç' : 'Karanlık Temaya Geç'}
              className="min-w-[40px] min-h-[40px] px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 border border-white/15 flex items-center justify-center gap-1.5 text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span className="hidden lg:inline text-white">Aydınlık</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span className="hidden lg:inline text-white">Karanlık</span>
                </>
              )}
            </button>
            
            {/* En Üst Menü: Faydalı Araçlar Açılır Linki */}
            <div className="relative hidden md:block" ref={toolsMenuRef}>
              <button
                type="button"
                onClick={() => setIsToolsOpen((prev) => !prev)}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  activeTab === 'tools'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                    : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-600'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Faydalı Araçlar</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>

              {isToolsOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50">
                  {HEADER_TOOLS.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setActiveTab('tools');
                        setSelectedTool?.(id);
                        setIsToolsOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 text-left cursor-pointer"
                    >
                      <Icon className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Google Drive Link */}
            <a
              href={GOOGLE_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-600 transition"
              title="Kurumsal Ortak Google Drive Paylaşım Klasörünü Yeni Sekmede Aç"
            >
              <span>Ortak Drive</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>

            {/* User Auth Info */}
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-2 bg-white/10 hover:bg-white/15 px-2.5 sm:px-3 py-1.5 rounded-xl border border-white/20 transition">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xs text-white shadow-xs flex-shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="text-left hidden xs:block sm:block">
                  <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate max-w-[110px] sm:max-w-none">
                    {user.name}
                  </div>
                  <div className="text-[10px] text-slate-300 hidden sm:block">
                    {user.department || 'YDYO'}
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-300 hover:text-rose-300 hover:bg-white/10 transition cursor-pointer"
                  title="Çıkış Yap"
                >
                  <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 shadow-md transition active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Giriş</span>
                <span className="hidden sm:inline"> Yap (@adu.edu.tr)</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
