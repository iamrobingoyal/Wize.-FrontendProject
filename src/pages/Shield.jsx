import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../hooks/useAuth.js';
import { useAccessibility } from '../hooks/useAccessibility.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { SHIELD_EXAMPLE_MESSAGES } from '../data/detectionRules.js';
import {
  MAX_GUEST_SCANS,
  MAX_SHIELD_MESSAGE_LENGTH,
  analyzeMessageText,
  buildPrivacyScanRecord,
  getGuestQuotaStatus,
  recordGuestSuccessfulScan,
} from '../services/shieldService.js';
import {
  GUEST_SCAN_STORAGE_KEY,
  clearPendingShieldMessage,
  getPendingShieldMessage,
  savePendingShieldMessage,
} from '../services/storageService.js';
import { addScanRecord } from '../store/scanSlice.js';
import { addActivityRecord } from '../store/activitySlice.js';
import { ShieldResultCard } from '../components/shield/ShieldResultCard.jsx';
import { Modal } from '../components/common/Modal.jsx';
import { Button } from '../components/common/Button.jsx';
import { FormError } from '../components/common/FormError.jsx';
import { AlertTriangleIcon, ShieldIcon } from '../components/common/Icons.jsx';

export function Shield() {
  const { isAuthenticated } = useAuth();
  const { t } = useAccessibility();
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const location = useLocation();

  const [messageText, setMessageText] = useState('');
  const [customLabel, setCustomLabel] = useState('');
  const [inputError, setInputError] = useState('');
  const [activeResult, setActiveResult] = useState(null);
  const [analyzedSourceText, setAnalyzedSourceText] = useState('');
  const [guestQuota, setGuestQuota] = useState(() => getGuestQuotaStatus());
  const [showAuthModal, setShowAuthModal] = useState(false);

  const lastSubmissionRef = useRef('');

  // Sync guest scan count across tabs via storage events
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === GUEST_SCAN_STORAGE_KEY) {
        setGuestQuota(getGuestQuotaStatus());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Restore temporarily saved pending message after signing in
  useEffect(() => {
    if (isAuthenticated) {
      const pending = getPendingShieldMessage();
      if (pending) {
        setMessageText(pending);
        clearPendingShieldMessage();
        showToast('Your message is restored. You can continue checking it now.');
      }
    }
  }, [isAuthenticated, showToast]);

  const handleAnalyse = (event) => {
    event.preventDefault();
    setInputError('');

    // Validate before checking/consuming guest quota
    const analysis = analyzeMessageText(messageText);
    if (!analysis.ok) {
      setInputError(analysis.error);
      return;
    }

    const trimmed = messageText.trim();

    if (!isAuthenticated) {
      const currentQuota = getGuestQuotaStatus();
      setGuestQuota(currentQuota);

      // Avoid consuming a second scan if user clicks Analyse repeatedly on the exact same text
      if (
        lastSubmissionRef.current === trimmed &&
        activeResult &&
        !currentQuota.limitReached
      ) {
        return;
      }

      if (currentQuota.limitReached) {
        savePendingShieldMessage(trimmed);
        setShowAuthModal(true);
        return;
      }

      const recorded = recordGuestSuccessfulScan(analysis.result, trimmed);
      if (!recorded.ok) {
        savePendingShieldMessage(trimmed);
        setGuestQuota(recorded.quota);
        setShowAuthModal(true);
        return;
      }

      lastSubmissionRef.current = trimmed;
      setGuestQuota(recorded.quota);
      setActiveResult(analysis.result);
      setAnalyzedSourceText(trimmed);
      return;
    }

    // Registered user: unlimited local rule-based checks + privacy-conscious history record
    if (lastSubmissionRef.current === trimmed && activeResult) {
      return;
    }

    lastSubmissionRef.current = trimmed;
    setActiveResult(analysis.result);
    setAnalyzedSourceText(trimmed);

    const record = buildPrivacyScanRecord(analysis.result, customLabel);
    dispatch(addScanRecord(record));
    dispatch(
      addActivityRecord({
        type: 'scan',
        title: `Shield check: ${record.label}`,
        detail: record.riskSummary,
      })
    );
    setCustomLabel('');
  };

  const handleClear = () => {
    setMessageText('');
    setCustomLabel('');
    setInputError('');
    setActiveResult(null);
    setAnalyzedSourceText('');
    lastSubmissionRef.current = '';
  };

  return (
    <section className="page-section reveal-section">
      <div className="container" style={{ maxWidth: '58rem' }}>
        <div className="section-header">
          <span className="section-eyebrow">
            <ShieldIcon size={16} />
            <span>{t('shield.title')}</span>
          </span>
          <h1>{t('shield.tagline')}</h1>
          <p className="section-subtitle">
            Paste any SMS, WhatsApp forward, payment request, or refund claim to check for
            suspicious patterns locally inside your browser.
          </p>
        </div>

        {!isAuthenticated ? (
          <div className="status-banner status-banner--info" style={{ marginBottom: '1.25rem' }} role="status">
            <div>
              <strong>
                Complimentary guest checks: {guestQuota.used} of {MAX_GUEST_SCANS} used
              </strong>{' '}
              ({guestQuota.remaining} remaining).{' '}
              <Link to="/signup" state={{ from: location.pathname }}>
                Create a free account
              </Link>{' '}
              for unlimited local checks and saved history.
            </div>
          </div>
        ) : (
          <div className="status-banner status-banner--success" style={{ marginBottom: '1.25rem' }} role="status">
            <span>
              Registered account active — unlimited local message checks enabled. Only privacy-safe
              categories and labels are saved to your history (raw message text is not stored).
            </span>
          </div>
        )}

        <div className="surface-card" style={{ marginBottom: '1.5rem' }}>
          <div className="status-banner status-banner--warning" style={{ marginBottom: '1rem' }}>
            <AlertTriangleIcon size={18} />
            <span>{t('shield.privacyWarning')}</span>
          </div>

          <form onSubmit={handleAnalyse} className="form-stack" noValidate>
            <div className="form-field">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                <label htmlFor="shield-message-input" className="form-label">
                  Message to inspect
                </label>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {messageText.length} / {MAX_SHIELD_MESSAGE_LENGTH} characters
                </span>
              </div>
              <textarea
                id="shield-message-input"
                className="form-textarea"
                maxLength={MAX_SHIELD_MESSAGE_LENGTH + 50}
                placeholder="Paste the SMS, WhatsApp message, or payment request text here..."
                value={messageText}
                onChange={(e) => {
                  setMessageText(e.target.value);
                  if (inputError) setInputError('');
                }}
                aria-invalid={inputError ? 'true' : undefined}
              />
              <FormError message={inputError} />
            </div>

            {isAuthenticated && (
              <div className="form-field">
                <label htmlFor="shield-scan-label" className="form-label">
                  Optional label for your history (e.g., &ldquo;Electricity SMS&rdquo;)
                </label>
                <input
                  id="shield-scan-label"
                  type="text"
                  className="form-input"
                  maxLength={60}
                  placeholder="Optional friendly label..."
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                />
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Button type="submit" variant="primary">
                <ShieldIcon size={18} />
                <span>{t('shield.analyseBtn')}</span>
              </Button>
              <Button type="button" variant="secondary" onClick={handleClear}>
                {t('shield.clearBtn')}
              </Button>
            </div>
          </form>

          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Try a sample message:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {SHIELD_EXAMPLE_MESSAGES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => {
                    setMessageText(ex.text);
                    setInputError('');
                  }}
                >
                  {ex.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeResult && (
          <div style={{ marginBottom: '1.5rem' }}>
            <ShieldResultCard result={activeResult} originalText={analyzedSourceText} />
          </div>
        )}

        {!isAuthenticated && guestQuota.results.length > 0 && (
          <div className="surface-card surface-card--tinted">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>
              Your guest checks in this browser ({guestQuota.used} / {MAX_GUEST_SCANS})
            </h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {guestQuota.results.map((item) => (
                <div
                  key={item.scanId}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{item.resultLabel}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      {item.previewSnippet}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => {
                      setActiveResult(item);
                      setAnalyzedSourceText(item.previewSnippet || '');
                    }}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <Modal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          title="Stay protected with Wize."
        >
          <p style={{ fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '0.5rem' }}>
            Aapki suraksha, hamari priority.
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            You have used your 2 complimentary guest checks. Create a free Wize account or sign in
            to unlock:
          </p>
          <ul style={{ paddingLeft: '1.2rem', marginBottom: '1.25rem', color: 'var(--text-secondary)', display: 'grid', gap: '0.35rem' }}>
            <li>Unlimited local suspicious message checks</li>
            <li>Privacy-conscious personal scan history</li>
            <li>All 7 Wize Academy modules &amp; interactive simulations</li>
          </ul>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Link
              to="/signup"
              state={{ from: '/shield' }}
              className="btn btn--primary"
              onClick={() => setShowAuthModal(false)}
            >
              Create Free Account
            </Link>
            <Link
              to="/login"
              state={{ from: '/shield', reason: 'Sign in to continue checking your message in Wize Shield.' }}
              className="btn btn--secondary"
              onClick={() => setShowAuthModal(false)}
            >
              Sign In
            </Link>
            <Button variant="ghost" onClick={() => setShowAuthModal(false)}>
              Close
            </Button>
          </div>
        </Modal>
      </div>
    </section>
  );
}

export default Shield;
