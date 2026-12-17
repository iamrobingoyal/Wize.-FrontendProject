import { SAFETY_KNOWLEDGE_BASE } from '../data/safetyKnowledge.js';
import { isSafeInternalPath } from '../utils/validation.js';

const DEFAULT_PUBLIC_API = 'https://en.wikipedia.org/api/rest_v1/page/summary';

const PUBLIC_API_BASE =
  typeof __WIZE_PUBLIC_API_URL__ !== 'undefined'
    ? __WIZE_PUBLIC_API_URL__
    : DEFAULT_PUBLIC_API;

const NAVIGATION_INTENTS = [
  {
    patterns: [/\bshield\b/i, /\bcheck\s+(?:a\s+)?message\b/i, /\bscan\b/i, /\bsuspicious\s+message\b/i],
    route: '/shield',
    label: 'Wize Shield',
    reply: 'Taking you to Wize Shield, where you can paste and inspect suspicious messages safely.',
  },
  {
    patterns: [/\bdemo\b/i, /\btry\s+demo\b/i, /\bintro\b/i],
    route: '/academy/demo',
    label: 'Free Intro Demo',
    reply: 'Opening the free 5-minute introductory safety demo in Wize Academy.',
  },
  {
    patterns: [/\bacademy\b/i, /\blearn\b/i, /\bmodules?\b/i, /\bsimulation\b/i, /\bcourse\b/i],
    route: '/academy',
    label: 'Wize Academy',
    reply: 'Taking you to Wize Academy to explore digital payment modules and simulations.',
  },
  {
    patterns: [/\bhelp\b/i, /\bemergency\b/i, /\b1930\b/i, /\bcybercrime\b/i, /\breport\b/i, /\bfraud\s+happened\b/i],
    route: '/help',
    label: 'Wize Emergency Help',
    reply: 'Opening Wize Help with emergency steps, Helpline 1930, and cybercrime.gov.in.',
  },
  {
    patterns: [/\bmy\s*wize\b/i, /\baccount\b/i, /\bhistory\b/i, /\bprofile\b/i, /\bsettings\b/i],
    route: '/account',
    label: 'My Wize Account',
    reply: 'Opening My Wize so you can review your saved progress, history, and preferences.',
  },
  {
    patterns: [/\bsign\s*up\b/i, /\bcreate\s+account\b/i, /\bregister\b/i],
    route: '/signup',
    label: 'Create Free Account',
    reply: 'Taking you to the free account signup page.',
  },
  {
    patterns: [/\blog\s*in\b/i, /\bsign\s*in\b/i],
    route: '/login',
    label: 'Sign In',
    reply: 'Taking you to the sign-in page.',
  },
  {
    patterns: [/\bhome\b/i, /\bstart\s+page\b/i],
    route: '/',
    label: 'Wize Home',
    reply: 'Returning to the Wize Home page.',
  },
];

export function detectNavigationCommand(query) {
  const text = String(query || '').trim();
  if (!text) return null;

  const hasNavVerb = /\b(open|go\s+to|take\s+me\s+to|navigate|show|visit|start)\b/i.test(text);
  const isShortCommand = text.split(/\s+/).length <= 4;

  if (!hasNavVerb && !isShortCommand) return null;

  for (const intent of NAVIGATION_INTENTS) {
    if (intent.patterns.some((re) => re.test(text))) {
      return intent;
    }
  }
  return null;
}

function findBestKnowledgeMatch(query) {
  const normalized = String(query || '').toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const entry of SAFETY_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return best;
}

