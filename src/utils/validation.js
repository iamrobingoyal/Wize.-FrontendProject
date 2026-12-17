const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function validateFullName(name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) return 'Please enter your full name.';
  if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
  if (trimmed.length > 80) return 'Full name must be 80 characters or fewer.';
  return '';
}

export function validateEmail(email) {
  const normalized = normalizeEmail(email);
  if (!normalized) return 'Please enter your email address.';
  if (!EMAIL_REGEX.test(normalized)) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(password) {
  const raw = String(password || '');
  if (!raw) return 'Please enter a password.';
  if (raw.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Za-z]/.test(raw) || !/\d/.test(raw)) {
    return 'Password must include at least one letter and one number.';
  }
  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
}

export function isSafeInternalPath(path) {
  if (typeof path !== 'string') return false;
  const trimmed = path.trim();
  if (!trimmed.startsWith('/')) return false;
  if (trimmed.startsWith('//')) return false;
  if (trimmed.includes('://')) return false;
  if (trimmed.startsWith('/login') || trimmed.startsWith('/signup')) return false;
  return true;
}

export function getFirstName(fullName) {
  const trimmed = String(fullName || '').trim();
  if (!trimmed) return 'Friend';
  return trimmed.split(/\s+/)[0];
}

export function getInitials(fullName) {
  const parts = String(fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'W';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
