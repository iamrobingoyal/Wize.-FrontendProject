import { configureStore } from '@reduxjs/toolkit';
import learningReducer from './learningSlice.js';
import scanReducer from './scanSlice.js';
import activityReducer from './activitySlice.js';

export function createWizeStore() {
  return configureStore({
    reducer: {
      learning: learningReducer,
      scans: scanReducer,
      activity: activityReducer,
    },
  });
}

export const store = createWizeStore();
