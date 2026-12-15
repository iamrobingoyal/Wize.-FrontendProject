import { useEffect, useMemo } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { createProgressStore } from "./progressStore";

export function ProgressProvider({ userId, children }) {
  const key = `wize-v2-progress-${userId || "guest"}`;
  const store = useMemo(() => createProgressStore(key), [key]);
  useEffect(() => {
    const save = () => {
      try { localStorage.setItem(key, JSON.stringify(store.getState().missions)); }
      catch { /* Browser storage can be disabled or full. */ }
    };
    save();
    return store.subscribe(save);
  }, [key, store]);
  return <Provider store={store}>{children}</Provider>;
}

// oxlint-disable-next-line react/only-export-components
export function useProgress() {
  const state = useSelector((root) => root.missions);
  const dispatch = useDispatch();
  return { state, dispatch };
}
