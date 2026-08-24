# Wize — Tech Stack

**Project:** Wize — Digital Financial Literacy & Payment Awareness Platform
**Course:** Front End Engineering-II (25CSE0203)
**Scope:** Project Based Evaluation-I (Lectures 1–42)

## Allowed / Used Technologies

| Layer | Technology | Notes |
|---|---|---|
| Markup | HTML5 | Semantic tags, accessibility basics |
| Styling | CSS3 | Box Model, Flexbox, Grid, media queries, mobile-first responsive design |
| Scripting | JavaScript (ES6+) | let/const, arrow functions, destructuring, spread/rest, modules, promises, async/await, fetch API |
| Library | React | Component-based architecture, JSX, props, state, list rendering, conditional rendering |
| React Hooks | useState, useEffect, useRef, useMemo, useCallback | Core state & lifecycle management, custom hooks |
| Routing | React Router | Nested routes, dynamic routes, route params, protected routes, 404 page |
| Forms | Controlled Components | Login/signup, payment simulator steps, search/filter inputs |
| Persistence | Browser Storage (localStorage) | Mock auth state, quiz scores, progress tracking (no backend/global state library yet) |
| Tooling | Vite (or CRA), VS Code, Git/GitHub | Project setup and version control |

## Explicitly Out of Scope (for this evaluation)

- Context API / Redux / Zustand (global state)
- Testing (Jest, React Testing Library)
- Performance optimization topics (memoization patterns beyond useMemo/useCallback, lazy loading, code splitting)
- Deployment (Vercel/Netlify) and environment configs
- Backend / REST API integration (comes later — Lectures 67–72)

## Core React Concepts Being Demonstrated

- Component-based architecture & JSX
- Props & state
- List rendering & conditional rendering
- Custom hooks (e.g. `useLocalStorage`, `useCountdown`)
- Lifting state up & prop drilling basics
- Controlled forms & validation
- React Router: dynamic routes, protected routes, 404 handling

## Evaluation-wise Stack Constraints (Course Plan Reference)

This table tracks what's unlocked at each Project Based Evaluation stage, so this file stays valid as the project progresses.

| Evaluation | Lectures Covered | Newly Unlocked Stack/Topics |
|---|---|---|
| **PBE-I (current)** | 1–42 | HTML5, CSS3, JS (ES6+), React basics, JSX, props/state, hooks (useState/useEffect/useRef/useMemo/useCallback), controlled forms, React Router (dynamic/protected routes, 404) |
| **PBE-II** | 43–72 | Multi-page SPA layout, Context API, Redux Toolkit / Zustand (global state), async state & loading/error handling, reusable form/validation patterns, modals/tabs/dropdowns/toast notifications, search/filter/sort, REST API integration (fetch/axios), pagination, infinite scroll, debounce, CRUD workflows, third-party APIs |
| **PBE-III (Final Capstone)** | 73–90 | Testing (Jest, React Testing Library — unit/integration/UI tests), performance optimization (memoization, lazy loading, code splitting), production best practices, build & deployment workflow, environment variables/config, deployment on Vercel/Netlify, code review & debugging polish |

**Rule of thumb:** don't reach for a tool/topic from a later evaluation stage until that stage is actually reached — each phase is meant to be built using only what's been unlocked so far.
