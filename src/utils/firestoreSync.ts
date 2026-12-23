import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { AuditLogEntry, RegisteredUserRecord, SpeakingAudioRecord } from '../types';

export const AUDIT_LOG_EVENT = 'adu-portal-audit-updated';
export const SPEAKING_AUDIO_EVENT = 'adu-portal-speaking-audio-updated';

const USERS_REGISTRY_KEY = 'adu_portal_users_registry_v1';
const AUDIT_LOGS_KEY = 'adu_portal_audit_logs_v1';
const ANNOUNCEMENTS_KEY = 'adu_portal_announcements_v1';
const SETTINGS_KEY = 'adu_portal_settings_v1';
const UNITS_KEY = 'adu_portal_units_v1';
const LINKS_KEY = 'adu_portal_links_v1';
const CALENDAR_KEY = 'adu_portal_calendar_v1';
const UNIT_DOCS_KEY = 'adu_portal_unit_docs_v1';
const SPEAKING_AUDIO_KEY = 'adu_portal_speaking_audio_v1';
const AUDIO_SCRIPT_URL_KEY = 'adu_portal_audio_script_url_v1';
const PORTAL_CONFIG_EVENT = 'adu-portal-config-updated';

export type ConfigDocId =
  | 'announcements'
  | 'settings'
  | 'units'
  | 'useful_links'
  | 'calendar_events'
  | 'unit_documents'
  | 'audio_upload_settings';

const CONFIG_STORAGE_MAP: Record<Exclude<ConfigDocId, 'settings' | 'audio_upload_settings'>, string> = {
  announcements: ANNOUNCEMENTS_KEY,
  units: UNITS_KEY,
  useful_links: LINKS_KEY,
  calendar_events: CALENDAR_KEY,
  unit_documents: UNIT_DOCS_KEY,
};

function cleanPayload<T extends object>(obj: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (val !== undefined) {
      out[key] = val;
    }
  }
  return out;
}

export function syncUserToFirestore(record: RegisteredUserRecord): void {
  const cleanEmail = record.email.trim().toLowerCase();
  if (!cleanEmail.endsWith('@adu.edu.tr')) return;

  const payload = cleanPayload({
    ...record,
    email: cleanEmail,
    name: record.name || cleanEmail.split('@')[0],
    title: record.title || 'Öğr. Gör.',
    department: record.department || 'Yabancı Diller Yüksekokulu',
    loginCount: Math.max(0, Math.floor(record.loginCount || 0)),
  });

  setDoc(doc(db, 'portal_users', cleanEmail), payload, { merge: true }).catch(() => {
    // Çevrimdışı veya API henüz etkinleştirilmemişse yerel önbellekle devam et
  });
}

export function syncAuditLogToFirestore(entry: AuditLogEntry): void {
  if (!entry.userEmail?.trim().toLowerCase().endsWith('@adu.edu.tr')) return;

  const payload = cleanPayload({
    ...entry,
    userEmail: entry.userEmail.trim().toLowerCase(),
    userName: (entry.userName || entry.userEmail).slice(0, 120),
    description: (entry.description || '').slice(0, 500),
  });

  setDoc(doc(db, 'audit_logs', entry.id), payload).catch(() => {
    // Sessiz yerel yedekleme
  });
}

export function syncConfigDocToFirestore(docId: ConfigDocId, data: unknown): void {
  const updatedAt = new Date().toISOString();
  const payload =
    docId === 'settings' || docId === 'audio_upload_settings'
      ? { value: data, updatedAt }
      : { items: Array.isArray(data) ? data.slice(0, 500) : [], updatedAt };

  setDoc(doc(db, 'portal_config', docId), payload).catch(() => {
    // Sessiz yerel yedekleme
  });
}

export function getAudioUploadScriptUrl(): string {
  return localStorage.getItem(AUDIO_SCRIPT_URL_KEY) || '';
}

export function saveAudioUploadScriptUrl(scriptUrl: string): void {
  const clean = scriptUrl.trim();
  localStorage.setItem(AUDIO_SCRIPT_URL_KEY, clean);
  syncConfigDocToFirestore('audio_upload_settings', { scriptUrl: clean });
  window.dispatchEvent(new CustomEvent(SPEAKING_AUDIO_EVENT));
}

