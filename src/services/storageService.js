const SCHEMA_VERSION = 1;
const STORAGE_PREFIX = `wize_v${SCHEMA_VERSION}`;

const memoryLocal = new Map();
const memorySession = new Map();

function getStorageArea(type) {
  try {
    if (typeof window === 'undefined') return null;
    const area = type === 'session' ? window.sessionStorage : window.localStorage;
    const probeKey = `${STORAGE_PREFIX}_probe`;
    area.setItem(probeKey, '1');
    area.removeItem(probeKey);
    return area;
  } catch {
    return null;
  }
}

export function safeReadJSON(key, fallback, areaType = 'local') {
  const fullKey = `${STORAGE_PREFIX}_${key}`;
  try {
    const area = getStorageArea(areaType);
    const raw = area
      ? area.getItem(fullKey)
      : (areaType === 'session' ? memorySession : memoryLocal).get(fullKey);

    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

export function safeWriteJSON(key, value, areaType = 'local') {
  const fullKey = `${STORAGE_PREFIX}_${key}`;
  try {
    const serialized = JSON.stringify(value);
    const area = getStorageArea(areaType);
    if (area) {
      area.setItem(fullKey, serialized);
    } else {
      (areaType === 'session' ? memorySession : memoryLocal).set(fullKey, serialized);
    }
    return { ok: true };
  } catch (error) {
    const isQuota =
      error?.name === 'QuotaExceededError' || error?.code === 22 || error?.code === 1014;
    return {
      ok: false,
      error: isQuota
        ? 'Browser storage is full. Please clear older records in My Wize.'
        : 'Unable to save to browser storage.',
    };
  }
}

export function safeRemoveKey(key, areaType = 'local') {
  const fullKey = `${STORAGE_PREFIX}_${key}`;
  try {
    const area = getStorageArea(areaType);
    if (area) {
      area.removeItem(fullKey);
    } else {
      (areaType === 'session' ? memorySession : memoryLocal).delete(fullKey);
    }
  } catch {
    // Ignore storage removal failures cleanly
  }
}

export const DEFAULT_ACCESSIBILITY = {
  fontScale: 100,
  theme: 'light',
  language: 'en',
  readAloud: false,
  reducedMotion: 'system',
};

export function createDefaultUserRecord() {
  return {
    schemaVersion: SCHEMA_VERSION,
    learning: {
      completedLessonIds: [],
      completedModuleIds: [],
      completedSimulations: [],
      lastVisitedLesson: null,
      lastActivityAt: null,
      assessmentOutcomes: {},
    },
    scans: [],
    activity: [],
    accessibility: { ...DEFAULT_ACCESSIBILITY },
  };
}

export function getAccounts() {
  const data = safeReadJSON('accounts', []);
  return Array.isArray(data) ? data : [];
}

export function saveAccounts(accounts) {
  return safeWriteJSON('accounts', accounts);
}

export function getActiveSession() {
  const session = safeReadJSON('session', null);
  if (!session || typeof session.userId !== 'string') return null;
  return session;
}

export function saveActiveSession(session) {
  return safeWriteJSON('session', session);
}

export function clearActiveSession() {
  safeRemoveKey('session');
}

export function getUserRecord(userId) {
  if (!userId) return createDefaultUserRecord();
  const stored = safeReadJSON(`user_${userId}`, null);
  const defaults = createDefaultUserRecord();
  if (!stored || typeof stored !== 'object') return defaults;

  return {
    schemaVersion: SCHEMA_VERSION,
    learning: {
      ...defaults.learning,
      ...(stored.learning && typeof stored.learning === 'object' ? stored.learning : {}),
      completedLessonIds: Array.isArray(stored.learning?.completedLessonIds)
        ? stored.learning.completedLessonIds
        : [],
      completedModuleIds: Array.isArray(stored.learning?.completedModuleIds)
        ? stored.learning.completedModuleIds
        : [],
      completedSimulations: Array.isArray(stored.learning?.completedSimulations)
        ? stored.learning.completedSimulations
        : [],
      assessmentOutcomes:
        stored.learning?.assessmentOutcomes &&
        typeof stored.learning.assessmentOutcomes === 'object'
          ? stored.learning.assessmentOutcomes
          : {},
    },
    scans: Array.isArray(stored.scans) ? stored.scans : [],
    activity: Array.isArray(stored.activity) ? stored.activity : [],
    accessibility: {
      ...DEFAULT_ACCESSIBILITY,
      ...(stored.accessibility && typeof stored.accessibility === 'object'
        ? stored.accessibility
        : {}),
    },
  };
}

export function saveUserRecord(userId, record) {
  if (!userId) return { ok: false, error: 'Missing user ID.' };
  return safeWriteJSON(`user_${userId}`, {
    ...record,
    schemaVersion: SCHEMA_VERSION,
  });
}

export function getGuestScanState() {
  const state = safeReadJSON('guest_scans', { count: 0, results: [] });
  if (!state || typeof state !== 'object') return { count: 0, results: [] };
  const count = Number.isFinite(state.count) && state.count >= 0 ? Math.min(state.count, 2) : 0;
  const results = Array.isArray(state.results) ? state.results.slice(0, 2) : [];
  return { count, results };
}

export function saveGuestScanState(state) {
  return safeWriteJSON('guest_scans', {
    count: Math.max(0, Math.min(2, Number(state.count) || 0)),
    results: Array.isArray(state.results) ? state.results.slice(0, 2) : [],
  });
}

export const GUEST_SCAN_STORAGE_KEY = `${STORAGE_PREFIX}_guest_scans`;

export function getGuestAccessibility() {
  const stored = safeReadJSON('guest_a11y', DEFAULT_ACCESSIBILITY);
  return { ...DEFAULT_ACCESSIBILITY, ...(stored || {}) };
}

export function saveGuestAccessibility(prefs) {
  return safeWriteJSON('guest_a11y', prefs);
}

export function getPendingShieldMessage() {
  const val = safeReadJSON('pending_shield', '', 'session');
  return typeof val === 'string' ? val : '';
}

export function savePendingShieldMessage(msg) {
  if (!msg) {
    safeRemoveKey('pending_shield', 'session');
    return { ok: true };
  }
  return safeWriteJSON('pending_shield', msg, 'session');
}

export function clearPendingShieldMessage() {
  safeRemoveKey('pending_shield', 'session');
}
