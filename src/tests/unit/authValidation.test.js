import {
  isSafeInternalPath,
  normalizeEmail,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
} from '../../utils/validation.js';
import {
  loginDemoAccount,
  registerDemoAccount,
} from '../../services/authService.js';

describe('Auth validation and duplicate detection', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('validates names, emails, passwords, and internal paths', () => {
    expect(validateFullName('  ')).not.toBe('');
    expect(validateFullName('Aarav')).toBe('');

    expect(validateEmail('not-an-email')).not.toBe('');
    expect(validateEmail('User@Example.COM')).toBe('');
    expect(normalizeEmail('  User@Example.COM  ')).toBe('user@example.com');

    expect(validatePassword('short1')).not.toBe('');
    expect(validatePassword('onlyletters')).not.toBe('');
    expect(validatePassword('SafePass12')).toBe('');

    expect(validateConfirmPassword('SafePass12', 'Different1')).not.toBe('');
    expect(validateConfirmPassword('SafePass12', 'SafePass12')).toBe('');

    expect(isSafeInternalPath('/academy/understanding-upi')).toBe(true);
    expect(isSafeInternalPath('//evil.com')).toBe(false);
    expect(isSafeInternalPath('https://evil.com')).toBe(false);
    expect(isSafeInternalPath('/login')).toBe(false);
  });

  it('detects duplicate emails case-insensitively and verifies login credentials', async () => {
    const first = await registerDemoAccount({
      fullName: 'Riya Patel',
      email: 'Riya@Example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });
    expect(first.ok).toBe(true);

    const duplicate = await registerDemoAccount({
      fullName: 'Riya Second',
      email: 'riya@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });
    expect(duplicate.ok).toBe(false);
    expect(duplicate.fieldErrors.email).toMatch(/already exists/i);

    const wrongPass = await loginDemoAccount({
      email: 'riya@example.com',
      password: 'WrongPassword1',
    });
    expect(wrongPass.ok).toBe(false);

    const goodLogin = await loginDemoAccount({
      email: 'RIYA@example.com',
      password: 'Password12',
    });
    expect(goodLogin.ok).toBe(true);
    expect(goodLogin.user.userId).toBe(first.user.userId);
  });
});
