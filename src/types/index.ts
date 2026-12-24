export type UserRole = 'instructor' | 'cpd_manager' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  title: string;
  department: string;
  role: UserRole;
  managedUnitId?: string;
  avatarUrl?: string;
  isFirstLogin?: boolean;
}

export interface AcademicUnit {
  id: string;
  name: string;
  shortName: string;
  code: string;
  description: string;
  icon: string;
  status: 'active' | 'planning';
  managerName?: string;
  managerEmail?: string;
  documentCount: number;
  activityCount: number;
}

export interface DriveDocument {
  id: string;
  title: string;
  folderId: string;
  folderName: string;
  unitId: string;
  fileType: 'pdf' | 'doc' | 'xls' | 'folder' | 'ppt' | 'zip';
  size: string;
  updatedAt: string;
  driveUrl: string;
  description?: string;
  tags: string[];
  isPinned?: boolean;
}

export interface ActivityItem {
  id: string;
  unitId: string;
  academicYear?: string;
  title: string;
  date: string;
  sortDate?: string;
  category: string;
  scope?: 'Kurum İçi' | 'Kurum Dışı' | string;
  summary: string;
  targetAudience: string;
  participantCount?: number;
  participants?: string;
  trainers?: string;
  status: 'completed' | 'upcoming';
  driveDocUrl?: string;
  driveDocTitle?: string;
  driveFolderPath?: string[];
  organizer: string;
  location?: string;
}

export interface TemplateDocument {
  id: string;
  title: string;
  category: 'Dilekçe & İzin' | 'Ders & Sınav' | 'Kurumsal Kimlik' | 'Komisyon & Tutanak' | 'Genel' | string;
  format: 'DOCX' | 'PDF' | 'XLSX' | 'PPTX' | 'DİĞER' | string;
  size: string;
  updatedAt: string;
  driveUrl: string;
  description: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  category: 'Ders Dönemi' | 'Sınavlar' | 'Kayıt & Harç' | 'Resmi Tatil' | 'Senato & Kurul' | string;
  term: string;
  isImportant?: boolean;
}

export type AuditActionType =
  | 'login'
  | 'register'
  | 'logout'
  | 'role_change'
  | 'user_status_change'
  | 'password_reset'
  | 'cpd_activity_add'
  | 'cpd_activity_edit'
  | 'cpd_activity_delete'
  | 'announcement_change'
  | 'unit_change'
  | 'content_change'
  | 'system_backup'
  | 'navigation';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userEmail: string;
  userName: string;
  userRole: UserRole;
  action: AuditActionType;
  description: string;
  details?: string;
}

export interface RegisteredUserRecord {
  email: string;
  name: string;
  title: string;
  department: string;
  role: UserRole;
  managedUnitId?: string;
  status?: 'active' | 'suspended';
  registeredAt: string;
  lastLoginAt: string;
  loginCount: number;
}

export type AnnouncementAudience = 'all' | 'unit_members' | 'managers' | 'custom';

export interface PortalAnnouncement {
  id: string;
  title: string;
  content: string;
  level: 'info' | 'warning' | 'urgent';
  placement?: 'general' | 'upcoming_events' | 'guncel_bilgilendirme';
  audience?: AnnouncementAudience;
  targetEmails?: string[];
  eventDate?: string;
  unitId?: string;
  unitCode?: string;
  unitName?: string;
  authorName?: string;
  authorEmail?: string;
  createdAt: string;
  isPinned: boolean;
  isActive: boolean;
}

export interface UnitDocument {
  id: string;
  unitId: string;
  unitCode: string;
  title: string;
  description?: string;
  category: string;
  fileName: string;
  fileSize: string;
  mimeType: string;
  dataUrl?: string;
  externalUrl?: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface PortalSettings {
  maintenanceEnabled: boolean;
  maintenanceMessage: string;
}

export interface UsefulLinkItem {
  id: number;
  title: string;
  category: string;
  url: string;
  description: string;
}

export type SpeakingExamType = 'ara-sinav' | 'final' | 'quiz' | 'sozlu-sinav' | 'ydys';

export interface SpeakingAudioRecord {
  id: string;
  examType: SpeakingExamType;
  examLabel: string;
  academicYear: string;
  examDate?: string;
  subFolder?: string;
  branch: string;
  title: string;
  studentInfo?: string;
  notes?: string;
  fileName: string;
  fileSize: number;
  driveFileId?: string;
  driveViewUrl: string;
  driveStreamUrl?: string;
  uploadedBy: string;
  uploadedByEmail: string;
  uploadedAt: string;
}
