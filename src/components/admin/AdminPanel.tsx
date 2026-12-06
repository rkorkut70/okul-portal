import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldAlert,
  Users,
  LogIn,
  Activity,
  Search,
  Download,
  Trash2,
  RefreshCw,
  ShieldCheck,
  Clock,
  UserCheck,
  FilePlus2,
  LogOut,
  Compass,
  KeyRound,
  Megaphone,
  Layers,
  Database,
  RotateCcw,
  Ban,
  CheckCircle2,
  Edit3,
  Globe,
  GraduationCap,
} from 'lucide-react';
import { useAuth, resetUserCredential } from '../../context/AuthContext';
import { AUDIT_LOG_EVENT } from '../../utils/firestoreSync';
import { PORTAL_CONFIG_EVENT } from '../../utils/portalConfig';
import {
  getRegisteredUsers,
  getAuditLogs,
  updateRegisteredUserRole,
  updateRegisteredUserStatus,
  updateRegisteredUserManagedUnit,
  clearAuditLogs,
  addAuditLog,
} from '../../utils/auditLog';
import { getPortalUnits } from '../../utils/portalConfig';
import { AdminAnnouncementsTab } from './AdminAnnouncementsTab';
import { AdminUnitsAndContentTab } from './AdminUnitsAndContentTab';
import { AdminBackupTab } from './AdminBackupTab';
import { AdminStudentListsTab } from './AdminStudentListsTab';
import type {
  ActivityItem,
  AuditActionType,
  AuditLogEntry,
  RegisteredUserRecord,
  UserRole,
} from '../../types';

const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Sistem Yöneticisi (Admin)',
  cpd_manager: 'Birim Sorumlusu',
  instructor: 'Öğretim Elemanı',
};

const ROLE_BADGE_CLASSES: Record<UserRole, string> = {
  admin: 'bg-amber-100 text-amber-900 border-amber-200',
  cpd_manager: 'bg-blue-100 text-blue-900 border-blue-200',
  instructor: 'bg-slate-100 text-slate-700 border-slate-200',
};

const ACTION_META: Record<
  AuditActionType,
  { label: string; badgeClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  login: {
    label: 'Giriş',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Icon: LogIn,
  },
  register: {
    label: 'İlk Kayıt',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    Icon: KeyRound,
  },
  logout: {
    label: 'Çıkış',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    Icon: LogOut,
  },
  role_change: {
    label: 'Yetki Değişikliği',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    Icon: ShieldCheck,
  },
  user_status_change: {
    label: 'Hesap Durumu',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    Icon: Ban,
  },
  password_reset: {
    label: 'Şifre Sıfırlama',
    badgeClass: 'bg-orange-100 text-orange-800 border-orange-200',
    Icon: RotateCcw,
  },
  cpd_activity_add: {
    label: 'CPD Faaliyeti',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Icon: FilePlus2,
  },
  cpd_activity_edit: {
    label: 'Faaliyet Düzenleme',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Icon: Edit3,
  },
  cpd_activity_delete: {
    label: 'Faaliyet Silme',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    Icon: Trash2,
  },
  announcement_change: {
    label: 'Duyuru / Şerit',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    Icon: Megaphone,
  },
  unit_change: {
    label: 'Birim Ayarı',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
    Icon: Layers,
  },
  content_change: {
    label: 'İçerik / Link',
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
    Icon: Globe,
  },
  system_backup: {
    label: 'Yedekleme',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Icon: Database,
  },
  navigation: {
    label: 'Modül Gezintisi',
    badgeClass: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    Icon: Compass,
  },
};

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

