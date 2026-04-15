# Unijaya Resources Homepage — Design Spec
**Date:** 2026-04-15
**Status:** Approved for implementation

---

## 1. Overview

Redesign of the Unijaya Resources Sdn Bhd homepage as a single `index.html` file using Tailwind CSS (CDN), Poppins font (Google Fonts), and vanilla JavaScript. The aesthetic is Stripe-inspired: white, clean, modern — adapted with a Red (`#CC0000`) primary accent instead of Stripe's purple.

**Output:** Single `index.html`, all styles inline via Tailwind CDN + `<style>` block for custom properties. Served via `node serve.mjs` at `http://localhost:3000`.

---

## 2. Design Decisions (Approved)

| Decision | Choice |
|----------|--------|
| Layout structure | C — High-Impact Showcase |
| Hero gradient | B — Bold Red Mesh |
| Bento arrangement | A — AI tall hero tile |

---

## 3. Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--red` | `#CC0000` | Primary accent, CTA buttons, hero gradient, featured tiles |
| `--black` | `#0A0A0A` | Body text, dark section background |
| `--navy` | `#061B31` | Headings (Stripe deep navy — warmer than black) |
| `--slate` | `#64748D` | Body copy, descriptions |
| `--white` | `#FFFFFF` | Page background, card surfaces |
| `--border` | `#E5EDF5` | Card borders, dividers |
| `--shadow-blue` | `rgba(50,50,93,0.25)` | Stripe-signature blue-tinted shadow |
| `--shadow-black` | `rgba(0,0,0,0.10)` | Shadow secondary layer |

---

## 4. Typography

- **Font:** `Poppins` via Google Fonts (weights: 300, 400, 500, 600, 700)
- **Substitute for sohne-var:** Poppins weight 300 for all headlines — matches Stripe's "light-weight authority" principle
- `font-feature-settings: "ss01"` not applicable to Poppins; use `letter-spacing` tightening instead

| Role | Size | Weight | Letter-spacing | Color |
|------|------|--------|----------------|-------|
| Display hero | 56px / 3.5rem | 300 | -1.4px | `#061B31` |
| Section heading | 36px / 2.25rem | 300 | -0.64px | `#061B31` |
| Sub-heading | 24px / 1.5rem | 400 | -0.22px | `#061B31` |
| Body large | 18px / 1.125rem | 300 | normal | `#64748D` |
| Body | 16px / 1rem | 400 | normal | `#64748D` |
| Label/eyebrow | 12px / 0.75rem | 600 | 2px | `#CC0000` |
| CTA button | 16px / 1rem | 500 | normal | white on red |
| Stat number | 48px / 3rem | 700 | -0.96px | `#CC0000` or white |
| Stat label | 13px / 0.8125rem | 400 | 0.5px | `#64748D` |

---

## 5. Section-by-Section Spec

### 5.1 Navigation
- **Sticky**, white background, `backdrop-filter: blur(12px)`, `border-bottom: 1px solid #E5EDF5`
- **Left:** `logounijaya.png` from `brand_assets/`, height 36px
- **Center:** Links — About, Expertise, Impact, Contact (14px Poppins 400, `#061B31`)
- **Right:** "Hubungi Kami" CTA — `bg-[#CC0000]`, white text, 4px radius, 8px 16px padding
- **Hover states:** Links get `color: #CC0000` transition; CTA darkens to `#AA0000`
- **Mobile:** Hamburger toggle, links collapse into dropdown

### 5.2 Hero Section
- **Layout:** CSS Grid 60/40 split (left: headline + sub + CTAs; right: floating stats card)
- **Height:** `min-height: 100vh`, vertically centered content
- **Background — Bold Red Mesh:**
  ```css
  background: #ffffff;
  background-image:
    radial-gradient(ellipse 70% 70% at 80% 10%, rgba(204,0,0,0.18) 0%, transparent 55%),
    radial-gradient(ellipse 60% 50% at 10% 90%, rgba(204,0,0,0.10) 0%, transparent 50%),
    radial-gradient(ellipse 40% 60% at 50% 50%, rgba(140,140,140,0.06) 0%, transparent 50%);
  ```
