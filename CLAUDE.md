# Baseline AI — Project Constitution & Implementation Record

This is the repository behind **https://leadryze.in/** (Baseline AI, a Leadryze company).
Stack: TanStack Start + Vite + React + Tailwind v4 + shadcn/Radix, deployed via GitHub → Netlify.
The project is also connected to Lovable — see `AGENTS.md` before touching git history.

> There is a second, unrelated folder on the owner's machine, `Baseline AI Website`, containing an
> Astro skeleton and a large `strategy/` research corpus. **It is not this site.** It has no `/work`,
> `/solutions` or `/services` routes. Do not confuse the two.

---

## 1. Positioning (current)

**BASELINE AI — Enterprise AI & Engineering**

> **Cloud Agnostic. AI Native. Enterprise Ready.**

We architect, engineer and deploy intelligent business solutions across Data, AI, Cloud and
Software, using the technology that best fits the customer's requirements.

We are **not** a cloud reseller, a generic IT services company, or a chatbot agency. We are an
engineering-led AI solutions company that takes business problems from architecture through
development, implementation and production deployment.

- Primary headline (retained brand asset): **FROM COMPLEXITY TO INTELLIGENCE.**
- Secondary line: **Engineering AI. Transforming enterprise.**
- Supporting principles: business-first architecture · technology-agnostic implementation ·
  reusable engineering accelerators · practical AI applications · enterprise-grade deployment ·
  measurable operational outcomes.

Tone: experienced technology engineering company. Do not overuse "AI", "intelligent" or
"transformation". No buzzword soup.

---

## 2. Design system — preserved, not reinvented

**Rule: evolution, not reinvention.** The 2026-12-09 work added zero new design tokens.

| Token | Value | Notes |
|---|---|---|
| `--background` | `oklch(0.14 0.01 285)` | near-black |
| `--surface-1` / `--surface-2` | `oklch(0.17 …)` / `oklch(0.20 …)` | elevated surfaces |
| `--primary` / `--purple` | `oklch(0.62 0.22 295)` ≈ `#8B5CF6` | **the accent is purple** |
| `--purple-soft` / `--purple-deep` | `oklch(0.72 …)` / `oklch(0.42 …)` | |
| `--border` | `oklch(1 0 0 / 8%)` | hairlines |

- **The accent is purple, not cyan/blue.** A brief dated 2026-12-09 described the site as having
  "restrained cyan/blue accents"; that was factually wrong about this codebase. The owner
  confirmed on 2026-12-09: **keep purple as-is.** Do not retune the accent without a new decision.
- Type: `Instrument Serif` display (`text-display`, `text-hero`), `Inter` body,
  `text-eyebrow` for uppercase metadata (0.22em tracking).
- Shared utilities (use these, do not reinvent): `container-x`, `card-dark`, `hairline`,
  `surface-1/2`, `btn-primary`, `btn-ghost`, `purple-glow`, `grid-lines`, `noise`.
- Shared components: `SiteLayout`, `Nav`, `Footer`, `PageHero`, `Reveal`, `StarField`,
  `PurpleAurora`, `HeroField`, `ScrollStory`, `LogoMark`, `ServiceIcon`, `TechEcosystem`.

**Do not introduce:** excessive gradients, rainbow palettes, generic AI stock imagery, a card for
every paragraph, fake dashboards, fictitious client logos, fake testimonials, unsupported stats.

---

## 3. Navigation & services architecture

Primary nav: **Services (mega menu) · Solutions · Industries · Work · Technology · About**.
Capabilities and Insights are reachable from the mega-menu footer row, the mobile drawer and the
site footer — no route was removed.

The mega menu is driven entirely by `src/data/services.ts`, in two balanced columns:

| Column A — Cloud & Platform Engineering | Column B — Data, AI & Software Engineering |
|---|---|
| Cloud Consulting & Architecture | Enterprise Data Engineering & Analytics |
| Cloud Migration & Deployment | Enterprise AI & Agentic AI |
| Data Platform Modernisation | Computer Vision & Industrial AI |
| Infrastructure & DevOps Engineering | Custom Software Development |

Every one of the eight renders a real page at `/services/<slug>` with problem, approach,
capabilities, technology, outcomes and related solutions/work. **No entry exists purely to
populate the menu.**

Mega-menu interaction contract (`src/components/site/Nav.tsx`):
hover opens · click toggles · Escape closes · outside click/focus closes · pointer-away closes
after a 120 ms grace period. `openRef`/`openedByHover` are **refs read synchronously** — a click
handler closing over `servicesOpen` state sees a stale value, because `mouseenter` has already
opened the panel in the same gesture. Do not convert them back to state.

---

## 4. Solution categories

Pillars (`src/data/pillars.ts`): Data Engineering · AI Engineering · AI Operations and Intelligent
Automation · Custom Software Development · Enterprise AI Architecture and Deployment.

