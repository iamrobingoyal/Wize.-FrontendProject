import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_ACCESSIBILITY,
  getGuestAccessibility,
  getUserRecord,
  saveGuestAccessibility,
  saveUserRecord,
} from '../services/storageService.js';
import { getTranslation } from '../data/translations.js';

export const FONT_SCALES = [90, 100, 110, 125, 150];

export const AccessibilityContext = createContext(null);

function resolveEffectiveTheme(theme) {
  if (theme === 'system') {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
  return theme === 'dark' ? 'dark' : 'light';
}

export function AccessibilityProvider({ activeUserId = null, children }) {
  const [prefs, setPrefs] = useState(() =>
    activeUserId ? getUserRecord(activeUserId).accessibility : getGuestAccessibility()
  );

  // Sync preferences when active user changes (login/logout/switch)
  useEffect(() => {
    if (activeUserId) {
      setPrefs(getUserRecord(activeUserId).accessibility);
    } else {
      setPrefs(getGuestAccessibility());
    }
  }, [activeUserId]);

  // Apply theme, font scale, and reduced-motion attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    const scaleValue = FONT_SCALES.includes(prefs.fontScale) ? prefs.fontScale : 100;
    root.style.setProperty('--font-scale', String(scaleValue / 100));
    root.setAttribute('data-font-scale', String(scaleValue));
    root.setAttribute('data-theme', resolveEffectiveTheme(prefs.theme));
    root.setAttribute(
      'data-reduced-motion',
      prefs.reducedMotion === 'on' ? 'true' : 'false'
    );
    root.lang = prefs.language === 'hinglish' ? 'en-IN' : 'en';
  }, [prefs]);

  // Listen to OS color scheme when theme is 'system'
  useEffect(() => {
    if (prefs.theme !== 'system' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      document.documentElement.setAttribute(
        'data-theme',
        mq.matches ? 'dark' : 'light'
      );
    };
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, [prefs.theme]);

  const persistPrefs = useCallback(
    (nextPrefs) => {
      if (activeUserId) {
        const record = getUserRecord(activeUserId);
        saveUserRecord(activeUserId, { ...record, accessibility: nextPrefs });
      } else {
        saveGuestAccessibility(nextPrefs);
      }
    },
    [activeUserId]
  );

  const updatePreferences = useCallback(
    (partial) => {
      setPrefs((prev) => {
        const next = { ...prev, ...partial };
        persistPrefs(next);
        return next;
      });
    },
    [persistPrefs]
  );

  const increaseTextSize = useCallback(() => {
    setPrefs((prev) => {
      const idx = FONT_SCALES.indexOf(prev.fontScale);
      const nextScale = FONT_SCALES[Math.min(FONT_SCALES.length - 1, idx === -1 ? 1 : idx + 1)];
      const next = { ...prev, fontScale: nextScale };
      persistPrefs(next);
      return next;
    });
  }, [persistPrefs]);

  const decreaseTextSize = useCallback(() => {
    setPrefs((prev) => {
      const idx = FONT_SCALES.indexOf(prev.fontScale);
      const nextScale = FONT_SCALES[Math.max(0, idx === -1 ? 1 : idx - 1)];
      const next = { ...prev, fontScale: nextScale };
      persistPrefs(next);
      return next;
    });
  }, [persistPrefs]);

  const resetTextSize = useCallback(() => {
    updatePreferences({ fontScale: DEFAULT_ACCESSIBILITY.fontScale });
  }, [updatePreferences]);

  const t = useCallback(
    (path) => getTranslation(prefs.language, path),
    [prefs.language]
  );

  const value = useMemo(
    () => ({
      ...prefs,
      effectiveTheme: resolveEffectiveTheme(prefs.theme),
      fontScales: FONT_SCALES,
      updatePreferences,
      increaseTextSize,
      decreaseTextSize,
      resetTextSize,
      t,
    }),
    [prefs, updatePreferences, increaseTextSize, decreaseTextSize, resetTextSize, t]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}