export async function fetchPublicConceptReference(topic, { signal, timeoutMs = 2000 } = {}) {
  if (!topic) return { ok: false, reason: 'no_topic' };

  const controller = new AbortController();
  const onParentAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      controller.abort();
    } else {
      signal.addEventListener('abort', onParentAbort, { once: true });
    }
  }

  const timerId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const endpoint = `${PUBLIC_API_BASE.replace(/\/$/, '')}/${encodeURIComponent(topic)}`;
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (response.status === 429) {
      return { ok: false, reason: 'rate_limit' };
    }
    if (!response.ok) {
      return { ok: false, reason: 'http_error', status: response.status };
    }

    const data = await response.json();
    if (!data || typeof data.extract !== 'string' || !data.extract.trim()) {
      return { ok: false, reason: 'invalid_response' };
    }

    return {
      ok: true,
      title: data.title || topic,
      extract: data.extract.trim(),
      sourceUrl: data.content_urls?.desktop?.page || '',
    };
  } catch (error) {
    if (error?.name === 'AbortError') {
      return { ok: false, reason: 'timeout_or_aborted' };
    }
    return { ok: false, reason: 'network_error' };
  } finally {
    clearTimeout(timerId);
    if (signal) {
      signal.removeEventListener('abort', onParentAbort);
    }
  }
}

export async function askSaathi({ query, pageContext, signal }) {
  const trimmed = String(query || '').trim();
  if (!trimmed) {
    return {
      ok: false,
      error: 'Please enter or speak a question first.',
    };
  }

  // Guard against asking Saathi to process sensitive user credentials
  if (/\b\d{4,6}\b/.test(trimmed) && /\b(otp|pin|cvv|password)\b/i.test(trimmed)) {
    return {
      ok: true,
      sourceType: 'built_in_safety',
      sourceLabel: 'Built-in Wize Guidance',
      text:
        'Please do not share real OTPs, UPI PINs, passwords, or card numbers here. Never share these codes with anyone. If someone asked you for them, stop communicating and check Wize Help for next steps.',
      actionRoute: '/help',
      actionLabel: 'Open Emergency Help',
    };
  }

  // Direct voice/text navigation commands
  const navIntent = detectNavigationCommand(trimmed);
  if (navIntent) {
    return {
      ok: true,
      sourceType: 'guided_navigation',
      sourceLabel: 'Wize Guided Navigation',
      text: navIntent.reply,
      navigateTo: navIntent.route,
      actionRoute: navIntent.route,
      actionLabel: `Open ${navIntent.label}`,
    };
  }

  const matched = findBestKnowledgeMatch(trimmed);
  const contextFallbackRoute =
    pageContext?.section === 'help'
      ? '/help'
      : pageContext?.section === 'shield'
        ? '/shield'
        : '/academy';

  const baseAnswer = matched
    ? matched.answer
    : 'Stay calm and verify any unexpected payment or account alert independently using your official bank app. You can inspect suspicious messages in Wize Shield or explore step-by-step lessons in Wize Academy.';

  const actionRouteRaw = matched?.recommendedRoute || contextFallbackRoute;
  const actionRoute = isSafeInternalPath(actionRouteRaw) ? actionRouteRaw : '/academy';
  const actionLabel = matched?.recommendedLabel || 'Explore Wize Academy';

  const topicToLookup = matched?.wikiTopic || 'Digital_literacy';
  const external = await fetchPublicConceptReference(topicToLookup, { signal });

  if (external.ok) {
    return {
      ok: true,
      sourceType: 'public_rest_plus_guidance',
      sourceLabel: 'Built-in Wize Guidance + Public Reference (Wikipedia REST API)',
      text: baseAnswer,
      referenceTitle: external.title,
      referenceExtract: external.extract,
      referenceUrl: external.sourceUrl,
      actionRoute,
      actionLabel,
    };
  }

  return {
    ok: true,
    sourceType: 'built_in_fallback',
    sourceLabel: 'Built-in Wize Guidance (Offline/Fallback Mode)',
    apiNotice:
      external.reason === 'rate_limit'
        ? 'Public reference lookup is temporarily rate-limited; showing built-in Wize guidance.'
        : 'External reference lookup was unavailable; showing built-in Wize guidance.',
    text: baseAnswer,
    actionRoute,
    actionLabel,
  };
}
