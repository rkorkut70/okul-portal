import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { BottomNav } from './components/layout/BottomNav';
import { AuthModal } from './components/auth/AuthModal';
import { LoginPage } from './components/auth/LoginPage';
import { AdminPanel } from './components/admin/AdminPanel';
import { UnitUnderConstructionPage } from './components/units/UnitUnderConstructionPage';
import { UnitManagerPanel } from './components/units/UnitManagerPanel';
import { addAuditLog } from './utils/auditLog';
import { getPortalSettings, getPortalUnits, PORTAL_CONFIG_EVENT } from './utils/portalConfig';
import { startFirestoreSync } from './utils/firestoreSync';
import { HomeDashboard } from './components/dashboard/HomeDashboard';
import { CpdModule } from './components/cpd/CpdModule';
import { DriveDocumentBrowser } from './components/cpd/DriveDocumentBrowser';
import { ToolsHub } from './components/tools/ToolsHub';
import { CPD_ACTIVITIES, CPD_DRIVE_DOCUMENTS } from './data/mockData';
import type { AcademicUnit, ActivityItem, DriveDocument } from './types';

function isAdminUrl(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const routeParam = new URLSearchParams(window.location.search).get('route')?.toLowerCase();
  return path.endsWith('/admin') || hash === 'admin' || routeParam === '/admin' || routeParam === 'admin';
}

function getBasePath(): string {
  const path = window.location.pathname;
  if (path.replace(/\/+$/, '').toLowerCase().endsWith('/admin')) {
    const trimmed = path.replace(/\/+$/, '');
    const withoutAdmin = trimmed.slice(0, -'/admin'.length);
    return withoutAdmin ? `${withoutAdmin}/` : '/';
  }
  return path.endsWith('/') ? path : `${path}/`;
}