export function getSpeakingAudioRecords(): SpeakingAudioRecord[] {
  try {
    const raw = localStorage.getItem(SPEAKING_AUDIO_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addSpeakingAudioRecord(record: SpeakingAudioRecord): void {
  const list = getSpeakingAudioRecords();
  const next = [record, ...list.filter((r) => r.id !== record.id)];
  localStorage.setItem(SPEAKING_AUDIO_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(SPEAKING_AUDIO_EVENT));

  const payload = cleanPayload(record);
  setDoc(doc(db, 'speaking_audio_records', record.id), payload).catch(() => {
    // Sessiz yerel yedekleme
  });
}

export function deleteSpeakingAudioRecord(recordId: string): void {
  const list = getSpeakingAudioRecords().filter((r) => r.id !== recordId);
  localStorage.setItem(SPEAKING_AUDIO_KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent(SPEAKING_AUDIO_EVENT));

  deleteDoc(doc(db, 'speaking_audio_records', recordId)).catch(() => {
    // Sessiz yerel yedekleme
  });
}

export function startFirestoreSync(): () => void {
  const unsubUsers = onSnapshot(
    collection(db, 'portal_users'),
    (snap) => {
      if (snap.empty) return;
      const remoteUsers = snap.docs
        .map((d) => d.data() as RegisteredUserRecord)
        .sort((a, b) => (b.lastLoginAt || '').localeCompare(a.lastLoginAt || ''));

      localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(remoteUsers));
      window.dispatchEvent(new CustomEvent(AUDIT_LOG_EVENT));
    },
    () => {
      // İzin veya ağ hatasında yerel veriyi koru
    }
  );

  const unsubLogs = onSnapshot(
    query(collection(db, 'audit_logs'), orderBy('timestamp', 'desc'), limit(500)),
    (snap) => {
      if (snap.empty) return;
      const remoteLogs = snap.docs.map((d) => d.data() as AuditLogEntry);
      localStorage.setItem(AUDIT_LOGS_KEY, JSON.stringify(remoteLogs));
      window.dispatchEvent(new CustomEvent(AUDIT_LOG_EVENT));
    },
    () => {
      // Yerel veriyi koru
    }
  );

  const unsubConfig = onSnapshot(
    collection(db, 'portal_config'),
    (snap) => {
      let changed = false;
      snap.docs.forEach((docSnap) => {
        const docId = docSnap.id as ConfigDocId;
        const data = docSnap.data();
        if (docId === 'settings' && data?.value) {
          localStorage.setItem(SETTINGS_KEY, JSON.stringify(data.value));
          changed = true;
        } else if (docId === 'audio_upload_settings' && data?.value?.scriptUrl !== undefined) {
          localStorage.setItem(AUDIO_SCRIPT_URL_KEY, String(data.value.scriptUrl || ''));
          window.dispatchEvent(new CustomEvent(SPEAKING_AUDIO_EVENT));
          changed = true;
        } else if (docId in CONFIG_STORAGE_MAP && Array.isArray(data?.items)) {
          const storageKey =
            CONFIG_STORAGE_MAP[docId as Exclude<ConfigDocId, 'settings' | 'audio_upload_settings'>];
          localStorage.setItem(storageKey, JSON.stringify(data.items));
          changed = true;
        }
      });
      if (changed) {
        window.dispatchEvent(new CustomEvent(PORTAL_CONFIG_EVENT));
      }
    },
    () => {
      // Yerel veriyi koru
    }
  );

  const unsubSpeakingAudio = onSnapshot(
    query(collection(db, 'speaking_audio_records'), orderBy('uploadedAt', 'desc'), limit(500)),
    (snap) => {
      const records = snap.docs.map((d) => d.data() as SpeakingAudioRecord);
      localStorage.setItem(SPEAKING_AUDIO_KEY, JSON.stringify(records));
      window.dispatchEvent(new CustomEvent(SPEAKING_AUDIO_EVENT));
    },
    () => {
      // Yerel veriyi koru
    }
  );

  return () => {
    unsubUsers();
    unsubLogs();
    unsubConfig();
    unsubSpeakingAudio();
  };
}
