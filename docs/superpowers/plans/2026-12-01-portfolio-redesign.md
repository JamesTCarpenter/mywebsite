# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the template look with an editorial, senior-level design while showing all 25 projects.
**Architecture:** Same CRA + styled-components app. New token-based theme + GlobalStyle, shared section primitives, each section component rewritten in place. Data stays in `src/data/constants.js`.
**Tech Stack:** React 18, styled-components 5, MUI (modal/snackbar only), EmailJS.
**Spec:** `docs/superpowers/specs/2026-12-01-portfolio-redesign-design.md`

## Global Constraints
- Fonts: Inter (UI), Instrument Serif (display), JetBrains Mono (labels), loaded in `public/index.html`.
- Dark bg `#0B0B0C`; one muted green accent; light theme counterpart; preference persisted (try/catch localStorage), default = OS.
- Max content width 1200px; 8px spacing scale; works at 375px with no horizontal scroll.
- Motion respects `prefers-reduced-motion`.

## Review Focus
- Project `category` is sometimes a string, sometimes an array → filter must handle both.
- Projects with missing image/link → card still renders cleanly.
- Mobile nav: menu closes on link click; no horizontal scroll at 375px.
- Light mode: every section legible (no hard-coded white text).
- Modal: Escape/backdrop closes; scrolls on small screens.

---

### Task 1: Theme, global styles, primitives
Files: `src/utils/Themes.js`, create `src/styles/GlobalStyle.js`, create `src/components/ui/Section.js` (Section, Inner, SectionHeader({index,title,desc}), Reveal), `public/index.html`, `src/App.css`, `src/App.js` (theme state + toggle passed to Navbar; remove console.log; remove clip-path wrappers).
Verify: `npm run build` succeeds.

### Task 2: Navbar + Hero
Files: `src/components/Navbar/*`, `src/components/HeroSection/*`. Sticky blurred nav, links Work/Experience/Skills/About/Contact, theme toggle, résumé button; mobile sheet. Hero: availability pill, serif headline, Bio summary, CTA buttons, social links, framed portrait.

### Task 3: Selected work + All projects + modal
Files: create `src/components/SelectedWork/index.js`; rewrite `src/components/Projects/*`, `src/components/Cards/ProjectCards.jsx`, `src/components/ProjectDetails/index.jsx`. Helper `inCategory(project, cat)` handles string|array; filters All/Hospitality/Charity/Other.

### Task 4: Experience, Skills, Education, Contact, Footer
Rewrite each in place; experience as timeline grid (date | role/company/desc/tags); skills as text columns; contact keeps EmailJS IDs.

### Task 5: Verify
`npm run build`; browser check desktop + 375px, dark + light, modal, filters, mobile menu.