export const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<string>(() => (isAdminUrl() ? 'admin' : 'home'));
  const [selectedTool, setSelectedTool] = useState<string>('forms');
  const [selectedUnit, setSelectedUnit] = useState<AcademicUnit | null>(null);
  const [documentsInitialPath, setDocumentsInitialPath] = useState<string[]>([]);
  const [focusedActivityId, setFocusedActivityId] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [portalSettings, setPortalSettings] = useState(() => getPortalSettings());

  useEffect(() => {
    const syncSettings = () => setPortalSettings(getPortalSettings());
    window.addEventListener(PORTAL_CONFIG_EVENT, syncSettings);
    const stopFirestore = startFirestoreSync();
    return () => {
      window.removeEventListener(PORTAL_CONFIG_EVENT, syncSettings);
      stopFirestore();
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('route')?.toLowerCase() === '/admin') {
      const basePath = getBasePath();
      window.history.replaceState(null, '', `${basePath}admin`);
      setActiveTab('admin');
    }

    const syncFromUrl = () => {
      setActiveTab(isAdminUrl() ? 'admin' : 'home');
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Resmi + özel CPD faaliyetleri v3 anahtarında düzenlenebilir şekilde saklanır
  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const savedV3 = localStorage.getItem('adu_portal_activities_v3');
    if (savedV3) {
      try {
        const parsed = JSON.parse(savedV3);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch {
        // fallback below
      }
    }
    const savedV2 = localStorage.getItem('adu_portal_activities_v2');
    if (savedV2) {
      try {
        const parsed = JSON.parse(savedV2);
        if (Array.isArray(parsed)) {
          const excelIds = new Set(CPD_ACTIVITIES.map(a => a.id));
          const customSaved = parsed.filter((a: ActivityItem) => !excelIds.has(a.id));
          return [...customSaved, ...CPD_ACTIVITIES];
        }
      } catch {
        return CPD_ACTIVITIES;
      }
    }
    return CPD_ACTIVITIES;
  });

  // Persistent documents
  const [documents] = useState<DriveDocument[]>(CPD_DRIVE_DOCUMENTS);

  useEffect(() => {
    localStorage.setItem('adu_portal_activities_v3', JSON.stringify(activities));
  }, [activities]);

  const handleSetActiveTab = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'admin' && !isAdminUrl()) {
      window.history.pushState(null, '', `${getBasePath()}admin`);
    } else if (tab !== 'admin' && isAdminUrl()) {
      window.history.pushState(null, '', getBasePath());
    }
    if (user && tab !== activeTab) {
      const tabLabels: Record<string, string> = {
        home: 'Genel Bakış & Pano',
        cpd: 'CPD Birimi',
        documents: 'Ortak Belge Deposu',
        tools: 'Faydalı Araçlar',
        admin: 'Admin Paneli',
      };
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'navigation',
        description: `Modül görüntülendi: ${tabLabels[tab] || tab}`,
      });
    }
  };

  const handleAddActivity = (newActivity: ActivityItem) => {
    setActivities(prev => [newActivity, ...prev]);
    if (user) {
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'cpd_activity_add',
        description: `Yeni CPD faaliyeti eklendi: ${newActivity.title}`,
      });
    }
  };

  const handleUpdateActivity = (updated: ActivityItem) => {
    setActivities(prev => prev.map(a => (a.id === updated.id ? updated : a)));
    if (user) {
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'cpd_activity_edit',
        description: `CPD faaliyeti güncellendi: ${updated.title}`,
      });
    }
  };

  const handleDeleteActivity = (id: string) => {
    const target = activities.find(a => a.id === id);
    setActivities(prev => prev.filter(a => a.id !== id));
    if (user) {
      addAuditLog({
        userEmail: user.email,
        userName: user.name,
        userRole: user.role,
        action: 'cpd_activity_delete',
        description: `CPD faaliyeti silindi: ${target?.title || id}`,
      });
    }
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      {portalSettings.maintenanceEnabled && portalSettings.maintenanceMessage && (
        <div className="bg-amber-400 text-slate-950 text-xs font-bold px-4 py-2 text-center border-b border-amber-500">
          {portalSettings.maintenanceMessage}
        </div>
      )}
      
      {/* Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        setSelectedTool={setSelectedTool}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Mobile Slide-Over Menu */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        selectedTool={selectedTool}
        setSelectedTool={setSelectedTool}
        selectedUnitId={selectedUnit?.id || null}
        onSelectUnit={(unit) => {
          setSelectedUnit(unit);
          handleSetActiveTab('unit-preview');
        }}
      />

      {/* Main Layout Area */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex px-3 sm:px-6 lg:px-8 py-4 sm:py-6 gap-6">
        
        {/* Desktop Sidebar (Admin panelinde gizlenir) */}
        {activeTab !== 'admin' && (
          <Sidebar
            activeTab={activeTab}
            setActiveTab={handleSetActiveTab}
            selectedTool={selectedTool}
            setSelectedTool={setSelectedTool}
            selectedUnitId={selectedUnit?.id || null}
            onSelectUnit={(unit) => {
              setSelectedUnit(unit);
              handleSetActiveTab('unit-preview');
            }}
          />
        )}

        {/* Dynamic Main Body Content */}
        <main className="flex-1 min-w-0 pb-24 md:pb-8">
          {activeTab === 'home' && (
            <HomeDashboard
              setActiveTab={handleSetActiveTab}
              setSelectedTool={setSelectedTool}
              onOpenAuth={() => setIsAuthOpen(true)}
              activities={activities}
              onSelectActivity={(activityId) => {
                setFocusedActivityId(activityId);
                handleSetActiveTab('cpd');
              }}
              onOpenExamUnit={() => {
                const sbUnit = getPortalUnits().find((u) => u.code === 'SB' || u.id === 'testing');
                if (sbUnit) {
                  setSelectedUnit(sbUnit);
                  handleSetActiveTab('unit-preview');
                }
              }}
            />
          )}

          {activeTab === 'cpd' && (
            <CpdModule
              documents={documents}
              activities={activities}
              onAddActivity={handleAddActivity}
              defaultSubTab="activities"
              focusedActivityId={focusedActivityId}
            />
          )}

          {activeTab === 'documents' && (
            <DriveDocumentBrowser documents={documents} initialPath={documentsInitialPath} />
          )}

          {activeTab === 'tools' && (
            <ToolsHub
              selectedTool={selectedTool}
              setSelectedTool={setSelectedTool}
            />
          )}

          {activeTab === 'unit-preview' && selectedUnit && (
            <UnitUnderConstructionPage
              unit={selectedUnit}
              onBackHome={() => handleSetActiveTab('home')}
              onViewAdvisors={() => {
                handleSetActiveTab('tools');
                setSelectedTool('advisors');
              }}
              onOpenDriveFolder={(path) => {
                setDocumentsInitialPath(path);
                handleSetActiveTab('documents');
              }}
            />
          )}

          {activeTab === 'unit-admin' && (
            <UnitManagerPanel
              onBackHome={() => handleSetActiveTab('home')}
              onOpenUnit={(unitId) => {
                if (unitId === 'cpd') {
                  handleSetActiveTab('cpd');
                  return;
                }
                const targetUnit = getPortalUnits().find((u) => u.id === unitId);
                if (targetUnit) {
                  setSelectedUnit(targetUnit);
                  handleSetActiveTab('unit-preview');
                }
              }}
            />
          )}

          {activeTab === 'admin' && (
            <AdminPanel
              onBackToPortal={() => handleSetActiveTab('home')}
              activities={activities}
              onUpdateActivity={handleUpdateActivity}
              onDeleteActivity={handleDeleteActivity}
            />
          )}
        </main>

      </div>

      {/* Mobile Bottom Navigation (Admin panelinde gizlenir) */}
      {activeTab !== 'admin' && (
        <BottomNav
          activeTab={activeTab}
          setActiveTab={handleSetActiveTab}
          onOpenAuth={() => setIsAuthOpen(true)}
        />
      )}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
