import { ACADEMIC_UNITS, ACADEMIC_CALENDAR_EVENTS } from '../data/mockData';
import { USEFUL_LINKS, ACADEMIC_UNITS_DATA } from '../data/schoolData';
import { syncConfigDocToFirestore } from './firestoreSync';
import type {
  AcademicUnit,
  CalendarEvent,
  PortalAnnouncement,
  PortalSettings,
  UnitDocument,
  UsefulLinkItem,
  User,
} from '../types';

export const PORTAL_CONFIG_EVENT = 'adu-portal-config-updated';

const ANNOUNCEMENTS_KEY = 'adu_portal_announcements_v1';
const SETTINGS_KEY = 'adu_portal_settings_v1';
const UNITS_KEY = 'adu_portal_units_v1';
const LINKS_KEY = 'adu_portal_links_v1';
const CALENDAR_KEY = 'adu_portal_calendar_v1';
const UNIT_DOCS_KEY = 'adu_portal_unit_docs_v1';

const DEFAULT_SETTINGS: PortalSettings = {
  maintenanceEnabled: false,
  maintenanceMessage:
    'Portalda planlı güncelleme çalışması yapılmaktadır. Bazı içerikler geçici olarak güncellenebilir.',
};

function emitConfigUpdate(): void {
  window.dispatchEvent(new CustomEvent(PORTAL_CONFIG_EVENT));
}