interface AdminPanelProps {
  onBackToPortal?: () => void;
  activities: ActivityItem[];
  onUpdateActivity: (activity: ActivityItem) => void;
  onDeleteActivity: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  onBackToPortal,
  activities,
  onUpdateActivity,
  onDeleteActivity,
}) => {
  const { user, switchRole } = useAuth();
  const [activeSubTab, setActiveSubTab] = useState<
    'users' | 'students' | 'announcements' | 'content' | 'logins' | 'activities' | 'backup'
  >('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [actionFilter, setActionFilter] = useState<'all' | AuditActionType>('all');
  const [refreshTick, setRefreshTick] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  useEffect(() => {
    const bump = () => setRefreshTick((t) => t + 1);
    window.addEventListener(AUDIT_LOG_EVENT, bump);
    window.addEventListener(PORTAL_CONFIG_EVENT, bump);
    return () => {
      window.removeEventListener(AUDIT_LOG_EVENT, bump);
      window.removeEventListener(PORTAL_CONFIG_EVENT, bump);
    };
  }, []);

  const users = useMemo<RegisteredUserRecord[]>(() => {
    void refreshTick;
    return getRegisteredUsers();
  }, [refreshTick]);

  const logs = useMemo<AuditLogEntry[]>(() => {
    void refreshTick;
    return getAuditLogs();
  }, [refreshTick]);

  const units = useMemo(() => {
    void refreshTick;
    return getPortalUnits();
  }, [refreshTick]);

  if (user?.role !== 'admin') {
    return (
      <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-xs text-center space-y-3">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Yetkisiz Erişim</h2>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Bu alan yalnızca Sistem Yöneticisi (Admin) yetkisine sahip kullanıcılar tarafından görüntülenebilir.
        </p>
        {onBackToPortal && (
          <button
            type="button"
            onClick={onBackToPortal}
            className="mt-2 inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            Portala Dön
          </button>
        )}
      </div>
    );
  }

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const totalLogins = users.reduce((acc, u) => acc + (u.loginCount || 0), 0);
  const todayPrefix = new Date().toISOString().slice(0, 10);
  const todayLogsCount = logs.filter((l) => l.timestamp.startsWith(todayPrefix)).length;

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q) ||
      u.title.toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  const loginLogs = logs.filter(
    (l) => l.action === 'login' || l.action === 'register' || l.action === 'logout'
  );

  const filteredLogs = (activeSubTab === 'logins' ? loginLogs : logs).filter((l) => {
    const matchesAction =
      activeSubTab === 'logins' || actionFilter === 'all' || l.action === actionFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      l.userName.toLowerCase().includes(q) ||
      l.userEmail.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q);
    return matchesAction && matchesSearch;
  });

  const handleRoleUpdate = (targetEmail: string, targetName: string, newRole: UserRole) => {
    updateRegisteredUserRole(targetEmail, newRole);
    addAuditLog({
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      action: 'role_change',
      description: `${targetName} (${targetEmail}) rolü "${ROLE_LABELS[newRole]}" olarak güncellendi`,
    });
    if (user.email.toLowerCase() === targetEmail.toLowerCase()) {
      switchRole(newRole);
    }
    setRefreshTick((t) => t + 1);
    showToast(`${targetName} rolü güncellendi.`);
  };

  const handleUnitAssign = (targetEmail: string, targetName: string, unitId: string) => {
    updateRegisteredUserManagedUnit(targetEmail, unitId || undefined);
    addAuditLog({
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      action: 'unit_change',
      description: `${targetName} sorumlu birimi güncellendi: ${unitId || 'Atanmadı'}`,
    });
    setRefreshTick((t) => t + 1);
    showToast(`${targetName} birim ataması kaydedildi.`);
  };

  const handleToggleStatus = (u: RegisteredUserRecord) => {
    if (u.email.toLowerCase() === user.email.toLowerCase()) {
      showToast('Kendi admin hesabınızı askıya alamazsınız.');
      return;
    }
    const nextStatus: 'active' | 'suspended' = u.status === 'suspended' ? 'active' : 'suspended';
    updateRegisteredUserStatus(u.email, nextStatus);
    addAuditLog({
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      action: 'user_status_change',
      description: `${u.name} (${u.email}) hesap durumu "${nextStatus === 'active' ? 'Aktif' : 'Askıda'}" yapıldı`,
    });
    setRefreshTick((t) => t + 1);
    showToast(`${u.name} hesabı ${nextStatus === 'active' ? 'aktifleştirildi' : 'askıya alındı'}.`);
  };

  const handleResetPassword = (u: RegisteredUserRecord) => {
    if (!window.confirm(`${u.name} (${u.email}) kullanıcısının şifresi sıfırlansın mı? Kullanıcı bir sonraki girişte "İlk Kez Giriş / Şifre Belirle" adımından yeni şifre oluşturabilir.`)) {
      return;
    }
    resetUserCredential(u.email);
    addAuditLog({
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      action: 'password_reset',
      description: `${u.name} (${u.email}) kullanıcısının şifresi sıfırlandı`,
    });
    setRefreshTick((t) => t + 1);
    showToast(`${u.name} şifresi sıfırlandı.`);
  };

  const handleExportCsv = () => {
    const headers = ['Tarih', 'Kullanıcı', 'E-posta', 'Rol', 'İşlem', 'Açıklama'];
    const rows = filteredLogs.map((l) => [
      formatDateTime(l.timestamp),
      l.userName,
      l.userEmail,
      ROLE_LABELS[l.userRole] || l.userRole,
      ACTION_META[l.action]?.label || l.action,
      l.description,
    ]);
    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `adu-portal-kayitlar-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearLogs = () => {
    if (window.confirm('Tüm giriş ve aktivite kayıtlarını temizlemek istediğinize emin misiniz?')) {
      clearAuditLogs();
      setRefreshTick((t) => t + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Üst Başlık Kartı */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0f2942] text-amber-400 flex items-center justify-center shadow-lg shrink-0">
              <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                Yönetim & Denetim Merkezi
              </span>
              <h1 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                Admin Paneli
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Kullanıcı yetkileri, duyurular, akademik birimler, içerikler, giriş/aktivite kayıtları ve sistem yedekleri.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {onBackToPortal && (
              <button
                type="button"
                onClick={onBackToPortal}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#0f2942] hover:bg-[#173b5e] text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
              >
                <span>Portala Dön</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setRefreshTick((t) => t + 1)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Yenile</span>
            </button>
          </div>
        </div>

        {/* Özet KPI Kartları */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Kayıtlı Kullanıcı</span>
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">{users.length}</div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Toplam Giriş</span>
              <LogIn className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">{totalLogins}</div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Kayıtlı Aktivite</span>
              <Activity className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">{logs.length}</div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Bugünkü İşlem</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-1">{todayLogsCount}</div>
          </div>
        </div>

        {/* Alt Sekmeler */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 border-t border-slate-100 mt-5 pt-4">
          {[
            { id: 'users', label: `Kullanıcılar (${users.length})`, Icon: Users },
            { id: 'students', label: 'Öğrenci Listeleri', Icon: GraduationCap },
            { id: 'announcements', label: 'Duyurular & Bakım', Icon: Megaphone },
            { id: 'content', label: 'Birimler & İçerik', Icon: Layers },
            { id: 'logins', label: `Girişler (${loginLogs.length})`, Icon: LogIn },
            { id: 'activities', label: `Aktiviteler (${logs.length})`, Icon: Activity },
            { id: 'backup', label: 'Yedekleme', Icon: Database },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveSubTab(id as typeof activeSubTab)}
              className={`inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer ${
                activeSubTab === id
                  ? 'bg-[#0f2942] text-white shadow-xs'
                  : 'text-slate-600 bg-slate-50 sm:bg-transparent hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Arama ve Filtre Çubuğu (Kullanıcı / Log sekmelerinde) */}
      {(activeSubTab === 'users' || activeSubTab === 'logins' || activeSubTab === 'activities') && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeSubTab === 'users'
                  ? 'Ad, e-posta, unvan veya birim ara...'
                  : 'Kullanıcı adı, e-posta veya işlem açıklaması ara...'
              }
              className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2942]/20"
            />
          </div>

          {activeSubTab === 'users' ? (
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}
              aria-label="Rol filtresi"
              className="min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
            >
              <option value="all">Tüm Roller</option>
              <option value="admin">Sistem Yöneticisi (Admin)</option>
              <option value="cpd_manager">Birim Sorumlusu</option>
              <option value="instructor">Öğretim Elemanı</option>
            </select>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {activeSubTab === 'activities' && (
                <select
                  value={actionFilter}
                  onChange={(e) => setActionFilter(e.target.value as 'all' | AuditActionType)}
                  aria-label="İşlem türü filtresi"
                  className="min-h-[44px] px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
                >
                  <option value="all">Tüm İşlemler</option>
                  <option value="login">Giriş</option>
                  <option value="register">İlk Kayıt</option>
                  <option value="logout">Çıkış</option>
                  <option value="cpd_activity_add">CPD Faaliyeti</option>
                  <option value="announcement_change">Duyuru / Şerit</option>
                  <option value="unit_change">Birim Ayarı</option>
                  <option value="content_change">İçerik / Link</option>
                  <option value="role_change">Yetki Değişikliği</option>
                  <option value="password_reset">Şifre Sıfırlama</option>
                  <option value="user_status_change">Hesap Durumu</option>
                  <option value="navigation">Modül Gezintisi</option>
                </select>
              )}

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>CSV İndir</span>
              </button>

              <button
                type="button"
                onClick={handleClearLogs}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition active:scale-95 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Temizle</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 1. KULLANICI BİLGİLERİ TABLOSU */}
      {activeSubTab === 'users' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          {filteredUsers.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Eşleşen kullanıcı kaydı bulunamadı.
            </div>
          ) : (
            <>
              {/* Mobil Kart Görünümü */}
              <div className="md:hidden divide-y divide-slate-100">
                {filteredUsers.map((u) => {
                  const isSuspended = u.status === 'suspended';
                  return (
                    <div key={u.email} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-[#0f2942] text-white font-bold flex items-center justify-center shrink-0 text-xs">
                            {u.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {u.title} {u.name}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">{u.email}</div>
                            <div className="text-[10px] text-slate-400 truncate">{u.department}</div>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                            isSuspended
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          {isSuspended ? 'Askıda' : 'Aktif'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleRoleUpdate(u.email, u.name, e.target.value as UserRole)
                          }
                          aria-label={`${u.name} rol seçimi`}
                          className={`w-full min-h-[42px] px-3 py-1.5 rounded-xl border text-xs font-semibold ${ROLE_BADGE_CLASSES[u.role]}`}
                        >
                          <option value="instructor">Öğretim Elemanı</option>
                          <option value="cpd_manager">Birim Sorumlusu</option>
                          <option value="admin">Sistem Yöneticisi (Admin)</option>
                        </select>

                        {u.role === 'cpd_manager' && (
                          <select
                            value={u.managedUnitId || 'cpd'}
                            onChange={(e) => handleUnitAssign(u.email, u.name, e.target.value)}
                            aria-label={`${u.name} sorumlu birim`}
                            className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700"
                          >
                            {units.map((unit) => (
                              <option key={unit.id} value={unit.id}>
                                Birim: {unit.code} ({unit.shortName})
                              </option>
                            ))}
                          </select>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-700">{u.loginCount} giriş</span>
                        <span>Son: {formatDateTime(u.lastLoginAt)}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleResetPassword(u)}
                          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold active:scale-95 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Şifre Sıfırla</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(u)}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-xl border text-xs font-semibold active:scale-95 cursor-pointer ${
                            isSuspended
                              ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
                              : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                          }`}
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>{isSuspended ? 'Aktifleştir' : 'Askıya Al'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Masaüstü Tablo Görünümü */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Kullanıcı</th>
                    <th className="py-3.5 px-4">Yetki & Sorumlu Birim</th>
                    <th className="py-3.5 px-4">Durum & Giriş</th>
                    <th className="py-3.5 px-4">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredUsers.map((u) => {
                    const isSuspended = u.status === 'suspended';
                    return (
                      <tr key={u.email} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#0f2942] text-white font-bold flex items-center justify-center shrink-0">
                              {u.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900">
                                {u.title} {u.name}
                              </div>
                              <div className="text-[11px] text-slate-500">{u.email}</div>
                              <div className="text-[10px] text-slate-400">{u.department}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 space-y-1.5">
                          <select
                            value={u.role}
                            onChange={(e) =>
                              handleRoleUpdate(u.email, u.name, e.target.value as UserRole)
                            }
                            aria-label={`${u.name} rol seçimi`}
                            className={`min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer block ${ROLE_BADGE_CLASSES[u.role]}`}
                          >
                            <option value="instructor">Öğretim Elemanı</option>
                            <option value="cpd_manager">Birim Sorumlusu</option>
                            <option value="admin">Sistem Yöneticisi (Admin)</option>
                          </select>

                          {u.role === 'cpd_manager' && (
                            <select
                              value={u.managedUnitId || 'cpd'}
                              onChange={(e) => handleUnitAssign(u.email, u.name, e.target.value)}
                              aria-label={`${u.name} sorumlu birim`}
                              className="min-h-[32px] px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] text-slate-700 block"
                            >
                              {units.map((unit) => (
                                <option key={unit.id} value={unit.id}>
                                  Birim: {unit.code} ({unit.shortName})
                                </option>
                              ))}
                            </select>
                          )}
                        </td>
                        <td className="py-3.5 px-4 space-y-1">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              isSuspended
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {isSuspended ? 'Askıda' : 'Aktif'}
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-slate-600 font-semibold">
                            <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{u.loginCount} giriş</span>
                          </div>
                          <div className="text-[10px] text-slate-400 whitespace-nowrap">
                            {formatDateTime(u.lastLoginAt)}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleResetPassword(u)}
                              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-semibold cursor-pointer"
                              title="Şifreyi sıfırla (ilk girişe döndür)"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Şifre Sıfırla</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleStatus(u)}
                              className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                                isSuspended
                                  ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
                                  : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                              }`}
                            >
                              <Ban className="w-3.5 h-3.5" />
                              <span>{isSuspended ? 'Aktifleştir' : 'Askıya Al'}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* 2. ÖĞRENCİ LİSTELERİ (YALNIZCA ADMİN) */}
      {activeSubTab === 'students' && <AdminStudentListsTab />}

      {/* 3. DUYURULAR & BAKIM MODU */}
      {activeSubTab === 'announcements' && (
        <AdminAnnouncementsTab
          currentUser={user}
          onChanged={() => setRefreshTick((t) => t + 1)}
        />
      )}

      {/* 3. BİRİMLER & İÇERİK YÖNETİMİ */}
      {activeSubTab === 'content' && (
        <AdminUnitsAndContentTab
          currentUser={user}
          activities={activities}
          onUpdateActivity={onUpdateActivity}
          onDeleteActivity={onDeleteActivity}
          onChanged={() => setRefreshTick((t) => t + 1)}
        />
      )}

      {/* 4 & 5. GİRİŞ VE AKTİVİTE KAYITLARI */}
      {(activeSubTab === 'logins' || activeSubTab === 'activities') && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          {filteredLogs.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Henüz kayıtlı işlem bulunmuyor.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredLogs.map((log) => {
                const meta = ACTION_META[log.action] || ACTION_META.navigation;
                const Icon = meta.Icon;
                return (
                  <div
                    key={log.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${meta.badgeClass}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{log.userName}</span>
                          <span className="text-[11px] text-slate-500">{log.userEmail}</span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${ROLE_BADGE_CLASSES[log.userRole]}`}
                          >
                            {ROLE_LABELS[log.userRole]}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 mt-1">{log.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:flex-col sm:items-end shrink-0 pl-12 sm:pl-0">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      <span className="text-[11px] text-slate-400 whitespace-nowrap">
                        {formatDateTime(log.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 6. SİSTEM YEDEKLEME */}
      {activeSubTab === 'backup' && (
        <AdminBackupTab
          currentUser={user}
          onRestored={() => setRefreshTick((t) => t + 1)}
        />
      )}
    </div>
  );
};