Homepage surfaces four outcome-shaped solutions: Manufacturing Intelligence · Enterprise Data
Modernisation · Industrial AI & Vision AI · Enterprise AI & Automation.

---

## 5. Technology ecosystem positioning

`src/data/technology.ts` + `/technology`. Grouped as Cloud Infrastructure · Enterprise Data
Platforms · Artificial Intelligence · Engineering & Automation.

Eight brand marks are displayed (homepage strip + technology page): **AWS, Microsoft Azure,
Google Cloud, SAP, Snowflake, Databricks, OpenAI, Anthropic.**

- Source: `public/logos/*.svg`, path data extracted into `src/data/logo-marks.ts` (auto-generated —
  do not hand-edit path data). Marks come from the simple-icons set (CC0-1.0 icon set reproducing
  each vendor's official mark).
- Rendered monochrome via `currentColor` at a locked height with `width: auto` and the source
  `viewBox` preserved, so **proportions are never altered and no logo is recoloured**.
- **PARTNERSHIP RULE (non-negotiable):** no "Partner", "Certified", "Solutions Partner",
  "Reseller", "Strategic Alliance" or endorsement wording for any vendor, unless a formal
  relationship is independently established and authorised for publication. Verified absent on
  2026-12-09 across all 53 routes.
- `TRADEMARK_NOTICE` renders in the global footer, on the homepage strip and on `/technology`.
  Do not remove it.
- Deployment targets stated: AWS · Azure · Google Cloud · customer-owned cloud · on-premises · hybrid.

---

## 6. Work section — status-banner removal decision (2026-12-09)

**Decision (owner-directed):** the public Work section exposes **no** internal delivery stage.

Removed from `src/data/case-studies.ts`: the `statusLabel` and `sections.statusDisclosure` fields
(type members plus 13 entry values each), and all renderers of them in `work.index.tsx` and
`work.$slug.tsx`.

**PUBLIC-SURFACE RULE — do not reintroduce:**
no status badges, stage labels, progress indicators, QA/validation/UAT notes or disclosure banners
anywhere under `/work`. The Work section is a portfolio of engineering capability, **not** a
project-management dashboard. This rule is repeated as a comment at the top of both Work routes.

**The honesty constraint still binds.** Removing stage labels must never become a promotion:
- No prototype may be described as a production deployment.
- No customer approval, sign-off, rollout, ROI or performance figure may be invented.
- Review and acceptance gates are still described, because they are genuine design properties of
  the systems — what was removed is *where a given project currently sits* in its delivery cycle.

Copy was rewritten accordingly (25 asserted replacements): "Finance UAT interface" →
"Finance review interface"; "Sign off (pending) … has not yet been reached" → "Accept — acceptance
is a recorded event in the workflow"; live open-query counts and "not yet deployed into the
customer's production environment" removed; two "no time or cost figure is stated" lines replaced
with substantiated capability statements.

### Work entries (all preserved, none merged)
1. SAP Exports to Manufacturing Intelligence Platform
2. Enterprise Data Quality and Reconciliation Engine
3. Intelligent Inventory Reconciliation
4. Spreadsheet-Dependent Operations to Intelligent Business Applications
5. Legacy ERP Process Modernisation
6. Finance Intelligence and Automated Financial Operations
7. **AI-Led Revenue Acceleration with Quality Assurance and Checks** (added 2026-12-09)

Entries 1–5 are grouped under one pharmaceutical-manufacturer relationship, with the relationship
explained once in the group blurb rather than repeated per card.

### Four portfolio themes
Enterprise MIS AI · Enterprise Inventory AI · Finance Intelligence · Vision AI for Assembly-Line
Defect Monitoring. The first three map to real Work entries; **Vision AI deliberately links to
`/solutions/industrial-ai-vision`**, described as a capability we engineer, because no customer
implementation evidence exists for it. Do not promote it to a case study without evidence.

### Entry 7 provenance
Written from the project's own engineering documentation (`C:\elevatenow`: `POC_SCOPE.md`,
`POC_ARCHITECTURE.md`, `DASHBOARD_ARCHITECTURE.md`, `TELEMETRY_SIGNAL_MAPPING.md`).
Describes architecture and engineering scope only. Contains **no** revenue, conversion, accuracy,
latency or WER figure, and no claim of production rollout or CRM integration — the documentation
explicitly places Salesforce integration out of scope and records several capability constraints.
The customer is **named with the owner's authorisation, given 2026-12-09** ("Elevate Now —
consultation-led revenue operations"). This is the only named customer on the site; every other
entry remains anonymised. Do not name a further customer without the same explicit authorisation.

---

## 7. Files added / modified (2026-12-09)