- **Eyebrow:** `UNIJAYA RESOURCES SDN BHD · EST. 2003` — 12px, weight 600, `#CC0000`, letter-spacing 2px
- **Headline:** `We Build the Systems That Build Malaysia.` — 56px, weight 300, `#061B31`, letter-spacing -1.4px, line-height 1.05
- **Sub-headline:** `23 years of resilience, 53 local experts, and 15+ national systems powering the government every day.` — 18px, weight 300, `#64748D`
- **CTAs:** Primary `Hubungi Kami →` (red fill) + Ghost `Lihat Portfolio` (1px border `#E5EDF5`, `#061B31` text)
- **Stats Card (right):**
  - White background, `border: 1px solid rgba(204,0,0,0.2)`, 8px radius
  - Shadow: `rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.10) 0px 18px 36px -18px`
  - Title: `IMPAK NASIONAL` — 11px label
  - 3 stats with dividers: RM5B (red, large), 1.3J (navy), 4.9J (navy)
  - Each stat: number + system name + ministry badge
  - **Counter animation:** Numbers count up from 0 on scroll into view (IntersectionObserver + JS)

### 5.3 Trust Bar (Ministry Scrolling Marquee)
- Full-width white strip, `border-top: 1px solid #E5EDF5`, `border-bottom: 1px solid #E5EDF5`
- 12px eyebrow label: `DIPERCAYAI OLEH KEMENTERIAN & AGENSI MALAYSIA`
- **Scrolling marquee** (CSS animation, infinite loop, pauses on hover):
  - Ministries as text badges: `JKDM · KDN · KKM · KLN · JPM · MITI · SPA · KPM · KPT · KUSKOP · JAKIM · NACSA`
  - Each badge: `#F1F5F9` background, `#64748D` text, 4px radius, 6px 12px padding
  - Grayscale treatment (no color), consistent spacing

### 5.4 Impact Stats — Dark Band
- **Background:** `#0A0A0A` full-width
- **Layout:** 4-column grid, centered
- **Stats:**
  1. `RM5B` — Hasil kastam tahunan · MySToDS · JKDM
  2. `1.3J` — Permohonan IRIS setahun · SPA
  3. `4.9J` — Pelajar dipantau · SPPIP · KPM
  4. `416K` — Rakyat luar negara · eKonsular · KLN
- **Number style:** 48px, weight 700, `#CC0000`, letter-spacing -0.96px
- **Label style:** 13px, weight 400, `rgba(255,255,255,0.6)`
- **System badge:** small red pill (8px, `rgba(204,0,0,0.15)` bg, `#CC0000` text)
- **Scroll animation:** Counter from 0 on viewport entry

### 5.5 Eight Fields — Bento Grid (Approved: Layout A)
- **Section heading:** `Lapan Bidang Kepakaran` — 36px weight 300
- **Sub:** `Satu pasukan, semua disiplin yang projek moden perlukan`
- **Grid structure (3 columns × 3 rows):**
  ```
  [AI & ML — tall, 2 rows]  [Cloud & Infra]  [IT Security]
  [AI & ML — continued  ]  [Mobile App  ]   [QA & Testing]
  [Software Eng         ]  [Business App ]  [Data Analytics]
  ```
- **AI & ML tile (featured):**
  - `background: linear-gradient(135deg, #FFF0F0, #FFFFFF)`
  - `border: 1px solid rgba(204,0,0,0.25)`, 8px radius
  - Red eyebrow "FLAGSHIP", large title, tech tags (Vertex AI, Gemini, RAG) as pill badges
  - Red hover glow: `box-shadow: 0 0 0 2px rgba(204,0,0,0.15), rgba(204,0,0,0.12) 0px 20px 40px -20px`
- **Standard tiles:**
  - White background, `border: 1px solid #E5EDF5`, 8px radius
  - Title (16px weight 500, `#061B31`) + tech tags (12px, `#64748D`)
  - Hover: shadow intensifies — `rgba(50,50,93,0.15) 0px 15px 35px -15px`
  - Tech tag pills on hover slide in (opacity 0→1 transition)

**Eight fields data:**

| Field | Tags | Lucide Icon |
|-------|------|-------------|
| AI & ML | Vertex AI, Gemini, RAG | `brain-circuit` |
| Business App | CRM, ERP, workflow | `briefcase` |
| Mobile App | iOS, Android, Flutter | `smartphone` |
| Software Eng | Laravel, .NET, Node | `code-2` |
| Data Analytics | Power BI, Tableau | `bar-chart-2` |
| Cloud & Infra | AWS, GCP, MyGOV*Net | `cloud` |
| IT Security | SIEM, EDR, ISMS | `shield-check` |
| QA & Testing | SIT, UAT, performance | `check-circle-2` |

