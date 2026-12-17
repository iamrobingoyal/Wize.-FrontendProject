import { createSelector } from '@reduxjs/toolkit';
import { calculateModuleCompletion } from '../utils/progress.js';
import { getRecommendedContinuation } from '../utils/recommendations.js';

export const selectLearningState = (state) => state.learning;
export const selectScans = (state) => state.scans.items;
export const selectActivities = (state) => state.activity.items;

export const selectModuleCompletion = createSelector(
  [selectLearningState],
  (learning) => calculateModuleCompletion(learning)
);

export const selectCompletedLessonCount = createSelector(
  [selectLearningState],
  (learning) => learning.completedLessonIds.length
);

export const selectCompletedSimulationCount = createSelector(
  [selectLearningState],
  (learning) => learning.completedSimulations.length
);

export const selectRecentActivity = createSelector(
  [selectActivities],
  (items) => items.slice(0, 5)
);

export const selectRecommendedLearning = (userGoals = []) =>
  createSelector([selectLearningState], (learning) =>
    getRecommendedContinuation(learning, userGoals)
  );

export function filterAndSortScanHistory(
  scans,
  { search = '', category = 'all', sortOrder = 'newest' } = {}
) {
  const q = search.trim().toLowerCase();
  const filtered = scans.filter((item) => {
    const matchesCategory =
      category === 'all' ||
      item.detectedCategory === category ||
      (Array.isArray(item.detectedCategories) && item.detectedCategories.includes(category));

    if (!matchesCategory) return false;
    if (!q) return true;

    const labelMatch = (item.label || '').toLowerCase().includes(q);
    const catMatch = (item.detectedCategory || '').toLowerCase().includes(q);
    const summaryMatch = (item.riskSummary || '').toLowerCase().includes(q);
    return labelMatch || catMatch || summaryMatch;
  });

  return [...filtered].sort((a, b) => {
    const tA = new Date(a.date).getTime();
    const tB = new Date(b.date).getTime();
    return sortOrder === 'oldest' ? tA - tB : tB - tA;
  });
}
