# Wize — Digital Financial Safety Companion

> **Primary Tagline:** *Digital duniya. Ab bina darr ke.*  
> **Supporting Tagline:** *Digital duniya mein, aapke saath.*

Wize is a calm, accessible, editorial-style frontend web application built for the **Front End Engineering-II (`25CSE0203`)** academic course. It helps first-time digital payment users, elderly family members, students, and households understand digital payments, inspect suspicious messages, practise realistic fraud scenarios safely, and access official emergency help without fear or judgment.

---

## 1. Problem Statement & Target Audience

Many users adopt UPI, QR payments, and mobile banking before feeling confident about how payment authorization, OTPs, collect requests, and phishing links work. Existing educational portals often feel either overly technical or gamified with badges and streaks.

Wize addresses this by combining:
- **Guided digital literacy** (*Wize Academy* + 6 realistic fictional simulations)
- **Practical suspicious-message inspection** (*Wize Shield*)
- **Accessible text and voice Q&A** (*Wize Saathi*)
- **Always-public emergency action steps** (*Wize Help* — Helpline `1930` & `cybercrime.gov.in`)

**Target audience:** First-time digital payment users, people with limited digital literacy, elderly users, students, and families.

---

## 2. Implemented Features

- **Guest & Registered Homepages:** Guided entry (`Home.jsx`) tailored to guests vs. signed-in learners ("Namaste, [First Name]").
- **Wize Academy (`Seekhiye apni raftaar se.`):**
  - 7 complete modules (`Digital Payment Basics`, `Understanding UPI`, `PIN and OTP Safety`, `QR Code Safety`, `Recognising Online Fraud`, `Safe Online Transactions`, `What to Do After Fraud`).
  - Public guest preview + interactive 5-minute introductory demo (`/academy/demo`).
  - Search, category filtering, completion status filtering, and derived completion progress.
- **6 Interactive Practice Simulations:**
  1. Fictional UPI Payment Request (Decline / Verify / Approve outcomes)
  2. Suspicious SMS Phrase Inspector
  3. OTP & PIN Caller Conversation
  4. QR Code Marketplace Refund Trap
  5. Customer Support Impersonation (Branching Chat)
  6. Phishing Lookalike Website Preview (no real credential form)
- **Wize Shield (`Pehle samjho, phir bharosa karo.`):**
  - Rule-based local detector across 10 scam categories (urgency, OTP/PIN, fake KYC, collect requests, refund scams, QR traps, impersonation, suspicious links, fake prizes, remote-access apps) with English & Hinglish cues.
  - Strictly enforces 2 complimentary guest scans persisted in `localStorage` + cross-tab `storage` sync, prompting a friendly registration modal on the 3rd attempt while preserving pending input across authentication.
  - Unlimited local analyses for registered users with privacy-conscious metadata history (raw sensitive messages are not persisted by default).
- **Wize Saathi (`Aap poochiye, hum samjhayenge.`):**
  - Floating accessible drawer available across all routes.
  - Integrates a keyless public REST knowledge lookup (`fetch` + `AbortController` timeout + rate-limit/error handling + retry) paired with curated built-in safety guidance.
  - Browser `SpeechRecognition` / `webkitSpeechRecognition` voice input and `speechSynthesis` read-aloud playback with clean fallbacks.
- **Wize Help (`Ghabraiye mat, hum aapke saath hain.`):**
  - Always publicly accessible emergency guide with direct `tel:1930` call action and `https://cybercrime.gov.in` link.
- **My Wize Account (`/account`):**
  - Nested account overview, searchable/filterable/sortable/paginated scan history CRUD (rename labels, delete individual/all records), learning & activity history, profile settings, and learning reset confirmations.
- **Global Accessibility System:**
  - `90%`, `100%`, `110%`, `125%`, `150%` root `rem` font scaling, Light / Dark / System theme switching, Clear English / Hinglish copy toggle, reduced-motion preference, skip-to-content link, keyboard-accessible modals/tabs/menus, and ARIA live announcements.

---

## 3. Technology Stack & Syllabus Compliance (`25CSE0203`)