### 5.6 Four Pillars
- **Background:** White
- **Layout:** 4-column horizontal cards, each with a top accent border
- **Pillars:**
  1. **Status Kewangan** — `border-top: 3px solid #CC0000` — Modal berbayar RM1 juta, projek mula serta-merta
  2. **Rekod Prestasi** — `border-top: 3px solid #0A0A0A` — 23 tahun, 15+ sistem nasional aktif
  3. **100% Bakat Tempatan** — `border-top: 3px solid #CC0000` — 53 rakyat Malaysia, semua di Kuala Lumpur
  4. **Kawalan Penuh** — `border-top: 3px solid #0A0A0A` — Tiada sub-kontrak, pasukan dalaman sepenuhnya
- **Card style:** White bg, `border: 1px solid #E5EDF5`, 8px radius, `padding: 24px`
- **Number badge:** Large red number (1–4), 48px weight 700, `#CC0000`, top-left of card
- **Label:** 11px uppercase, weight 600, `#CC0000` or `#0A0A0A` matching border
- **Hover:** Shadow elevation `rgba(50,50,93,0.25) 0px 30px 45px -30px`

### 5.7 Delivery Process (5 Steps)
- **Background:** `#F8FAFC` (near-white, Stripe "off-white section" feel)
- **Layout:** Horizontal 5-step flow with connecting line
- **Steps:** Discovery → Design → Build → Test → Sustain
- Each step: numbered circle (red fill), step name, brief description
- **Connector line:** 1px `#E5EDF5` horizontal line between circles
- Active/hover state on step circles: slight red glow

### 5.8 Footer
- **Background:** `#0A0A0A`
- **Left:** Logo (`brand_assets/logounijaya.png`) with `filter: brightness(0) invert(1)` for white treatment on dark bg, tagline `Membina Sistem Yang Membina Malaysia`
- **Center:** Quick links — About, Portfolio, Expertise, Contact
- **Right:** Contact details — address in KL, email, certifications (ISO 27001, PPrISA)
- **Bottom bar:** `23 tahun · 53 pakar · Kuala Lumpur, Malaysia` + copyright
- All text: `rgba(255,255,255,0.6)`, links lighten on hover to white

---

## 6. Micro-interactions & Animations

| Element | Animation |
|---------|-----------|
| Nav links | `color` transition 150ms ease |
| CTA button | `background` + `transform: translateY(-1px)` on hover, 150ms |
| Cards (bento, pillar) | `box-shadow` deepens on hover, `transform: translateY(-2px)`, 200ms ease-out |
| Stats (hero + dark band) | Counter from 0 on IntersectionObserver entry, 1.5s ease-out |
| Trust bar | CSS `@keyframes marquee` infinite scroll, pause on hover |
| Section reveal | `opacity: 0 → 1` + `transform: translateY(20px) → 0` on scroll entry, 600ms ease-out, staggered children |
| Bento tech tags | `opacity: 0 → 1` on card hover, 200ms delay |
| **Rule:** Only animate `transform` and `opacity` — never `transition-all` |

---

## 7. Responsive Breakpoints

| Breakpoint | Key Changes |
|------------|-------------|
| Mobile `<640px` | Hero stacks to single column; stats card moves below headline; bento becomes 1-column; pillars stack 2×2 |
| Tablet `640–1024px` | Hero 50/50; bento 2-column; pillars 2×2 |
| Desktop `>1024px` | Full layout as specified |

---

## 8. Assets & Dependencies

| Asset | Source |
|-------|--------|
| Logo | `brand_assets/logounijaya.png` — used in nav and footer |
| Font | Google Fonts CDN: `Poppins:wght@300;400;500;600;700` |
| CSS | Tailwind CDN `https://cdn.tailwindcss.com` |
| Icons | Lucide icons via CDN (`https://unpkg.com/lucide@latest/dist/umd/lucide.min.js`) — use `lucide.createIcons()` |
| Ministry logos | Text badges only (no image assets available) |

---

## 9. Out of Scope

- No React framework (output is `index.html` per CLAUDE.md)
- No Framer Motion / GSAP (vanilla JS + CSS transitions only)
- No backend / form submission (contact CTA links to email)
- No multi-page routing
- Portfolio detail pages (homepage only)
