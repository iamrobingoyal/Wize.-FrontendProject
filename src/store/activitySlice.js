import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const activitySlice = createSlice({
  name: 'activity',
  initialState,
  reducers: {
    hydrateActivityState(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addActivityRecord(state, action) {
      state.items.unshift({
        id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        ...action.payload,
      });
      if (state.items.length > 100) {
        state.items = state.items.slice(0, 100);
      }
    },
    clearActivityRecords(state) {
      state.items = [];
    },
    resetActivityState() {
      return { ...initialState };
    },
  },
});

export const {
  hydrateActivityState,
  addActivityRecord,
  clearActivityRecords,
  resetActivityState,
} = activitySlice.actions;

export default activitySlice.reducer;
