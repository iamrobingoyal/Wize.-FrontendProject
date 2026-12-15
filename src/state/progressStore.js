import { configureStore, createSlice } from "@reduxjs/toolkit";

const emptyProgress = { completed: [], attempts: [], activities: [], checks: [] };
const missionsSlice = createSlice({
  name: "missions",
  initialState: emptyProgress,
  reducers: {
    missionCompleted(state, { payload }) {
      if (state.completed.includes(payload.id)) return;
      state.completed.push(payload.id);
      state.attempts.push({ id: payload.id, correct: payload.correct, total: payload.total, at: new Date().toISOString() });
      state.activities.unshift({ text: `Completed ${payload.title}`, at: Date.now() });
      state.activities.splice(8);
    },
    recoveryCheckToggled(state, { payload }) {
      state.checks = state.checks.includes(payload) ? state.checks.filter((id) => id !== payload) : [...state.checks, payload];
    },
    progressReset() { return emptyProgress; }
  }
});
const riskCheckerSlice = createSlice({
  name: "riskChecker",
  initialState: { latest: null },
  reducers: {
    riskResultRecorded(state, { payload }) { state.latest = payload; },
    riskResultCleared(state) { state.latest = null; }
  }
});
export const { missionCompleted, recoveryCheckToggled, progressReset } = missionsSlice.actions;
export const { riskResultRecorded, riskResultCleared } = riskCheckerSlice.actions;
export const selectAccuracy = (state) => {
  const { attempts } = state.missions;
  const total = attempts.reduce((sum, attempt) => sum + attempt.total, 0);
  return total ? Math.round(attempts.reduce((sum, attempt) => sum + attempt.correct, 0) / total * 100) : null;
};

function loadProgress(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (!saved || !Array.isArray(saved.completed) || !Array.isArray(saved.attempts)) return emptyProgress;
    return {
      completed: saved.completed,
      attempts: saved.attempts,
      activities: Array.isArray(saved.activities) ? saved.activities : [],
      checks: Array.isArray(saved.checks) ? saved.checks : []
    };
  } catch { return emptyProgress; }
}
export function createProgressStore(key) {
  return configureStore({
    reducer: { missions: missionsSlice.reducer, riskChecker: riskCheckerSlice.reducer },
    preloadedState: { missions: loadProgress(key), riskChecker: { latest: null } }
  });
}
