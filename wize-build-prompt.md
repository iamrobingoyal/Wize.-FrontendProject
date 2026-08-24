# Wize — Build Prompt (for use with SPEC.md, tech-stack.md, features.md, design-system.md)

Copy the text below into your vibe-coding tool. Attach/paste `Wize_SPEC.md`,
`wize-tech-stack.md`, `wize-features.md`, and `wize-design-system.md`
alongside it (or paste their contents in if the tool can't accept files).

---

## PROMPT

You are helping me build **Wize**, a frontend college evaluation project —
a digital platform that teaches users to understand and use digital
financial services safely: simplifying payment concepts, building
financial awareness, and promoting secure, confident, responsible digital
transactions through an accessible, interactive experience.

I've attached four reference files. Read all of them before writing any
code, and follow them strictly:

- **`Wize_SPEC.md`** — full product spec: goals, non-goals, users, core
  feature modules (M1–M6), data shape, milestones, success criteria.
- **`wize-tech-stack.md`** — the exact tech stack allowed right now, plus
  what's explicitly out of scope until later evaluation phases.
- **`wize-features.md`** — the full feature list, split into core
  features (build now) and standout/premium features (differentiators).
- **`wize-design-system.md`** — the UI/UX system: color palette,
  typography, spacing, component styles, and motion guidelines.

### Hard constraints (do not violate these)

1. **Stack limit:** Use only HTML5, CSS3, JavaScript (ES6+), React
   (components, JSX, props, state, `useState`/`useEffect`/`useRef`/
   `useMemo`/`useCallback`, custom hooks), controlled forms, and React
   Router (dynamic routes, protected routes, 404 page). Use `localStorage`
   for persistence.
2. **Do NOT use:** Context API, Redux, Zustand, any global state library,
   any backend/API calls, any testing library, or any deployment
   tooling/config. These are explicitly out of scope for this phase —
   see the Non-goals section of `Wize_SPEC.md`.
3. **No gamification.** No points, badges, streaks, levels, or
   game-like mechanics anywhere. Progress and results should read like a
   calm, professional report — not a rewards system. See the "Premium,
   Not Gamified" guidance in `wize-features.md` and `wize-design-system.md`.
4. **Design system is mandatory, not a suggestion.** Follow the exact
   color palette, type scale, spacing scale, and component patterns in
   `wize-design-system.md`. Do not invent a different visual style. The
   result should feel like a premium, trustworthy fintech product —
   restrained color, generous whitespace, confident typography, glass-panel
   data cards, muted accent tints for status (safe/advisory/risk).
5. **GSAP is allowed** for motion (entrance fades, hover lifts, route
   transitions, animated counters) — keep all motion controlled and
   subtle per the Motion section of the design system file. Don't use any
   other animation library unless I ask.

### What to build

Implement the Core Features from `Wize_SPEC.md` / `wize-features.md`,
in this order:

1. Project setup (Vite + React + React Router), folder structure, routing
   skeleton, and the design system applied globally (colors, type scale,
   spacing as CSS variables or a shared stylesheet).
2. Home / landing page.
3. Mock Auth (Login/Signup) with controlled forms + validation, session
   state in `localStorage`, and Protected Route wrapper.
4. Dashboard (protected) showing the Progress Summary.
5. Payment Flow Simulator (multi-step, with OTP countdown custom hook and
   contextual guidance panel).
6. Scam/Red-Flag Assessment with a Review Mode for incorrect answers.
7. Glossary with dynamic routes (`/learn/:topicId`) and search/filter.
8. Secure Habit Checklist with computed safety rating.
9. 404 page.

### How to work

- Build incrementally, one feature module at a time, and briefly explain
  what you built and which hooks/patterns from the allowed stack you used.
- If something I ask for would require a tool outside the allowed stack
  (e.g. I accidentally ask for an API call or global state), flag it and
  suggest the closest alternative that stays within scope.
- Keep components modular and reusable — this should look like
  production-quality frontend code, not a single giant file.
- Ask me before adding any dependency that isn't already named in
  `wize-tech-stack.md` or this prompt.

Start with step 1 (project setup + design system foundation), then wait
for me to confirm before moving to the next feature.
