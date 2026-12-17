import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { Button } from '../components/common/Button.jsx';
import { addActivityRecord } from '../store/activitySlice.js';
import { getFirstName, isSafeInternalPath } from '../utils/validation.js';

const GOAL_OPTIONS = [
  { id: 'digital-payments', label: 'Understanding digital payments' },
  { id: 'upi-safety', label: 'Learning UPI safety' },
  { id: 'fraud-recognition', label: 'Recognising online fraud' },
  { id: 'suspicious-messages', label: 'Checking suspicious messages' },
  { id: 'family-safety', label: 'Helping my family stay safe' },
];

export function Onboarding() {
  const { user, updateProfile } = useAuth();
  const {
    fontScale,
    theme,
    language,
    increaseTextSize,
    decreaseTextSize,
    updatePreferences,
  } = useAccessibility();
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const intendedFrom = isSafeInternalPath(location.state?.from) ? location.state.from : '/';

  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState(user?.learningGoals || []);

  useEffect(() => {
    if (user?.onboardingCompleted) {
      navigate(intendedFrom, { replace: true });
    }
  }, [user?.onboardingCompleted, intendedFrom, navigate]);

  const toggleGoal = (goalId) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId) ? prev.filter((item) => item !== goalId) : [...prev, goalId]
    );
  };

  const finishOnboarding = (skipped = false) => {
    updateProfile({
      onboardingCompleted: true,
      learningGoals: skipped ? [] : selectedGoals,
    });
    dispatch(
      addActivityRecord({
        type: 'account',
        title: skipped ? 'Skipped initial setup' : 'Completed personalised onboarding',
        detail: skipped
          ? 'You can adjust goals and preferences anytime in My Wize.'
          : `Selected ${selectedGoals.length || 'general'} safety focus areas.`,
      })
    );
    showToast('Your Wize space is ready.');
    navigate(intendedFrom, { replace: true });
  };

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '40rem' }}>
        <div className="surface-card reveal-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span className="pill">Step {step} of 3</span>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => finishOnboarding(true)}
            >
              Skip onboarding
            </button>
          </div>

          {step === 1 && (
            <div>
              <h1>Namaste, {getFirstName(user?.fullName)}!</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                Welcome to Wize. We are here to help you navigate digital payments calmly, check
                suspicious messages, and learn at your own pace — bina kisi darr ke.
              </p>
              <Button onClick={() => setStep(2)}>Continue</Button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1>What would you like help with?</h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Choose as many as you like so Wize can suggest the most helpful starting modules.
              </p>
              <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {GOAL_OPTIONS.map((goal) => {
                  const active = selectedGoals.includes(goal.id);
                  return (
                    <label
                      key={goal.id}
                      className="surface-card"
                      style={{
                        padding: '0.95rem 1.1rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: active ? 'var(--soft-green)' : 'var(--bg-surface)',
                        borderColor: active ? 'var(--brand-primary)' : 'var(--border-color)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggleGoal(goal.id)}
                      />
                      <span style={{ fontWeight: 600 }}>{goal.label}</span>
                    </label>
                  );
                })}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Button variant="secondary" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button onClick={() => setStep(3)}>Next: Comfort & Language</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1>Set your reading & display comfort</h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                You can change these anytime using the Accessibility menu in the top bar.
              </p>

              <div className="form-stack" style={{ marginBottom: '1.5rem' }}>
                <div>
                  <p className="form-label" style={{ marginBottom: '0.5rem' }}>
                    Preferred interface copy
                  </p>
                  <div style={{ display: 'flex', gap: '0.6rem' }}>
                    <Button
                      variant={language === 'en' ? 'primary' : 'secondary'}
                      onClick={() => updatePreferences({ language: 'en' })}
                    >
                      Clear English
                    </Button>
                    <Button
                      variant={language === 'hinglish' ? 'primary' : 'secondary'}
                      onClick={() => updatePreferences({ language: 'hinglish' })}
                    >
                      English + Hinglish
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="form-label" style={{ marginBottom: '0.5rem' }}>
                    Text size ({fontScale}%)
                  </p>
                  <div style={{ display: 'flex', gap: '0.6rem' }}>
                    <Button variant="secondary" onClick={decreaseTextSize} disabled={fontScale <= 90}>
                      Smaller (A-)
                    </Button>
                    <Button variant="secondary" onClick={increaseTextSize} disabled={fontScale >= 150}>
                      Larger (A+)
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="form-label" style={{ marginBottom: '0.5rem' }}>
                    Theme appearance
                  </p>
                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                    {['light', 'dark', 'system'].map((mode) => (
                      <Button
                        key={mode}
                        variant={theme === mode ? 'primary' : 'secondary'}
                        onClick={() => updatePreferences({ theme: mode })}
                      >
                        {mode.charAt(0).toUpperCase() + mode.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Button variant="secondary" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button onClick={() => finishOnboarding(false)}>Finish Setup</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Onboarding;
