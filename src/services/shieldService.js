import { DETECTION_RULES } from '../data/detectionRules.js';
import {
  getGuestScanState,
  saveGuestScanState,
} from './storageService.js';

export const MAX_SHIELD_MESSAGE_LENGTH = 1500;
export const MAX_GUEST_SCANS = 2;

export function validateShieldInput(rawText) {
  if (typeof rawText !== 'string' || rawText.trim().length === 0) {
    return {
      ok: false,
      error: 'Please paste or type a message before analysing.',
    };
  }
  if (rawText.length > MAX_SHIELD_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: `Message is too long. Please limit input to ${MAX_SHIELD_MESSAGE_LENGTH} characters.`,
    };
  }
  return { ok: true, text: rawText.trim() };
}

export function analyzeMessageText(rawText) {
  const validation = validateShieldInput(rawText);
  if (!validation.ok) {
    return validation;
  }

  const text = validation.text;
  const riskIndicators = [];
  const phraseSet = new Set();
  const moduleIdSet = new Set();
  const simulationIdSet = new Set();
  let totalWeight = 0;

  for (const rule of DETECTION_RULES) {
    const matchedPhrases = [];
    for (const pattern of rule.patterns) {
      const globalPattern = new RegExp(
        pattern.source,
        pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`
      );
      const matches = text.match(globalPattern);
      if (matches) {
        for (const match of matches) {
          const clean = match.trim();
          if (clean && !matchedPhrases.includes(clean)) {
            matchedPhrases.push(clean);
            phraseSet.add(clean);
          }
        }
      }
    }

    if (matchedPhrases.length > 0) {
      totalWeight += rule.urgencyWeight;
      moduleIdSet.add(rule.relatedModuleId);
      if (rule.relatedSimulationId) {
        simulationIdSet.add(rule.relatedSimulationId);
      }
      riskIndicators.push({
        categoryId: rule.categoryId,
        categoryLabel: rule.categoryLabel,
        explanation: rule.explanation,
        action: rule.action,
        matchedPhrases,
      });
    }
  }

  let statusLevel = 'clear';
  let resultLabel = 'No known indicators detected';
  let summary =
    'Our rule-based check did not spot common warning phrases. This does not guarantee the message is safe — always verify unexpected requests independently.';

  if (riskIndicators.length >= 2 || totalWeight >= 3) {
    statusLevel = 'high';
    resultLabel = 'Multiple suspicious indicators found';
    summary = `Detected ${riskIndicators.length} warning pattern${riskIndicators.length > 1 ? 's' : ''} commonly used in digital payment or impersonation scams. Pause before taking any action.`;
  } else if (riskIndicators.length === 1) {
    statusLevel = 'caution';
    resultLabel = 'Some suspicious indicators found';
    summary =
      'Detected a potential warning pattern. Avoid clicking links, scanning QR codes, or sharing details until you verify independently.';
  }

  const detectedCategories = riskIndicators.map((item) => item.categoryId);
  const recommendedActions =
    riskIndicators.length > 0
      ? riskIndicators.map((item) => item.action)
      : [
          'Confirm the sender through an official app or known phone number before replying.',
          'Never share OTPs, PINs, or personal banking details over messages.',
        ];

  const relatedModuleIds =
    moduleIdSet.size > 0 ? Array.from(moduleIdSet) : ['digital-payment-basics'];
  const relatedSimulationIds = Array.from(simulationIdSet);

  const suggestEmergencyHelp =
    detectedCategories.includes('otp_pin') ||
    detectedCategories.includes('remote_access') ||
    statusLevel === 'high';

  return {
    ok: true,
    result: {
      scanId: `scn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      analyzedAt: new Date().toISOString(),
      statusLevel,
      resultLabel,
      summary,
      riskIndicators,
      detectedCategories,
      highlightedPhrases: Array.from(phraseSet),
      recommendedActions,
      relatedModuleIds,
      relatedSimulationIds,
      suggestEmergencyHelp,
    },
  };
}

export function buildPrivacyScanRecord(analysisResult, customLabel = '') {
  const primaryCategory =
    analysisResult.riskIndicators[0]?.categoryLabel || 'General Message Check';
  return {
    scanId: analysisResult.scanId,
    date: analysisResult.analyzedAt,
    detectedCategory: primaryCategory,
    detectedCategories: analysisResult.detectedCategories,
    statusLevel: analysisResult.statusLevel,
    riskSummary: analysisResult.resultLabel,
    indicatorCount: analysisResult.riskIndicators.length,
    label: customLabel.trim() || `${primaryCategory} Check`,
  };
}

export function getGuestQuotaStatus() {
  const state = getGuestScanState();
  return {
    used: state.count,
    remaining: Math.max(0, MAX_GUEST_SCANS - state.count),
    limit: MAX_GUEST_SCANS,
    results: state.results,
    limitReached: state.count >= MAX_GUEST_SCANS,
  };
}

export function recordGuestSuccessfulScan(analysisResult, excerptText = '') {
  const current = getGuestScanState();
  if (current.count >= MAX_GUEST_SCANS) {
    return {
      ok: false,
      limitReached: true,
      quota: getGuestQuotaStatus(),
    };
  }

  const nextCount = current.count + 1;
  const compactResult = {
    ...analysisResult,
    // Store only a short redacted preview for guest session recall, not full raw messages
    previewSnippet: excerptText.slice(0, 80) + (excerptText.length > 80 ? '...' : ''),
  };

  const nextState = {
    count: nextCount,
    results: [compactResult, ...current.results].slice(0, MAX_GUEST_SCANS),
  };

  saveGuestScanState(nextState);
  return {
    ok: true,
    limitReached: false,
    quota: getGuestQuotaStatus(),
  };
}
