import { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../../hooks/useAccessibility.js';
import { AccessibilityIcon, CloseIcon, SunMoonIcon, VolumeIcon } from '../common/Icons.jsx';

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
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
    t,
  } = useAccessibility();

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div className="dropdown" ref={containerRef}>
      <button
        type="button"
        className="btn btn--secondary btn--sm"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t('nav.accessibility')}
      >
        <AccessibilityIcon size={17} />
        <span className="a11y-btn-label">{t('nav.accessibility')}</span>
      </button>

      {open && (
        <div
          className="dropdown__menu a11y-popover"
          role="dialog"
          aria-label="Accessibility settings"
        >
          <div className="a11y-popover__header">
            <span>Display &amp; Comfort</span>
            <button
              type="button"
              className="a11y-popover__close"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility menu"
            >
              <CloseIcon size={15} />
            </button>
          </div>

          <div className="a11y-popover__body">
            <div>
              <div className="a11y-popover__label">
                <span>Text Size</span>
                <span className="a11y-popover__value">{fontScale}%</span>
              </div>
              <div className="segmented-control">
                <button
                  type="button"
                  className="segmented-btn"
                  onClick={decreaseTextSize}
                  disabled={fontScale <= 90}
                  aria-label="Decrease text size"
                >
                  A-
                </button>
                <button
                  type="button"
                  className={`segmented-btn ${fontScale === 100 ? 'segmented-btn--active' : ''}`}
                  onClick={resetTextSize}
                  aria-label="Reset text size"
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  onClick={increaseTextSize}
                  disabled={fontScale >= 150}
                  aria-label="Increase text size"
                >
                  A+
                </button>
              </div>
            </div>

            <div>
              <div className="a11y-popover__label">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <SunMoonIcon size={14} />
                  <span>Appearance</span>
                </span>
              </div>
              <div className="segmented-control">
                {['light', 'dark', 'system'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className={`segmented-btn ${theme === mode ? 'segmented-btn--active' : ''}`}
                    onClick={() => updatePreferences({ theme: mode })}
                    aria-pressed={theme === mode}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="a11y-popover__label">
                <span>Language</span>
              </div>
              <div className="segmented-control segmented-control--2">
                <button
                  type="button"
                  className={`segmented-btn ${language === 'en' ? 'segmented-btn--active' : ''}`}
                  onClick={() => updatePreferences({ language: 'en' })}
                  aria-pressed={language === 'en'}
                >
                  English
                </button>
                <button
                  type="button"
                  className={`segmented-btn ${language === 'hinglish' ? 'segmented-btn--active' : ''}`}
                  onClick={() => updatePreferences({ language: 'hinglish' })}
                  aria-pressed={language === 'hinglish'}
                >
                  Hinglish
                </button>
              </div>
            </div>

            <div className="a11y-popover__toggles">
              <label className="switch-row">
                <span className="switch-row__text">
                  <VolumeIcon size={15} />
                  <span>Read-aloud cues</span>
                </span>
                <input
                  type="checkbox"
                  className="switch-input"
                  checked={readAloud}
                  onChange={(e) => updatePreferences({ readAloud: e.target.checked })}
                />
              </label>

              <label className="switch-row">
                <span className="switch-row__text">
                  <span>Reduce animations</span>
                </span>
                <input
                  type="checkbox"
                  className="switch-input"
                  checked={reducedMotion === 'on'}
                  onChange={(e) =>
                    updatePreferences({ reducedMotion: e.target.checked ? 'on' : 'system' })
                  }
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
