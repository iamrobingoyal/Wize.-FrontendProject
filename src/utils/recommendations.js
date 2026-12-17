import { ACADEMY_MODULES } from '../data/modules.js';

export function getRecommendedContinuation(learningState, userGoals = []) {
  const completedLessonIds = Array.isArray(learningState?.completedLessonIds)
    ? learningState.completedLessonIds
    : [];
  const completedModuleIds = Array.isArray(learningState?.completedModuleIds)
    ? learningState.completedModuleIds
    : [];

  // 1. If the user has a lastVisitedLesson whose module is not yet completed, resume there
  const lastVisited = learningState?.lastVisitedLesson;
  if (lastVisited?.moduleId) {
    const mod = ACADEMY_MODULES.find((m) => m.id === lastVisited.moduleId);
    if (mod && !completedModuleIds.includes(mod.id)) {
      const nextLesson =
        mod.lessons.find((l) => !completedLessonIds.includes(l.id)) || mod.lessons[0];
      return {
        status: 'in_progress',
        module: mod,
        lesson: nextLesson,
        heading: 'Continue where you left off',
        ctaLabel: 'Continue Learning',
        route: `/academy/${mod.id}/lesson/${nextLesson.id}`,
      };
    }
  }

  // 2. If all modules are completed, offer a thoughtful review recommendation
  if (completedModuleIds.length === ACADEMY_MODULES.length) {
    const reviewModule = ACADEMY_MODULES[0];
    return {
      status: 'all_completed',
      module: reviewModule,
      lesson: reviewModule.lessons[0],
      heading: 'All modules completed — review key habits anytime',
      ctaLabel: 'Review Academy Modules',
      route: '/academy',
    };
  }

  // 3. Prioritize an incomplete module matching the user's onboarding goals
  if (Array.isArray(userGoals) && userGoals.length > 0) {
    const goalMatch = ACADEMY_MODULES.find(
      (mod) =>
        !completedModuleIds.includes(mod.id) &&
        mod.goalTags?.some((tag) => userGoals.includes(tag))
    );
    if (goalMatch) {
      const nextLesson =
        goalMatch.lessons.find((l) => !completedLessonIds.includes(l.id)) ||
        goalMatch.lessons[0];
      return {
        status: 'recommended',
        module: goalMatch,
        lesson: nextLesson,
        heading: 'Recommended for your goals',
        ctaLabel: completedLessonIds.length > 0 ? 'Continue Learning' : 'Start Recommended Module',
        route: `/academy/${goalMatch.id}/lesson/${nextLesson.id}`,
      };
    }
  }

  // 4. Default to the first incomplete module in order
  const firstIncomplete =
    ACADEMY_MODULES.find((mod) => !completedModuleIds.includes(mod.id)) || ACADEMY_MODULES[0];
  const nextLesson =
    firstIncomplete.lessons.find((l) => !completedLessonIds.includes(l.id)) ||
    firstIncomplete.lessons[0];

  return {
    status: completedLessonIds.length > 0 ? 'in_progress' : 'new_learner',
    module: firstIncomplete,
    lesson: nextLesson,
    heading:
      completedLessonIds.length > 0
        ? 'Jahan chhoda tha, wahin se shuru karein?'
        : 'Recommended starting module',
    ctaLabel: completedLessonIds.length > 0 ? 'Continue Learning' : 'Start First Lesson',
    route: `/academy/${firstIncomplete.id}/lesson/${nextLesson.id}`,
  };
}

export function getRecommendedModulesForUser(learningState, userGoals = [], recentScans = []) {
  const completedModuleIds = learningState?.completedModuleIds || [];
  const scanCategories = recentScans.flatMap((scan) => scan.detectedCategories || []);

  const scored = ACADEMY_MODULES.map((mod) => {
    let score = 0;
    if (!completedModuleIds.includes(mod.id)) score += 10;
    if (mod.goalTags?.some((tag) => userGoals.includes(tag))) score += 5;
    if (scanCategories.includes('qr_scam') && mod.id === 'qr-code-safety') score += 8;
    if (scanCategories.includes('otp_pin') && mod.id === 'pin-otp-safety') score += 8;
    if (scanCategories.includes('payment_request') && mod.id === 'understanding-upi') score += 8;
    if (scanCategories.includes('kyc') && mod.id === 'safe-online-transactions') score += 8;
    return { mod, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || a.mod.order - b.mod.order)
    .slice(0, 3)
    .map((entry) => entry.mod);
}
