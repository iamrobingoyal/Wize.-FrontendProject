import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { Input } from '../components/common/Input.jsx';
import { PasswordInput } from '../components/common/PasswordInput.jsx';
import { Button } from '../components/common/Button.jsx';
import { AlertTriangleIcon } from '../components/common/Icons.jsx';
import { isSafeInternalPath } from '../utils/validation.js';

export function Login() {
  const { login } = useAuth();
  const { t } = useAccessibility();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const intendedFrom = isSafeInternalPath(location.state?.from) ? location.state.from : '/';
  const redirectReason = location.state?.reason || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
      const result = await login({ email, password });
      if (!result.ok) {
        setFieldErrors(result.fieldErrors || {});
        setFormError(result.formError || '');
        return;
      }

      showToast(`Namaste, ${result.user.fullName.split(' ')[0]}! Welcome back.`);

      if (!result.user.onboardingCompleted) {
        navigate('/onboarding', {
          replace: true,
          state: isSafeInternalPath(intendedFrom) ? { from: intendedFrom } : undefined,
        });
      } else {
        navigate(intendedFrom, { replace: true });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '32rem' }}>
        <div className="surface-card reveal-section">
          <span className="section-eyebrow">Wize Account</span>
          <h1 style={{ fontSize: '1.85rem', marginBottom: '0.45rem' }}>{t('auth.loginTitle')}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            {t('auth.signupTagline')}
          </p>

          {redirectReason && (
            <div className="status-banner status-banner--info" style={{ marginBottom: '1.25rem' }} role="status">
              <span>{redirectReason}</span>
            </div>
          )}

          {formError && (
            <div className="status-banner status-banner--error" style={{ marginBottom: '1.25rem' }} role="alert">
              <AlertTriangleIcon size={18} />
              <span>{formError}</span>
            </div>
          )}

          <form className="form-stack" onSubmit={handleSubmit} noValidate>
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
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldErrors.password}
            />

            <Button type="submit" fullWidth disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <p style={{ marginTop: '1.25rem', marginBottom: '0.5rem', fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
            New to Wize?{' '}
            <Link to="/signup" state={location.state}>
              Create a free demonstration account
            </Link>
          </p>
          <p style={{ marginBottom: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Note: Accounts are stored locally in your browser for academic demonstration.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