**Added**
- `src/data/services.ts` — 8 services, the mega-menu source of truth
- `src/data/technology.ts` — ecosystem groups, deployment targets, trademark notice
- `src/data/logo-marks.ts` — auto-generated brand path data
- `src/components/site/LogoMark.tsx`, `ServiceIcon.tsx`, `TechEcosystem.tsx`
- `src/routes/services.index.tsx`, `src/routes/services.$slug.tsx`, `src/routes/technology.tsx`
- `public/logos/*.svg` (8), `public/images/purvak-agrawal.jpg`
- `CLAUDE.md` (this file)

**Modified**
- `src/components/site/Nav.tsx` — mega menu, new nav set, `LINKEDIN_URL`
- `src/components/site/Footer.tsx` — services column, technology/contact links, real LinkedIn, trademark notice
- `src/components/site/Background.tsx` — `StarField` made deterministic (see §8)
- `src/routes/index.tsx` — full homepage restructure; founder section now carries the real photo, name and LinkedIn
- `src/routes/work.index.tsx`, `src/routes/work.$slug.tsx` — status removal + restructure
- `src/data/case-studies.ts` — status fields stripped, copy rewritten, entry 7 added
- `src/routes/sitemap[.]xml.ts` — services, technology, capabilities, insights and all implementation work routes

---

## 8. Bugs found and fixed while implementing

1. **Hydration mismatch on every `PageHero` page.** `StarField` called `Math.random()` during
   render, so server and client markup differed. Replaced with the seeded PRNG already used in
   `ScrollStory`. Was pre-existing; it affected `/work`, `/solutions`, `/industries` and every new
   page. Never call `Math.random()` during render.
2. **Mega-menu trigger did nothing on click.** Stale-closure bug — see §3.
3. **Featured Work card never spanned two columns.** `md:col-span-2` sat on the `Link`, but the
   grid child is the `Reveal` wrapper. Column spans must go on `Reveal`'s `className`.

---

## 9. Verification performed (2026-12-09)

- `npm run build` — passes.
- `npx tsc --noEmit` — one error, in `src/routes/__root.tsx` (`errorComponent` prop typing).
  **Pre-existing and untouched by this work.** Worth fixing separately.
- `npx eslint src/components/site/ src/routes/ src/data/` — clean.
- **Route sweep:** all 53 sitemap URLs return 200.
- **Work acceptance criteria:** "In Validation", "In UAT", "User Acceptance Testing",
  "Prototype —", "Embedded in two pipelines — each in validation/UAT", "Sign-off gate",
  "sign-off pending" — **0 occurrences across all 53 rendered routes.** No status-badge markup
  remains on any Work route.
- **Partner/certification claims** — 0 occurrences across all 53 routes.
- **Responsive QA** at 1440 / 1366 / 820 / 390 across 7 key pages: **zero horizontal overflow**,
  zero broken images, zero images missing `alt`, zero console errors.
- **Mega menu:** opens on click, exposes all 8 services, closes on Escape, on outside click and on
  pointer-away. Mobile drawer exposes all 8.
- Screenshots captured at all four breakpoints (scratchpad; not committed).

---

## 10. Strict boundaries (standing)

- Do not invent partnerships, customer references, ROI or performance statistics.
- Do not claim all solutions are production-ready.
- Do not expose internal project status on Work pages.
- Do not delete technically valuable project information.
- Do not break existing URLs or SEO metadata.
- **Do not deploy to production without explicit owner approval.**
- If information is missing, inspect the repository and documentation first — do not guess.

---

## 11. Deployment record

Shipped to production on **2026-12-09**.

- Branch `feature/enterprise-ai-positioning` → PR #2 → merged to `main` (`53d486a`).
- Netlify project: **`studiobaselineai`**. The deploy preview
  (`deploy-preview-2--studiobaselineai.netlify.app`) was verified before promotion.
  Production: **https://leadryze.in/**.
- Verified on production after deploy: 53/53 routes 200 · 0 internal-stage phrases ·
  0 partner claims · 0 horizontal overflow, broken images, missing `alt` or console errors at
  1440/1366/820/390 · mega menu and mobile drawer each expose all 8 services.
- Owner approvals, 2026-12-09: deploy to production · name Elevate Now as the customer ·
  founder bio wording as written.

## 12. Outstanding items / next steps

1. **`__root.tsx` type error** — pre-existing (`errorComponent` prop typing), worth fixing.
2. **Footer "Privacy" link** was a dead `#` anchor and is currently replaced by a Contact link.
   A real privacy policy page is still outstanding.
3. **Vision AI** has no customer evidence. It stays a solution page until it does.
4. **The repo is not prettier-clean.** Running `eslint --fix` across `src/` reformats many
   untouched files; that churn was deliberately reverted during this work. Decide whether to
   format the repo in one dedicated commit.
5. `package-lock.json` sits untracked in the repo root while the project uses `bun.lock`.
   Worth removing or ignoring.
