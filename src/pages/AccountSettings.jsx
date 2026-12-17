import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { Input } from '../components/common/Input.jsx';
import { Button } from '../components/common/Button.jsx';
import { ConfirmDialog } from '../components/common/ConfirmDialog.jsx';

export function AccountSettings() {
  const { user, updateProfile, resetCurrentLearningProgress } = useAuth();
  const {
    fontScale,
    theme,
    language,
    readAloud,
    reducedMotion,
    increaseTextSize,
    decreaseTextSize,
    resetTextSize,
    updatePreferences,
  } = useAccessibility();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleSaveProfile = (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');

    const result = updateProfile({ fullName, email });
    if (!result.ok) {
      setFieldErrors(result.fieldErrors || {});
      setFormError(result.formError || '');
      return;
    }
    showToast('Profile details updated.');
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className="surface-card">
        <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Profile Details</h2>
        {formError && (
          <div className="status-banner status-banner--error" style={{ marginBottom: '1rem' }} role="alert">
            <span>{formError}</span>
          </div>
        )}
        <form onSubmit={handleSaveProfile} className="form-stack" style={{ maxWidth: '30rem' }} noValidate>
          <Input
            label="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={fieldErrors.fullName}
          />
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
          />
          <div>
            <Button type="submit">Save Profile</Button>
          </div>
        </form>
      </div>

      <div className="surface-card">
        <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
          Accessibility &amp; Language Preferences
        </h2>
        <div className="form-stack" style={{ maxWidth: '34rem' }}>
          <div>
            <p className="form-label" style={{ marginBottom: '0.45rem' }}>
              Text size ({fontScale}%)
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Button variant="secondary" size="sm" onClick={decreaseTextSize} disabled={fontScale <= 90}>
                Decrease (A-)
              </Button>
              <Button variant="secondary" size="sm" onClick={resetTextSize}>
                Reset (100%)
              </Button>
              <Button variant="secondary" size="sm" onClick={increaseTextSize} disabled={fontScale >= 150}>
                Increase (A+)
              </Button>
            </div>
          </div>

          <div>
            <p className="form-label" style={{ marginBottom: '0.45rem' }}>
              Appearance
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['light', 'dark', 'system'].map((mode) => (
                <Button
                  key={mode}
                  size="sm"
                  variant={theme === mode ? 'primary' : 'secondary'}
                  onClick={() => {
                    updatePreferences({ theme: mode });
                    showToast(`Appearance set to ${mode}.`);
                  }}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <p className="form-label" style={{ marginBottom: '0.45rem' }}>
              Interface Language
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button
                size="sm"
                variant={language === 'en' ? 'primary' : 'secondary'}
                onClick={() => {
                  updatePreferences({ language: 'en' });
                  showToast('Language set to English.');
                }}
              >
                English
              </Button>
              <Button
                size="sm"
                variant={language === 'hinglish' ? 'primary' : 'secondary'}
                onClick={() => {
                  updatePreferences({ language: 'hinglish' });
                  showToast('Language set to Hinglish.');
                }}
              >
                Hinglish
              </Button>
            </div>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={readAloud}
              onChange={(e) => updatePreferences({ readAloud: e.target.checked })}
            />
            <span>Prefer read-aloud audio guidance</span>
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={reducedMotion === 'on'}
              onChange={(e) =>
                updatePreferences({ reducedMotion: e.target.checked ? 'on' : 'system' })
              }
            />
            <span>Reduce interface animations</span>
          </label>
        </div>
      </div>

      <div className="surface-card" style={{ borderColor: 'var(--border-error)' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.45rem' }}>Reset Learning Progress</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Clear your completed lessons and simulation history for this account if you want to
          start fresh.
        </p>
        <Button variant="danger" onClick={() => setConfirmResetOpen(true)}>
          Reset Learning Progress
        </Button>
      </div>

      <ConfirmDialog
        isOpen={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetCurrentLearningProgress();
          showToast('Learning progress has been reset.');
        }}
        title="Reset learning progress?"
        message="This will clear all completed lessons and simulation records for your account."
        confirmLabel="Yes, Reset Progress"
      />
    </div>
  );
}

export default AccountSettings;