| Technology | Role in Wize | Syllabus Alignment |
| :--- | :--- | :--- |
| HTML5 & CSS3 | Semantic landmarks, CSS variables, Grid, Flexbox, responsive media queries | Yes |
| JavaScript ES6+ | Modular services, detection rules, async/await, Web Crypto demo auth | Yes |
| React JS (JSX) | Functional components, hooks (`useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, custom hooks), `React.lazy` & `Suspense`, `ErrorBoundary` | Yes |
| Vite | Development server and production bundle optimization | Yes |
| React Router DOM | Public, protected, guest, dynamic, and nested routing + 404 fallback | Yes |
| Context API | `AuthContext`, `AccessibilityContext`, `AssistantContext`, `ToastContext` | Yes |
| Redux Toolkit & React Redux | `learningSlice`, `scanSlice`, `activitySlice`, memoized derived selectors | Yes |
| Fetch API & Browser APIs | Public REST lookup, `localStorage`, `sessionStorage`, `SpeechRecognition`, `speechSynthesis` | Yes |
| Jest & React Testing Library | Unit, integration, and UI component tests with mocked APIs/speech | Yes |
| Vercel | Production static deployment with SPA route rewrites (`vercel.json`) | Yes |

> **Presentation library note:** `motion` (Framer Motion) is included for subtle, `prefers-reduced-motion`-aware scroll choreography and transitions. Icons and toasts remain lightweight custom inline SVGs and React ARIA live regions without external icon/toast dependencies.

---

## 4. Installation, Commands & Environment Configuration

### Prerequisites
- Node.js 18+ and npm 9+

### Setup
```bash
npm install
```

### Environment Variables
Copy `.env.example` to `.env` if you wish to customize the public knowledge REST base URL:
```env
VITE_PUBLIC_KNOWLEDGE_API_URL=https://en.wikipedia.org/api/rest_v1/page/summary
VITE_APP_NAME=Wize
```
> **Security Rule:** Never place private API keys or credentials inside `VITE_*` variables.

### Scripts
- `npm run dev` — Start Vite development server
- `npm run test` — Run Jest + React Testing Library test suite
- `npm run lint` — Run ESLint checks across the codebase
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run verify` — Run `npm test && npm run lint && npm run build`

---

## 5. Architecture Overview

### Routing Structure (`src/routes/AppRoutes.jsx`)
- **Public:** `/`, `/shield`, `/academy`, `/academy/demo`, `/help`, `*` (404)
- **Guest-only (`GuestRoute`):** `/login`, `/signup`
- **Protected (`ProtectedRoute`):** `/onboarding`, `/academy/:moduleId`, `/academy/:moduleId/lesson/:lessonId`, `/academy/:moduleId/simulation`, `/account`, `/account/history`, `/account/settings`

### State Partitioning
- **Context API:** Authentication session (`AuthContext`), global accessibility preferences (`AccessibilityContext`), floating Saathi panel state (`AssistantContext`), and live toast notifications (`ToastContext`).
- **Redux Toolkit:** Persistent learning progress (`learningSlice`), privacy-safe scan records (`scanSlice`), and activity log (`activitySlice`) hydrated per immutable `userId` on login and cleared cleanly on logout.
- **Local State:** Controlled form values, validation errors, search queries, modal/drawer open states, active simulation choices, and pagination page state.

### Syllabus Outcome Mapping (`CLO01`–`CLO06`)
- **CLO01 (Responsive & Accessible UI):** Mobile-first CSS Grid/Flexbox, dark/light themes, 90%–150% font scaling, keyboard focus management, skip link.
- **CLO02 (ES6+, Browser Storage & Browser APIs):** Versioned `storageService.js` with JSON recovery, cross-tab `storage` sync, `SpeechRecognition`, `speechSynthesis`.
- **CLO03 (React Components, Hooks & Protected Routing):** Custom hooks (`useAuth`, `useAccessibility`, `useDebounce`, `useSpeechRecognition`, `useSpeechSynthesis`), `ProtectedRoute` with validated redirect restoration.
- **CLO04 (Context API, Redux Toolkit & Reusable Architecture):** Clean separation of Auth/Accessibility Contexts from Redux learning/scan/activity slices and reusable simulation/UI components.
- **CLO05 (REST API Integration & CRUD):** `assistantService.js` Fetch + `AbortController` integration; My Wize scan history create, read, rename (update), and delete (CRUD) with search, filter, sort, and **accessible pagination** (chosen intentionally over infinite scrolling so keyboard and screen-reader users can reach the footer and navigate predictably).
- **CLO06 (Testing, Optimization & Deployment):** Jest + RTL unit/integration/UI suites, `React.lazy`/`Suspense` route splitting, `vercel.json` SPA routing.

---

## 6. Deployment on Vercel

1. Push the repository to GitHub (ensure `node_modules/`, `dist/`, `.env` remain excluded by `.gitignore`).
2. Import the repository in Vercel with framework preset **Vite**, build command `npm run build`, and output directory `dist`.
3. `vercel.json` includes `"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]` so refreshing nested routes such as `/academy/understanding-upi` or `/account/history` serves the SPA cleanly without server-side 404 errors.

---

## 7. Disclosures, Privacy & Known Limitations

1. **Academic Demonstration Authentication:** Accounts are stored locally in browser `localStorage` (`wize_v1_accounts`). Passwords are never saved in plaintext (derived via browser Web Crypto PBKDF2 with random salt when `crypto.subtle` is available, with a labeled demonstration fallback in unsupported test contexts). Browser-only authentication does not provide server-grade security.
2. **Browser-Local Guest Scan Limit:** The 2-scan guest limit in Wize Shield is enforced via `localStorage` (`wize_v1_guest_scans`) and synchronized across open tabs. Clearing browser storage or switching browsers/incognito sessions resets the local counter.
3. **External REST API Behavior:** Wize Saathi uses the keyless public Wikipedia REST Summary API (`fetch`) for optional concept context alongside Wize's curated local safety knowledge base. Because private LLM API keys cannot be safely hidden in a frontend-only app, Wize Saathi clearly labels local answers as *Built-in Wize Guidance* rather than pretending to be a proprietary LLM.
4. **Privacy Considerations:** Wize Shield warns users never to enter real OTPs, PINs, or account numbers. For signed-in users, scan history stores only metadata (category label, date, risk summary) rather than complete raw suspicious messages.
5. **Browser Speech APIs:** Voice recognition (`SpeechRecognition` / `webkitSpeechRecognition`) and speech synthesis availability vary by browser and OS; text input and visual guidance always remain available.

---

## 8. Third-Party Library Acknowledgments

- [React](https://react.dev/) & [React DOM](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/) & [React Redux](https://react-redux.js.org/)
- [Motion (Framer Motion)](https://motion.dev/)
- [Vite](https://vite.dev/)
- [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/)
- [Google Fonts](https://fonts.google.com/) (`Space Grotesk`, `Inter`, `Noto Sans Devanagari`)
