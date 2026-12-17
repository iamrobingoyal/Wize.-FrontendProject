import {
  clearActiveSession,
  createDefaultUserRecord,
  getAccounts,
  getActiveSession,
  getUserRecord,
  saveAccounts,
  saveActiveSession,
  saveUserRecord,
} from './storageService.js';
import {
  normalizeEmail,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
} from '../utils/validation.js';

function createRandomSalt() {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}`;
}

function createUserId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `usr_${crypto.randomUUID()}`;
  }
  return `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

function fallbackSaltedDigest(password, salt) {
  // Deterministic non-reversible mixing for environments without Web Crypto SubtleCrypto (e.g., jsdom tests).
  // Clearly labeled as academic demonstration fallback; never stores raw password.
  const input = `${salt}:${password}:wize-demo-v1`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 0x01000193);
    h2 = Math.imul(h2 ^ (code + i), 0x85ebca6b);
  }
  return `demo_${(h1 >>> 0).toString(16).padStart(8, '0')}_${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

async function derivePasswordHash(password, salt) {
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    try {
      const encoder = new TextEncoder();
      const keyMaterial = await crypto.subtle.importKey(
        'raw',
        encoder.encode(password),
        'PBKDF2',
        false,
        ['deriveBits']
      );
      const derivedBits = await crypto.subtle.deriveBits(
        {
          name: 'PBKDF2',
          salt: encoder.encode(salt),
          iterations: 50000,
          hash: 'SHA-256',
        },
        keyMaterial,
        256
      );
      const hashHex = Array.from(new Uint8Array(derivedBits), (b) =>
        b.toString(16).padStart(2, '0')
      ).join('');
      return { hash: hashHex, method: 'webcrypto-pbkdf2' };
    } catch {
      // Fallback cleanly if subtle fails
    }
  }

  return { hash: fallbackSaltedDigest(password, salt), method: 'demo-fallback-salted' };
}

function toPublicUser(account) {
  return {
    userId: account.userId,
    fullName: account.fullName,
    email: account.emailDisplay || account.emailNormalized,
    createdAt: account.createdAt,
    onboardingCompleted: Boolean(account.onboardingCompleted),
    learningGoals: Array.isArray(account.learningGoals) ? account.learningGoals : [],
  };
}

export function restoreSessionUser() {
  const session = getActiveSession();
  if (!session) return null;

  const accounts = getAccounts();
  const match = accounts.find((acc) => acc && acc.userId === session.userId);
  if (!match) {
    clearActiveSession();
    return null;
  }
  return toPublicUser(match);
}

export async function registerDemoAccount({
  fullName,
  email,
  password,
  confirmPassword,
  acknowledgedDemo,
}) {
  const nameErr = validateFullName(fullName);
  const emailErr = validateEmail(email);
  const passErr = validatePassword(password);
  const confirmErr = validateConfirmPassword(password, confirmPassword);
  const ackErr = acknowledgedDemo
    ? ''
    : 'Please acknowledge that this is a local academic demonstration account.';

  if (nameErr || emailErr || passErr || confirmErr || ackErr) {
    return {
      ok: false,
      fieldErrors: {
        fullName: nameErr,
        email: emailErr,
        password: passErr,
        confirmPassword: confirmErr,
        acknowledgedDemo: ackErr,
      },
    };
  }

  const emailNormalized = normalizeEmail(email);
  const accounts = getAccounts();
  const duplicate = accounts.some((acc) => acc?.emailNormalized === emailNormalized);

  if (duplicate) {
    return {
      ok: false,
      fieldErrors: {
        email: 'An account with this email already exists. Please sign in instead.',
      },
    };
  }

  const userId = createUserId();
  const salt = createRandomSalt();
  const { hash, method } = await derivePasswordHash(password, salt);

  const newAccount = {
    userId,
    fullName: fullName.trim(),
    emailNormalized,
    emailDisplay: email.trim(),
    passwordHash: hash,
    salt,
    hashMethod: method,
    createdAt: new Date().toISOString(),
    onboardingCompleted: false,
    learningGoals: [],
  };

  const writeAccountsResult = saveAccounts([...accounts, newAccount]);
  if (!writeAccountsResult.ok) {
    return { ok: false, formError: writeAccountsResult.error };
  }

  saveUserRecord(userId, createDefaultUserRecord());
  saveActiveSession({ userId, issuedAt: new Date().toISOString() });

  return { ok: true, user: toPublicUser(newAccount) };
}

export async function loginDemoAccount({ email, password }) {
  const emailErr = validateEmail(email);
  const passwordErr = password ? '' : 'Please enter your password.';

  if (emailErr || passwordErr) {
    return {
      ok: false,
      fieldErrors: {
        email: emailErr,
        password: passwordErr,
      },
    };
  }

  const emailNormalized = normalizeEmail(email);
  const accounts = getAccounts();
  const account = accounts.find((acc) => acc?.emailNormalized === emailNormalized);

  if (!account || !account.salt || !account.passwordHash) {
    return {
      ok: false,
      formError: 'No demonstration account found for this email address.',
    };
  }

  let matches = false;
  if (account.hashMethod === 'webcrypto-pbkdf2') {
    const derived = await derivePasswordHash(password, account.salt);
    matches = derived.method === 'webcrypto-pbkdf2' && derived.hash === account.passwordHash;
  } else {
    matches = fallbackSaltedDigest(password, account.salt) === account.passwordHash;
  }

  if (!matches) {
    return {
      ok: false,
      formError: 'Incorrect email or password. Please check and try again.',
    };
  }

  // Ensure user record exists even if storage was partially cleared
  const existingRecord = getUserRecord(account.userId);
  saveUserRecord(account.userId, existingRecord);
  saveActiveSession({ userId: account.userId, issuedAt: new Date().toISOString() });

  return { ok: true, user: toPublicUser(account) };
}

export function logoutDemoAccount() {
  clearActiveSession();
}

export function updateAccountProfile(userId, updates) {
  const accounts = getAccounts();
  const index = accounts.findIndex((acc) => acc?.userId === userId);
  if (index === -1) {
    return { ok: false, formError: 'Account record could not be found.' };
  }

  const current = accounts[index];
  const nextName =
    updates.fullName !== undefined ? String(updates.fullName).trim() : current.fullName;
  const nextEmailRaw =
    updates.email !== undefined ? String(updates.email).trim() : current.emailDisplay;
  const nextEmailNorm = normalizeEmail(nextEmailRaw);

  const nameErr = validateFullName(nextName);
  const emailErr = validateEmail(nextEmailRaw);
  if (nameErr || emailErr) {
    return { ok: false, fieldErrors: { fullName: nameErr, email: emailErr } };
  }

  const duplicate = accounts.some(
    (acc) => acc?.userId !== userId && acc?.emailNormalized === nextEmailNorm
  );
  if (duplicate) {
    return {
      ok: false,
      fieldErrors: { email: 'Another account already uses this email address.' },
    };
  }

  const updatedAccount = {
    ...current,
    fullName: nextName,
    emailDisplay: nextEmailRaw,
    emailNormalized: nextEmailNorm,
    onboardingCompleted:
      updates.onboardingCompleted !== undefined
        ? Boolean(updates.onboardingCompleted)
        : current.onboardingCompleted,
    learningGoals:
      Array.isArray(updates.learningGoals) ? updates.learningGoals : current.learningGoals,
  };

  const nextAccounts = [...accounts];
  nextAccounts[index] = updatedAccount;
  const result = saveAccounts(nextAccounts);
  if (!result.ok) {
    return { ok: false, formError: result.error };
  }

  return { ok: true, user: toPublicUser(updatedAccount) };
}
