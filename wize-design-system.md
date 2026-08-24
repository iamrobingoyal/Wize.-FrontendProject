# Wize — UI/UX Design System

**Direction:** Premium, editorial, trustworthy fintech feel — restrained color, confident type, glass-panel data cards, muted photographic backdrops. No gamification, no bright/playful UI.
**Inspiration reference:** dark-navbar wealth-platform aesthetic (numbered feature lists, blurred glass cards, soft accent-tinted panels) — adapted for Wize's own identity, not copied.

---

## 1. Color Palette

Keep it to one neutral scale + one accent + a couple of semantic tints. Avoid multi-color playfulness.

| Role | Color | Hex | Usage |
|---|---|---|---|
| Background (primary) | Off-white | `#FAFAF9` | Main page background |
| Background (dark) | Near-black | `#0D0D0D` | Navbar, footer, dark section blocks |
| Surface | White | `#FFFFFF` | Cards, panels |
| Text (primary) | Ink black | `#111111` | Headings, primary text |
| Text (secondary) | Warm gray | `#6B6B6B` | Body copy, descriptions |
| Text (muted) | Light gray | `#A3A3A3` | Placeholder, disabled, captions |
| Border / divider | Hairline gray | `#E5E5E3` | Card borders, dividers |
| Accent (primary) | Deep emerald | `#1F5C4A` | CTAs, links, active states — signals "trust/finance" without being loud |
| Accent (soft) | Sage tint | `#E8EFE9` | Highlighted sections, hover backgrounds |
| Success | Muted green | `#2E7D5B` | Safe/verified indicators |
| Warning | Muted amber | `#B8863B` | Caution/advisory notes (e.g. OTP warnings) |
| Danger | Muted red | `#A6483C` | Scam/fraud flags — desaturated, not alarm-red |

**Rule:** never use more than one saturated accent color per screen. Everything else is neutral + tint.

---

## 2. Typography

| Role | Font Style | Notes |
|---|---|---|
| Display / Hero | Large serif or high-contrast sans (e.g. "Fraunces", "Newsreader", or "Söhne"/"General Sans" if sans-only) | Big, confident, generous line-height — used sparingly, only for hero headlines |
| Headings (H1–H3) | Clean grotesk sans (e.g. "Inter", "General Sans", "Manrope") | Medium/Semibold weight, tight tracking |
| Body | Same grotesk family, Regular weight | 16–18px base, 1.6 line-height for readability |
| Labels / Eyebrow text | Same grotesk, uppercase, small size (11–12px), letter-spacing +0.08em | Used above headings like "WEALTH INTELLIGENCE" style tags |
| Numeric / Data | Tabular-figure sans or monospace (e.g. "IBM Plex Mono") for amounts | Gives a precise, financial-data feel to numbers |

**Type scale (px):** 12 / 14 / 16 / 18 / 24 / 32 / 48 / 64 — pick from this scale only, no arbitrary sizes.

---

## 3. Layout & Spacing

- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px — all margins/paddings snap to this scale.
- **Grid:** 12-column responsive grid, generous gutters (24–32px desktop).
- **Section rhythm:** large vertical breathing room between sections (80–120px desktop) — premium feel comes from whitespace, not density.
- **Max content width:** ~1200–1280px, centered, with padding on smaller screens.

---

## 4. Core Components

### Navbar
- Dark background (`#0D0D0D`), white/off-white text.
- Logo left, nav links center or left-aligned, actions (language toggle, CTA button) right.
- CTA button: pill-shaped, high contrast (white on black or accent on white).

### Hero Section
- Light background, large centered or left-aligned headline using Display font.
- Small uppercase "eyebrow" label above headline (e.g. "FINANCIAL CLARITY").
- Optional muted photographic or abstract textured background behind content — desaturated, not distracting.

### Numbered Feature List
- `[1] [2] [3]` style numbering in muted gray, monospace or tabular font.
- Bold short title + 1–2 line muted description underneath each.
- Paired with a glass/data-style visual card below or beside each item.

### Glass Data Cards
- Semi-transparent surface (`rgba(255,255,255,0.6)` over a soft background), subtle `backdrop-filter: blur()`.
- Rounded corners (12–16px radius), soft 1px hairline border.
- Contains a mini data readout: label, big number, small trend/status indicator.
- Use accent-tinted variants (sage/emerald for "safe," amber for "advisory," muted red for "risk flag") — this maps directly to Wize's safety/scam-awareness features.

### Buttons
- Primary: solid deep emerald, white text, pill or 8px radius.
- Secondary: outline/hairline border, dark text, transparent background.
- Ghost/ text-link style for tertiary actions.

### Advisory / Guidance Panel
- Soft-tinted background (sage or amber depending on tone), no harsh alert styling.
- Small icon + short, calm copy — used for real-time guidance in the Payment Simulator (e.g. OTP warnings).

---

## 5. Motion (GSAP-friendly)

Motion should feel controlled and premium — not bouncy or playful.

- **Entrance:** fade + slight upward translate (12–20px) on scroll-into-view, staggered by ~80–120ms per item.
- **Hover:** subtle scale (1.00 → 1.02) or shadow-lift on cards, 150–200ms ease-out.
- **Page/route transitions:** simple crossfade or fade+slide, 250–350ms.
- **Number counters:** animate key stats (e.g. safety rating, amounts) counting up on mount — reinforces the "precision data" feel.
- **Avoid:** bounce easing, spinning, confetti/celebration effects, anything game-like.

---

## 6. Design Principles (Guardrails)

1. **Restraint over decoration** — one accent color, generous whitespace, no gradients-for-the-sake-of-it.
2. **Data presented like a report, not a game** — numbers, ratings, and summaries should read as trustworthy insights, not scores/points.
3. **Muted, not vibrant** — desaturated tints for status colors (success/warning/danger) instead of pure saturated colors.
4. **Consistency over novelty per-page** — reuse the same card, button, and section patterns everywhere rather than inventing new styles per feature.
