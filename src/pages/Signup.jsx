import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { Input } from '../components/common/Input.jsx';
import { PasswordInput } from '../components/common/PasswordInput.jsx';
import { FormError } from '../components/common/FormError.jsx';
import { Button } from '../components/common/Button.jsx';
import { AlertTriangleIcon } from '../components/common/Icons.jsx';
import { isSafeInternalPath } from '../utils/validation.js';

export function Signup() {
  const { signup } = useAuth();
  const { t } = useAccessibility();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const intendedFrom = isSafeInternalPath(location.state?.from) ? location.state.from : '/';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acknowledgedDemo, setAcknowledgedDemo] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFieldErrors({});
    setFormError('');

    try {
      const result = await signup({
        fullName,
        email,
        password,
        confirmPassword,
        acknowledgedDemo,
      });

      if (!result.ok) {
        setFieldErrors(result.fieldErrors || {});
        setFormError(result.formError || '');
        return;
      }

      showToast('Account created! Let us personalise your Wize experience.');
      navigate('/onboarding', {
        replace: true,
        state: isSafeInternalPath(intendedFrom) ? { from: intendedFrom } : undefined,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '34rem' }}>
        <div className="surface-card reveal-section">
          <span className="section-eyebrow">Free Account</span>
          <h1 style={{ fontSize: '1.85rem', marginBottom: '0.45rem' }}>{t('auth.signupTitle')}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            {t('auth.signupTagline')}
          </p>

          {formError && (
            <div className="status-banner status-banner--error" style={{ marginBottom: '1.25rem' }} role="alert">
              <AlertTriangleIcon size={18} />
              <span>{formError}</span>
            </div>
          )}

          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            <Input
              label="Full name"
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder="e.g., Aarav Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={fieldErrors.fullName}
            />

            <Input
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldErrors.email}
            />

            <PasswordInput
              label="Password"
              name="password"
              autoComplete="new-password"
              hint="Minimum 8 characters with at least 1 letter and 1 number."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldErrors.password}
            />

            <PasswordInput
              label="Confirm password"
              name="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={fieldErrors.confirmPassword}
            />

            <div className="form-field">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={acknowledgedDemo}
                  onChange={(e) => setAcknowledgedDemo(e.target.checked)}
                />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  I understand this is a local browser-based demonstration account (no real bank or server authentication).
                </span>
              </label>
              <FormError message={fieldErrors.acknowledgedDemo} />
            </div>

            <Button type="submit" fullWidth disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create Free Account'}
            </Button>
          </form>

          <p style={{ marginTop: '1.25rem', marginBottom: 0, fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
            Already have a Wize account?{' '}
            <Link to="/login" state={location.state}>
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Signup;
