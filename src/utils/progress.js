import { ACADEMY_MODULES } from '../data/modules.js';

export function calculateModuleCompletion(learningState) {
  const totalModules = ACADEMY_MODULES.length;
  const completedIds = Array.isArray(learningState?.completedModuleIds)
    ? learningState.completedModuleIds
    : [];
  const validCompleted = completedIds.filter((id) =>
    ACADEMY_MODULES.some((mod) => mod.id === id)
  );
  const completedCount = validCompleted.length;
  const percentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

  return {
    completedCount,
    totalModules,
    percentage,
    allCompleted: totalModules > 0 && completedCount === totalModules,
  };
}

export function getModuleProgress(moduleObj, completedLessonIds = []) {
  const totalLessons = moduleObj?.lessons?.length || 0;
  if (totalLessons === 0) return { completedLessons: 0, totalLessons: 0, isCompleted: false };

  const completedLessons = moduleObj.lessons.filter((lesson) =>
    completedLessonIds.includes(lesson.id)
  ).length;

  return {
    completedLessons,
    totalLessons,
    isCompleted: completedLessons === totalLessons,
  };
}
