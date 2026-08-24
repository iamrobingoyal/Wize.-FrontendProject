# Wize — Feature List

**Project:** Wize — Digital Financial Literacy & Payment Awareness Platform
**Current Scope:** Project Based Evaluation-I (Lectures 1–42) — see `wize-tech-stack.md` for stack constraints

---

## Core Features (Built for PBE-I)

These are achievable with HTML/CSS/JS + React basics, hooks, controlled forms, and React Router only.

1. **Landing / Home Page**
   Intro to Wize, value proposition, navigation to all modules. Semantic HTML + responsive CSS (Flexbox/Grid).

2. **Mock Authentication (Login / Signup)**
   Controlled form components, basic validation, fake auth state stored in `localStorage`. Gateway to protected routes.

3. **Protected Routes + Dashboard**
   Dashboard, Profile, and Progress pages accessible only when "logged in" — direct showcase of React Router's protected route pattern.

4. **404 / Not Found Page**
   Custom not-found page wired into the router.

5. **Payment Flow Simulator**
   Multi-step mock UPI transaction (amount → UPI ID → OTP → success). Uses `useState` for step control and `useEffect`/custom hook for a simulated processing/OTP timer.

6. **Scam / Red-Flag Assessment**
   Card-based assessment on identifying phishing messages, fake QR codes, fraudulent links. List rendering, conditional rendering, score tracking via `useState`. Framed as a self-assessment tool, not a game.

7. **Jargon Buster / Glossary**
   Searchable, filterable glossary of financial terms (UPI, IMPS, NEFT, CVV, 2FA, etc.) using a controlled search input + `useMemo` for filtering.

8. **Secure Habit Checklist**
   Interactive checklist (`useState` array) with a computed "safety rating" — good `useMemo` use case, presented as a compact status indicator rather than a game score.

9. **Progress Dashboard**
   Shows assessment results, completed modules, and safety rating — pulled from `localStorage` since no backend/global state yet.

10. **Custom Hooks**
    - `useLocalStorage` — persist auth state and progress across sessions
    - `useCountdown` — power the OTP/processing timer in the Payment Simulator

---

## Standout Features (To Make Wize Outstanding — Premium, Not Gamified)

No badges, streaks, points, or game-like mechanics — the goal is a polished, trustworthy fintech-grade product feel, not a rewards app. All achievable with local state, props, and React Router only.

1. **Personal Financial Awareness Summary**
   A clean, editorial-style dashboard panel summarizing quiz accuracy, checklist completion, and simulator usage in plain, professional language ("You've completed 3 of 5 modules") — data presented like a report, not a game meter.

2. **Regional Language / Simple-Language Toggle (Mock)**
   A UI toggle that switches key text between English and a simplified/regional-tone version (hardcoded text sets, no real i18n library needed). Signals accessibility awareness to evaluators — a detail most student projects skip.

3. **Accessibility-First Design**
   Large tap targets, high-contrast mode toggle, readable font scaling, ARIA labels. Directly ties back to "accessibility basics" from Lectures 1–6 — shows the fundamentals weren't forgotten. Also reads as premium, considered UX.

4. **"Before You Pay" Real-Time Guidance Panel**
   Inside the Payment Simulator, a contextual side panel that reacts (conditional rendering) to what step the user is on — e.g., surfaces "Never share your OTP" exactly when the OTP step appears, styled like a subtle advisory note rather than a warning banner.

5. **Dynamic Route-Based Module Pages**
   Instead of one hardcoded Glossary/Learn page, use dynamic routes (`/learn/:topicId`) driven by an array of topic objects — a clean, explicit demonstration of "dynamic routes, route params" from the course plan.

6. **Review & Explanation Mode**
   After the Scam Spotter assessment, let users revisit only the items they got wrong with a clear explanation — framed as a "review" like a professional certification test, not a replay/retry game loop.

7. **Empty/Loading/Error States Designed with Care**
   Thoughtful skeleton and empty states (e.g., "No activity yet — start with a module") instead of blank screens — restrained, well-typeset micro-copy is what separates a premium build from a bare-minimum one.

8. **Consistent Design System**
   A defined type scale, spacing scale, and a restrained color palette (1 primary + neutrals) applied consistently across every page/component — this single habit does more for a "premium" feel than any individual feature.

---

## Deferred Features (Unlock in Later Evaluations)

Noted here so they aren't attempted early, per the stack constraints file.

| Feature | Requires | Unlocks at |
|---|---|---|
| Global state for auth/progress (instead of localStorage) | Context API / Redux / Zustand | PBE-II |
| Live/toast notifications on actions | Toast/notification patterns | PBE-II |
| Real transaction/glossary data from an API | fetch/axios, REST integration | PBE-II |
| Search with debounce at scale | Debounce patterns | PBE-II |
| Unit/integration tests for components | Jest, React Testing Library | PBE-III |
| Code splitting / lazy loading for performance | Performance optimization topics | PBE-III |
| Live deployment | Vercel/Netlify, env config | PBE-III |
