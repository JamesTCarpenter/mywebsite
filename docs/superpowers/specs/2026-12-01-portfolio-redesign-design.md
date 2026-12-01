# Portfolio redesign — design

**Why:** The site should read as the work of a senior front-end / UI engineer and designer, for job applications. Audience: hiring managers and design leads who skim for ~30s and judge on taste, restraint and craft.

## Goals
- Editorial, restrained visual system; no longer recognisable as the tutorial template.
- Showcase *all* projects (25), with the 6 featured ones given case-study prominence.
- Light/dark mode, responsive to 375px, reduced-motion respected.

## Non-goals / anti-goals
- No stack change (stays CRA + styled-components, gh-pages deploy).
- No content rewrite beyond small copy for hero/section intros; data stays in `src/data/constants.js`.
- Anti-goal: gimmicks (typewriter, neon borders, clip-path diagonals, logo walls).

## Approaches
- A. Re-skin in place — rejected: layout still reads as the template.
- **B. Editorial redesign on same stack — chosen.**
- C. Rebuild in Next/Astro — rejected: more work, no visual gain.

## Design
- Type: Inter (UI) + Instrument Serif (display headings). Mono accents via JetBrains Mono for small labels.
- Palette: near-black #0B0B0C / neutral greys, single muted green accent; light theme counterpart.
- Sections: Nav (sticky, blurred) → Hero → 01 Selected work (featured rows) → 02 All projects (filterable grid, all 25) → 03 Experience (timeline) → 04 Skills (text columns) → 05 Education → 06 Contact → Footer.
- Project modal retained and restyled.
- Fixes: stray console.log, unitless media query, font mismatch.

## Builder's calls
- Exact copy for hero subtitle derived from existing Bio.description.
- Hero portrait kept (bannerfacecolour.png), displayed smaller and framed.
