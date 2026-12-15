# Wize — a little pause can make a big difference

Wize is a digital payment safety learning app, rebuilt from the supplied Wize project for Front End Engineering-II. Its problem: fraudsters use urgency, impersonation and confusing payment requests to make people act before checking. Its solution: help people inspect suspicious messages, learn patterns, practise decisions in fictional scenarios, and find next steps after an incident.

## Run locally

Requires Node.js 22 or later. From this directory:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. `npm run verify` runs Jest and React Testing Library, Oxlint and the production build. `npm run preview` serves the production build after `npm run build`.

## Features and limitations

- **Message check:** local explainable rules show matching phrases and a weighted signal score. These include selected KYC pressure, digital-arrest, app-installation, task-deposit and QR-refund phrases in English plus limited Hindi and Hinglish patterns. They do not understand language generally; even a safe warning can trigger a match. A low score does not establish safety. Do not enter PINs, OTPs, account numbers or other private details. Message text is not sent to the advisory API or saved.
- **Practice:** six fictional missions give feedback and record unique completion and first-attempt accuracy on this browser. No payments occur. Lessons and the scam-pattern library provide context.
- **Recovery:** context-specific starting points, a checklist, and links to India's cybercrime portal and helpline. Follow official advice; outcomes are not guaranteed.
- **CyberDost updates:** `/resources/updates` displays recent videos from [CyberDost I4C](https://www.youtube.com/channel/UCwNX6q3b_9mtKldvGoZZ7Gw), the Indian Cyber Crime Coordination Centre's cyber-safety awareness initiative. YouTube's public Atom feed is converted to JSON by RSS2JSON; the feed needs internet access, may be delayed or rate-limited, and is not an exhaustive feed of official scam alerts. Videos can include general safety and events. Search and the suggested topic buttons apply only to the returned items; results are keyword matches, not a classification of videos.
- **Local profile:** name and email are stored on this browser to distinguish progress. There is no server, password, secure account, or identity verification. Anyone with access to this browser can open a profile by entering the same email; do not store sensitive data here. Storage may be cleared by the browser. Older profiles created with a generated ID may not map to the new email-based ID.

## Architecture

React functional components and JSX compose pages and shared components. React Router provides dynamic routes (`/practice/:scenarioId` and `/learn/:topicId`) and nested routing (`/resources/updates`). Context provides local profile and display preferences; Redux Toolkit owns practice progress and the current checker result. `useState` controls forms, `useEffect` manages network and subscriptions, `useMemo` derives filtered results, `useCallback` handles refresh, and `useRef` supports the display menu. The fetch service uses async/await, checks HTTP errors and cancels requests on unmount. Vite builds route-level lazy-loaded chunks.

## Deployment and submission

`vercel.json` and `netlify.toml` configure SPA fallbacks. Connect the repository to a hosting provider, deploy the `dist` build, and check nested routes on the real host. `.github/workflows/verify.yml` runs verification on pushes and pull requests. The team must create/use its own GitHub repository, record real contributions and commits, and confirm the deployment. No invented semester history or marks are provided.

The production dependency audit reported zero vulnerabilities at the time of development. The development-only Jest dependency tree reports moderate advisories; review `npm audit` before submission.

See [EVALUATION-GUIDE.md](EVALUATION-GUIDE.md) for a demo script and viva preparation.
