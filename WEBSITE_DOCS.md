# Luba Technologies Group — Website Documentation

> Last updated: November 2025
> Build: ✅ Clean production bundle — 502 modules, 7.21s
> TypeScript: ✅ Zero errors

---

## Company Profile

| Field | Value |
|---|---|
| **Company Name** | Luba Technologies Group |
| **Website** | https://lubatechnologies.com |
| **Email** | hello@lubatechnologies.com |
| **Phone** | +251 930 181 328 \| +251 941 225 055 |
| **Instagram** | [@luba_technologies](https://instagram.com/luba_technologies) |
| **Flagship Product** | Luba Café (under LUBA Software Solution) |
| **Slogan** | Solving Today. Shaping Tomorrow. Building the Future. |
| **Statement** | Luba Technologies Group unites education, cybersecurity, software engineering, and creative media under one standard of deterministic, client-owned execution. |

---

## The Four Divisions

### 1 — LUBA Learn (`key: "luba-learn"`)
A practical tech and creative academy for youth (15+), university students, and working professionals.

**Course Tracks — all Coming Soon (Launching December 2026):**
- Cybersecurity
- Full-Stack Development
- Graphic Design
- Video Editing
- Digital Marketing
- Python Programming
- UI/UX with Figma
- Mobile App Development
- Linux & Networking Fundamentals

**CTA:** Register for a Course → `/register`
**Contact param:** `/contact?division=luba-learn`

---

### 2 — LUBA Software Solution (`key: "luba-software"`)
Single-tenant enterprise software — dedicated PostgreSQL databases, white-label floor ordering systems, and the flagship Luba Café POS.

**Services:**
- Ordering for the Floor *(Coming Soon — December 2026)*

**Flagship product:** Luba Café — isolated single-tenant POS and operational management system. No card payments; cash and verified bank transfers only.

**CTA:** Get In Touch → `/contact?division=luba-software`

---

### 3 — LUBA Cyber Solution (`key: "luba-cyber"`)
Dedicated offensive and defensive cybersecurity — penetration testing, vulnerability assessments, severity-ranked findings reports, and remediation retests.

**Services:**
- Cybersecurity Services *(Coming Soon — December 2026)*

**Security Capability Pillars:**
| Label | Title | Description |
|---|---|---|
| ATTACK | Penetration Testing | Simulated real-world attacks on web apps, networks, and APIs — manually executed, severity-ranked report delivered |
| ASSESS | Vulnerability Assessment | Deep audit of systems, databases, and infrastructure — surfaces misconfigurations and hidden attack surfaces |
| REPORT | Security Findings Report | Evidence-backed document: vulnerability details, PoC notes, risk ratings, prioritised remediation roadmap |
| VERIFY | Remediation Retest | Post-fix retesting to confirm full closure — no assumptions, only confirmed evidence |

**Stats Strip:**
- 100% — Client-Confidential Findings
- 72h — Report Delivery Target
- Zero — Data Shared With Third Parties
- Full — Remediation Roadmap Included

**CTA:** Request a Security Consultation → `/contact?division=luba-cyber`

---

### 4 — LUBA Media (`key: "luba-media"`)
Brand identity systems, graphic design, video production, and social media management — end to end.

**Services:**
- Graphic Design & Branding *(Coming Soon — December 2026)*
- Social Media Management *(Coming Soon — December 2026)*

**CTA:** Start a Project → `/contact?division=luba-media`

---

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, 4-division pillars, animated metrics strip, interactive Luba Café demo, services grid, products section, CTA |
| `/about` | About | Company philosophy, 4-division narrative, 3 core tenets, 4 technical standards — scroll-triggered reveals |
| `/services` | Services | 4 division sections with service cards, LUBA Cyber Solution pillars & stats strip, engagement pipeline |
| `/products` | Products | Luba Café — interactive scoping tool, staggered capability cards, deliberate boundaries |
| `/projects` | Projects | 4 LUBA Software Solution deployment archetypes — staggered entrance animations |
| `/contact` | Contact | Local-only inquiry form, `?division=` pre-fill for all 4 divisions, phone + Instagram displayed |
| `/register` | LUBA Learn Register | Course registration form with `?course=` pre-select, local-only note generator |
| `*` | 404 | Not found page with navigation recovery |

---

## Contact Page — `?division=` Pre-Fill Map

| Param | Pre-fills for |
|---|---|
| `?division=luba-learn` | LUBA Learn course enrollment inquiry |
| `?division=luba-software` | LUBA Software Solution build / floor system inquiry |
| `?division=luba-cyber` | LUBA Cyber Solution security assessment inquiry |
| `?division=luba-media` | LUBA Media design / content project inquiry |

A navy division badge appears above the form confirming the selected division.

---

## Registration Page — `/register`

**Form Fields:**
1. Full Name
2. Email Address
3. Phone Number
4. Course Track (dropdown — all 9 courses, pre-selectable via `?course=CourseName`)
5. Background & Motivation

**Behaviour:** Validates locally (Zod). On submit, formats a registration note. User copies or opens email client. No server submission, no tracking.

---

## Official Contact Details (from `src/config/site.ts`)

```ts
site.email          = "hello@lubatechnologies.com"
site.phones         = ["+251 930 181 328", "+251 941 225 055"]
site.phoneDisplay   = "+251 930 181 328  |  +251 941 225 055"
site.phoneTel       = ["tel:+251930181328", "tel:+251941225055"]
site.instagram      = "https://instagram.com/luba_technologies"
site.instagramHandle = "@luba_technologies"
```

Displayed in: **Footer** (column 4), **ContactPage** (left column info card), **LubaLearnRegisterPage** (contact info card).

---

## Animation System

All animations use the already-installed `framer-motion@14.7.1`.

### Shared Variants (`src/lib/motionVariants.ts`)
```ts
staggerContainer  // grid wrapper — staggerChildren: 0.08
cardReveal        // card item  — opacity 0→1, y 14→0, duration 0.38
statReveal        // stat item  — same as cardReveal
```

### Patterns Used
| Pattern | Where |
|---|---|
| Staggered grid entrance | Services grid, Cyber pillars, Capability cards, Project archetypes |
| Scroll-triggered section reveal | `initial={{ opacity:0, y:18 }}`, `whileInView={{ opacity:1, y:0 }}`, `viewport={{ once:true, amount:0.2 }}` |
| Hero animate-on-mount | Left column `y:16→0`, right column `scale:0.98→1` |
| Metrics strip stagger | `staggerContainer` + `statReveal` variants |
| Tab transition (LubaCafeDemo) | `AnimatePresence mode="wait"` — `y:6→0 / y:0→-6` |
| Confirmation reveal | ReadyNote / ReadyRegistration — `y:-10→0, opacity:0→1` |
| `MotionConfig reducedMotion="user"` | Wraps entire app in `App.tsx` — respects OS reduced-motion preference |

---

## Branding

| Element | Value |
|---|---|
| **Font** | Poppins — 400, 500, 600, 700 (Google Fonts) |
| **Navy** | `#0E2746` |
| **Silver** | `#A7B0BE` |
| **Light Gray** | `#E8ECF2` |
| **Background** | `#F4F6F9` / `public/bg.jpg` blue smoke (fixed attachment) |
| **Section Overlays** | `bg-white/55` semi-transparent |
| **Logo** | Two-path geometric L — flat, no gradients, no glows |
| **Favicon** | Navy square + light gray L mark (SVG + ICO) |

### Logo Polarity
- Navy mark on white/light/silver surfaces
- Light gray (`#E8ECF2`) mark on navy surfaces
- Never mix white and silver in one logo

### Coming Soon Badge
- `#E8ECF2` background, `#0E2746` text, 1px `#0E2746/20` border
- Text: "Coming Soon — December" (services page) / "Coming Soon" (homepage)
- All 5 services have `comingSoon: true` in `services.ts`

---

## Tech Stack

### Dependencies
| Package | Version | Purpose |
|---|---|---|
| React | 19.2.0 | UI framework |
| React DOM | 19.2.0 | DOM rendering |
| React Router | 7.9.4 | Client-side routing |
| Framer Motion | 14.7.1 | Animations |
| React Hook Form | 7.64.0 | Form state |
| Zod | 3.25.76 | Form validation |
| React Icons | 5.7.0 | Feather icons (Fi) |
| @hookform/resolvers | 5.2.2 | Zod + RHF bridge |

### Dev Tools
| Package | Version | Purpose |
|---|---|---|
| Vite | 7.1.10 | Dev server + bundler |
| TypeScript | 5.9.3 | Type safety |
| Tailwind CSS | 4.1.14 | Utility CSS |

### Scripts
```bash
npm run dev          # dev server → http://localhost:5175
npm run typecheck    # TypeScript check only
npm run build        # typecheck + Vite production build
npm run preview      # preview production build locally
```

---

## Project Structure

```
luba-web-main/
├── public/
│   ├── favicon.svg / favicon.ico
│   ├── logo-light.svg / logo-dark.svg / logo-transparent.svg
│   ├── bg.jpg                        # blue smoke background
│   ├── luba-learn-icon.jpeg
│   ├── cyber-icon.jpg
│   ├── graphics-icon.jpg
│   ├── social-icon.jpg
│   ├── coffee-icon.jpg               # Ordering for the Floor
│   ├── app-icon.jpg / dep-icon.jpg   # legacy (kept for safety)
│   └── robots.txt
│
├── src/
│   ├── App.tsx                       # RouterProvider + MotionConfig
│   ├── router.tsx                    # 8 routes
│   ├── main.tsx
│   │
│   ├── config/
│   │   ├── site.ts                   # name, email, phones, instagram, URLs
│   │   └── routePaths.ts             # all path constants incl. /register
│   │
│   ├── data/
│   │   ├── services.ts               # 4 divisions, 5 services, types
│   │   ├── products.ts               # Luba Café data
│   │   └── projects.ts               # 4 deployment archetypes
│   │
│   ├── lib/
│   │   ├── cn.ts                     # Tailwind class merge
│   │   └── motionVariants.ts         # staggerContainer, cardReveal, statReveal
│   │
│   ├── hooks/
│   │   └── usePageMeta.ts            # title + og:title + og:description per route
│   │
│   ├── styles/
│   │   └── index.css                 # Tailwind, font vars, card utilities
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── LubaLearnRegisterPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── RouteErrorPage.tsx
│   │
│   └── components/
│       ├── layout/
│       │   ├── PageLayout.tsx        # scroll progress bar + nav + footer
│       │   ├── Navbar.tsx            # Register + Inquire buttons, mobile drawer
│       │   └── Footer.tsx            # 4 columns, phone + Instagram, back-to-top
│       ├── home/
│       │   ├── HeroSection.tsx       # 4-pillar grid, animated metrics strip
│       │   ├── LubaCafeDemo.tsx      # interactive POS tab simulation
│       │   ├── ServicesSection.tsx   # 4-division blocks with CTAs
│       │   ├── ProductsSection.tsx   # Luba Café homepage highlight
│       │   └── CallToAction.tsx      # group-wide CTA section
│       └── ui/
│           ├── LubaLogo.tsx          # brand mark SVG + wordmark
│           ├── Button.tsx            # 5 variants, 4 sizes
│           └── SectionHeading.tsx    # kicker + title + lede
```

---

## Important Notes

1. **No server email** — Contact and Registration forms generate notes locally. User copies or opens email client manually.
2. **Coming Soon** — All 5 services have `comingSoon: true`. Badge renders automatically.
3. **December 2026 launch** — Global banner on `/services` header.
4. **No card payments** — Luba Café accepts cash and verified bank transfers only. Hard architectural constraint.
5. **Single-tenant** — Every Luba Café deployment has its own isolated PostgreSQL instance.
6. **Public profile only** — Internal client records, security findings, contracts, and financial data are never published here.
7. **Reduced motion** — `<MotionConfig reducedMotion="user">` in `App.tsx` respects OS accessibility preference.
