# SPEC — `Wize`

A frontend-first digital platform that teaches users to understand and
use digital financial services safely — simplifying payment concepts,
building financial awareness, and promoting secure, confident,
responsible digital transactions through an accessible, interactive
experience.

Built to solve the real-world problem of low digital-payment literacy
and rising payment-related fraud among first-time and casual users of
UPI/digital payments.

------------------------------------------------------------------------

## 1. Goal

Give any user — regardless of prior financial knowledge — a guided,
interactive way to learn how digital payments work, practice using them
in a safe simulated environment, and recognize fraud before it costs
them money.

------------------------------------------------------------------------

## 2. Non-goals

Do not build these in the current evaluation scope (PBE-I).

-   No real payment gateway or real money movement
-   No backend / real API (course plan introduces this at PBE-II)
-   No global state library (Context API/Redux/Zustand — unlocked at PBE-II)
-   No authentication against a real server (mock auth only, via `localStorage`)
-   No testing suite (unlocked at PBE-III)
-   No deployment pipeline (unlocked at PBE-III)
-   No native mobile app
-   No gamification (badges/points/streaks) — premium, editorial product feel instead

------------------------------------------------------------------------

## 3. Problem Statement

Current issues:

-   Many users don't understand digital payment terms (UPI, IMPS, NEFT, CVV, 2FA).
-   First-time users are anxious/unsure about making digital payments correctly.
-   Phishing links, fake QR codes, and OTP scams are common and hard to spot.
-   There's no safe space to "practice" a digital transaction before doing it for real.
-   Financial literacy content online is often dense, text-heavy, and not interactive.

------------------------------------------------------------------------

## 4. Users

### Guest / New User

-   Browse Home
-   View Glossary
-   Take Scam Awareness Assessment (limited/preview)

### Registered User (mock auth)

-   Login / Signup
-   Digital Dashboard
-   Payment Flow Simulator
-   Scam / Red-Flag Assessment (full, with review mode)
-   Secure Habit Checklist
-   Progress Summary (stored locally)

------------------------------------------------------------------------

## 5. Core Features

### M1 — Mock Authentication

-   Login / Signup via controlled forms
-   Form validation (required fields, email format, password rules)
-   Session state persisted via `localStorage`
-   Protected routes gate access to Dashboard/Simulator/Progress

Done when: A user can sign up, log in, and reach protected pages; an
unauthenticated user is redirected away from them.

------------------------------------------------------------------------

### M2 — Payment Flow Simulator

Workflow

User ↓ Enters amount ↓ Enters UPI ID ↓ OTP step (simulated) ↓ Success screen

Rules

-   Each step validated before proceeding (controlled inputs)
-   OTP step includes a countdown timer (custom hook)
-   Contextual guidance panel changes per step (e.g. "Never share your OTP" appears only on the OTP step)

Done when: A user can complete a full mock transaction end-to-end and
see a clear success confirmation.

------------------------------------------------------------------------

### M3 — Scam / Red-Flag Assessment

-   Series of realistic scenario cards (fake SMS, fake QR, phishing link, etc.)
-   User selects "safe" or "risky" per scenario
-   Result screen with accuracy summary
-   Review mode: revisit only incorrect answers with explanation

Done when: A user completes the assessment and can review what they
got wrong and why.

------------------------------------------------------------------------

### M4 — Glossary / Learn Modules

-   Dynamic route per topic (`/learn/:topicId`)
-   Searchable/filterable list of financial terms
-   Each topic page: plain-language definition + short real-world example

Done when: A user can search, filter, and open any glossary topic via
its own route.

------------------------------------------------------------------------

### M5 — Secure Habit Checklist

-   List of safe-usage habits (e.g. "Verify UPI ID before paying")
-   Interactive checkboxes (`useState` array)
-   Computed safety rating (`useMemo`) shown as a compact status indicator

Done when: A user can check off habits and see an updated safety
rating in real time.

------------------------------------------------------------------------

### M6 — Progress Summary (Dashboard)

Show, pulled from `localStorage`:

-   Assessment accuracy
-   Modules completed
-   Checklist safety rating
-   Simulator completion status

Done when: A logged-in user sees an accurate, up-to-date personal
summary on the Dashboard.

------------------------------------------------------------------------

## 6. Data Shape (local state / `localStorage`, no backend yet)

### User (mock)

-   id
-   name
-   email
-   password (mock — not for production use)

### Progress

-   userId
-   assessmentScore
-   assessmentAnswers (per-question correct/incorrect)
-   modulesCompleted (list of topicIds)
-   checklistState (list of checked habit ids)
-   simulatorCompleted (boolean)

### Glossary Topic

-   id
-   term
-   definition
-   example

### Assessment Scenario

-   id
-   scenarioText
-   isRisky (boolean)
-   explanation

------------------------------------------------------------------------

## 7. Tech Stack

Frontend (current scope — PBE-I, Lectures 1–42)

-   HTML5 / CSS3
-   JavaScript (ES6+)
-   React (components, hooks: useState/useEffect/useRef/useMemo/useCallback)
-   React Router (dynamic routes, protected routes, 404 page)
-   Controlled forms
-   `localStorage` for persistence (no backend yet)

Animation

-   GSAP (optional, for premium motion — entrance fades, hover states, route transitions)

Planned for later phases (see course-plan-based rollout below)

-   Context API / Redux Toolkit / Zustand — PBE-II
-   REST API integration (fetch/axios) — PBE-II
-   Testing (Jest, React Testing Library) — PBE-III
-   Deployment (Vercel/Netlify) — PBE-III

------------------------------------------------------------------------

## 8. Future Enhancements (Beyond Current Course Scope)

### Real Backend + Auth

Replace mock auth/localStorage with a real API and database once
backend topics are introduced.

### Real Glossary/Content API

Serve glossary and scenario content from a CMS/API instead of static
arrays.

### Adaptive Assessment

Adjust scenario difficulty based on prior user accuracy.

### Multi-language Content

Real i18n instead of the mocked language toggle.

------------------------------------------------------------------------

## 9. Milestones (Aligned to Course Plan)

### PBE-I (current) — Lectures 1–42

-   Mock Auth + Protected Routes
-   Payment Flow Simulator
-   Scam/Red-Flag Assessment + Review Mode
-   Glossary with dynamic routes
-   Secure Habit Checklist
-   Progress Summary Dashboard
-   404 page

### PBE-II — Lectures 43–72

-   Global state (Context API or Redux/Zustand) replacing prop drilling
-   Real API integration for glossary/scenario content
-   Reusable modal/tab/dropdown/toast components
-   Search/filter/sort refinements, pagination if needed

### PBE-III (Final Capstone) — Lectures 73–90

-   Unit/integration tests for core components
-   Performance optimization (lazy loading, code splitting)
-   Production build + deployment (Vercel/Netlify)
-   Final polish, code review, debugging

------------------------------------------------------------------------

## 10. Code Conventions

-   Modular component/folder structure
-   Consistent design system (see `wize-design-system.md`): type scale,
    spacing scale, restrained color palette
-   Controlled forms with validation
-   Protected-route pattern for gated pages
-   Accessible markup (semantic HTML, ARIA labels, sufficient contrast)
-   No global state until PBE-II — local state + props only for now

------------------------------------------------------------------------

## 11. Success Criteria

-   A new user can understand core digital payment terms without prior knowledge.
-   A user can complete a full mock transaction confidently, start to finish.
-   A user can correctly identify common scam patterns after using the assessment.
-   The UI reads as a premium, trustworthy fintech product — not a gamified app.
-   The project stays fully within the allowed stack for its current evaluation phase.
