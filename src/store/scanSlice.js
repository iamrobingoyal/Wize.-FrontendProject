import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const scanSlice = createSlice({
  name: 'scans',
  initialState,
  reducers: {
    hydrateScanState(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addScanRecord(state, action) {
      state.items.unshift(action.payload);
    },
    renameScanLabel(state, action) {
      const { scanId, label } = action.payload;
      const target = state.items.find((item) => item.scanId === scanId);
      if (target) {
        target.label = label;
      }
    },
    deleteScanRecord(state, action) {
      const scanId = action.payload;
      state.items = state.items.filter((item) => item.scanId !== scanId);
    },
    clearScanRecords(state) {
      state.items = [];
    },
    resetScanState() {
      return { ...initialState };
    },
  },
});

export const {
  hydrateScanState,
  addScanRecord,
  renameScanLabel,
  deleteScanRecord,
  clearScanRecords,
  resetScanState,
} = scanSlice.actions;

export default scanSlice.reducer;
