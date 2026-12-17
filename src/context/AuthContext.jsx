import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginDemoAccount,
  logoutDemoAccount,
  registerDemoAccount,
  restoreSessionUser,
  updateAccountProfile,
} from '../services/authService.js';
import {
  createDefaultUserRecord,
  getUserRecord,
  saveUserRecord,
} from '../services/storageService.js';
import {
  hydrateLearningState,
  resetLearningState,
} from '../store/learningSlice.js';
import { hydrateScanState, resetScanState } from '../store/scanSlice.js';
import {
  addActivityRecord,
  hydrateActivityState,
  resetActivityState,
} from '../store/activitySlice.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const [user, setUser] = useState(() => restoreSessionUser());
  const learningState = useSelector((state) => state.learning);
  const scanItems = useSelector((state) => state.scans.items);
  const activityItems = useSelector((state) => state.activity.items);

  const hydratedUserIdRef = useRef(null);

  const hydrateUserIntoStore = useCallback(
    (userId) => {
      const record = getUserRecord(userId);
      dispatch(hydrateLearningState(record.learning));
      dispatch(hydrateScanState(record.scans));
      dispatch(hydrateActivityState(record.activity));
      hydratedUserIdRef.current = userId;
    },
    [dispatch]
  );

  // Hydrate initial restored user once on mount
  useEffect(() => {
    if (user?.userId && hydratedUserIdRef.current !== user.userId) {
      hydrateUserIntoStore(user.userId);
    }
  }, [user?.userId, hydrateUserIntoStore]);

  // Persist per-user Redux state automatically whenever it changes for the hydrated user
  useEffect(() => {
    if (!user?.userId || hydratedUserIdRef.current !== user.userId) {
      return;
    }
    const existing = getUserRecord(user.userId);
    saveUserRecord(user.userId, {
      ...existing,
      learning: learningState,
      scans: scanItems,
      activity: activityItems,
    });
  }, [user?.userId, learningState, scanItems, activityItems]);

  const signup = useCallback(
    async (formValues) => {
      const result = await registerDemoAccount(formValues);
      if (!result.ok) return result;
      hydrateUserIntoStore(result.user.userId);
      dispatch(
        addActivityRecord({
          type: 'account',
          title: 'Created Wize demonstration account',
          detail: 'Welcome to Wize — Ek kadam digital suraksha ki taraf.',
        })
      );
      setUser(result.user);
      return result;
    },
    [dispatch, hydrateUserIntoStore]
  );

  const login = useCallback(
    async (credentials) => {
      const result = await loginDemoAccount(credentials);
      if (!result.ok) return result;
      hydrateUserIntoStore(result.user.userId);
      setUser(result.user);
      return result;
    },
    [hydrateUserIntoStore]
  );

  const logout = useCallback(() => {
    hydratedUserIdRef.current = null;
    logoutDemoAccount();
    setUser(null);
    dispatch(resetLearningState());
    dispatch(resetScanState());
    dispatch(resetActivityState());
  }, [dispatch]);

  const updateProfile = useCallback(
    (updates) => {
      if (!user?.userId) return { ok: false, formError: 'Not signed in.' };
      const result = updateAccountProfile(user.userId, updates);
      if (result.ok) {
        setUser(result.user);
      }
      return result;
    },
    [user?.userId]
  );

  const resetCurrentLearningProgress = useCallback(() => {
    if (!user?.userId) return;
    const defaults = createDefaultUserRecord();
    dispatch(hydrateLearningState(defaults.learning));
    dispatch(
      addActivityRecord({
        type: 'account',
        title: 'Reset learning progress',
        detail: 'Cleared completed lessons and simulations.',
      })
    );
  }, [dispatch, user?.userId]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      signup,
      login,
      logout,
      updateProfile,
      resetCurrentLearningProgress,
    }),
    [user, signup, login, logout, updateProfile, resetCurrentLearningProgress]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