export function getPortalAnnouncements(): PortalAnnouncement[] {
  try {
    const raw = localStorage.getItem(ANNOUNCEMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePortalAnnouncements(list: PortalAnnouncement[]): void {
  localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(list));
  syncConfigDocToFirestore('announcements', list);
  emitConfigUpdate();
}

export function getPortalSettings(): PortalSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function savePortalSettings(settings: PortalSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  syncConfigDocToFirestore('settings', settings);
  emitConfigUpdate();
}

export function getPortalUnits(): AcademicUnit[] {
  try {
    const raw = localStorage.getItem(UNITS_KEY);
    if (!raw) return ACADEMIC_UNITS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : ACADEMIC_UNITS;
  } catch {
    return ACADEMIC_UNITS;
  }
}

export function savePortalUnits(units: AcademicUnit[]): void {
  localStorage.setItem(UNITS_KEY, JSON.stringify(units));
  syncConfigDocToFirestore('units', units);
  emitConfigUpdate();
}

export function getPortalUsefulLinks(): UsefulLinkItem[] {
  try {
    const raw = localStorage.getItem(LINKS_KEY);
    if (!raw) return USEFUL_LINKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : USEFUL_LINKS;
  } catch {
    return USEFUL_LINKS;
  }
}

export function savePortalUsefulLinks(links: UsefulLinkItem[]): void {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
  syncConfigDocToFirestore('useful_links', links);
  emitConfigUpdate();
}

export function getPortalCalendarEvents(): CalendarEvent[] {
  try {
    const raw = localStorage.getItem(CALENDAR_KEY);
    if (!raw) return ACADEMIC_CALENDAR_EVENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ACADEMIC_CALENDAR_EVENTS;
  } catch {
    return ACADEMIC_CALENDAR_EVENTS;
  }
}

export function savePortalCalendarEvents(events: CalendarEvent[]): void {
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(events));
  syncConfigDocToFirestore('calendar_events', events);
  emitConfigUpdate();
}

export function getPortalUnitDocuments(unitId?: string): UnitDocument[] {
  try {
    const raw = localStorage.getItem(UNIT_DOCS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const list: UnitDocument[] = Array.isArray(parsed) ? parsed : [];
    if (!unitId) return list;
    return list.filter((d) => d.unitId === unitId || d.unitCode === unitId);
  } catch {
    return [];
  }
}

export function savePortalUnitDocuments(docs: UnitDocument[]): void {
  localStorage.setItem(UNIT_DOCS_KEY, JSON.stringify(docs));
  syncConfigDocToFirestore('unit_documents', docs);
  emitConfigUpdate();
}

export function getAnnouncementAudienceLabel(ann: PortalAnnouncement): string {
  switch (ann.audience) {
    case 'unit_members':
      return ann.unitCode ? `Sadece ${ann.unitCode} Üyeleri` : 'Sadece Birim Üyeleri';
    case 'managers':
      return 'Birim Sorumluları & Yönetim';
    case 'custom':
      return 'Belirli Kişiler';
    default:
      return 'Herkes';
  }
}

export function canUserViewAnnouncement(ann: PortalAnnouncement, user: User | null): boolean {
  if (!ann.audience || ann.audience === 'all') return true;
  if (!user) return false;
  if (user.role === 'admin') return true;

  const userEmail = user.email.trim().toLowerCase();
  if (ann.authorEmail && ann.authorEmail.trim().toLowerCase() === userEmail) return true;
  if (ann.unitId && user.managedUnitId === ann.unitId) return true;

  if (ann.audience === 'managers') {
    return user.role === 'cpd_manager';
  }

  if (ann.audience === 'unit_members') {
    const unitData = ACADEMIC_UNITS_DATA.find((u) => u.code === ann.unitCode);
    if (!unitData) return false;
    const userNameNorm = user.name.trim().toLocaleLowerCase('tr-TR');
    const inHead = (unitData.head || '').toLocaleLowerCase('tr-TR').includes(userNameNorm);
    const inMembers = (unitData.members || []).some((m) =>
      m.toLocaleLowerCase('tr-TR').includes(userNameNorm)
    );
    return inHead || inMembers;
  }

  if (ann.audience === 'custom') {
    const allowed = (ann.targetEmails || []).map((e) => e.trim().toLowerCase());
    return allowed.includes(userEmail);
  }

  return true;
}

export function exportFullPortalBackup(): string {
  const backup = {
    exportedAt: new Date().toISOString(),
    version: 1,
    data: {
      usersRegistry: JSON.parse(localStorage.getItem('adu_portal_users_registry_v1') || '[]'),
      auditLogs: JSON.parse(localStorage.getItem('adu_portal_audit_logs_v1') || '[]'),
      announcements: getPortalAnnouncements(),
      settings: getPortalSettings(),
      units: getPortalUnits(),
      usefulLinks: getPortalUsefulLinks(),
      calendarEvents: getPortalCalendarEvents(),
      activities: JSON.parse(localStorage.getItem('adu_portal_activities_v3') || 'null'),
    },
  };
  return JSON.stringify(backup, null, 2);
}

export function restoreFullPortalBackup(jsonText: string): { success: boolean; message: string } {
  try {
    const parsed = JSON.parse(jsonText);
    const data = parsed?.data;
    if (!data || typeof data !== 'object') {
      return { success: false, message: 'Geçersiz yedek dosyası formatı.' };
    }

    if (Array.isArray(data.usersRegistry)) {
      localStorage.setItem('adu_portal_users_registry_v1', JSON.stringify(data.usersRegistry));
    }
    if (Array.isArray(data.auditLogs)) {
      localStorage.setItem('adu_portal_audit_logs_v1', JSON.stringify(data.auditLogs));
    }
    if (Array.isArray(data.announcements)) {
      localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(data.announcements));
    }
    if (data.settings && typeof data.settings === 'object') {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(data.settings));
    }
    if (Array.isArray(data.units)) {
      localStorage.setItem(UNITS_KEY, JSON.stringify(data.units));
    }
    if (Array.isArray(data.usefulLinks)) {
      localStorage.setItem(LINKS_KEY, JSON.stringify(data.usefulLinks));
    }
    if (Array.isArray(data.calendarEvents)) {
      localStorage.setItem(CALENDAR_KEY, JSON.stringify(data.calendarEvents));
    }
    if (Array.isArray(data.activities)) {
      localStorage.setItem('adu_portal_activities_v3', JSON.stringify(data.activities));
    }

    emitConfigUpdate();
    return { success: true, message: 'Yedek başarıyla geri yüklendi.' };
  } catch {
    return { success: false, message: 'JSON dosyası okunamadı veya bozuk.' };
  }
}
