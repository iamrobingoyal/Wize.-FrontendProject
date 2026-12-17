import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  completedLessonIds: [],
  completedModuleIds: [],
  completedSimulations: [],
  lastVisitedLesson: null,
  lastActivityAt: null,
  assessmentOutcomes: {},
};

const learningSlice = createSlice({
  name: 'learning',
  initialState,
  reducers: {
    hydrateLearningState(state, action) {
      const payload = action.payload || {};
      state.completedLessonIds = Array.isArray(payload.completedLessonIds)
        ? payload.completedLessonIds
        : [];
      state.completedModuleIds = Array.isArray(payload.completedModuleIds)
        ? payload.completedModuleIds
        : [];
      state.completedSimulations = Array.isArray(payload.completedSimulations)
        ? payload.completedSimulations
        : [];
      state.lastVisitedLesson = payload.lastVisitedLesson || null;
      state.lastActivityAt = payload.lastActivityAt || null;
      state.assessmentOutcomes =
        payload.assessmentOutcomes && typeof payload.assessmentOutcomes === 'object'
          ? payload.assessmentOutcomes
          : {};
    },
    markLessonVisited(state, action) {
      const { moduleId, lessonId } = action.payload;
      state.lastVisitedLesson = { moduleId, lessonId };
      state.lastActivityAt = new Date().toISOString();
    },
    completeLesson(state, action) {
      const { moduleId, lessonId, moduleLessonIds = [], assessmentOutcome } = action.payload;
      if (!state.completedLessonIds.includes(lessonId)) {
        state.completedLessonIds.push(lessonId);
      }
      if (assessmentOutcome) {
        state.assessmentOutcomes[lessonId] = assessmentOutcome;
      }
      if (
        moduleLessonIds.length > 0 &&
        moduleLessonIds.every((id) => state.completedLessonIds.includes(id)) &&
        !state.completedModuleIds.includes(moduleId)
      ) {
        state.completedModuleIds.push(moduleId);
      }
      state.lastVisitedLesson = { moduleId, lessonId };
      state.lastActivityAt = new Date().toISOString();
    },
    completeSimulation(state, action) {
      const { simulationId, outcome } = action.payload;
      if (!state.completedSimulations.includes(simulationId)) {
        state.completedSimulations.push(simulationId);
      }
      if (outcome) {
        state.assessmentOutcomes[simulationId] = outcome;
      }
      state.lastActivityAt = new Date().toISOString();
    },
    resetLearningState() {
      return { ...initialState };
    },
  },
});

export const {
  hydrateLearningState,
  markLessonVisited,
  completeLesson,
  completeSimulation,
  resetLearningState,
} = learningSlice.actions;

export default learningSlice.reducer;
