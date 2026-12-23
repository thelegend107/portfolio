---
name: Moe Ayoub Portfolio
description: Still Motion Cue portfolio — professional letterhead on a living atmospheric field
colors:
  onyx: "#0C0C0E"
  royal: "#3E63D6"
  royal-deep: "#2E4CB0"
  royal-lift: "#8EA4FF"
  neon: "#A100E8"
  neon-dark: "#E46BFF"
  ink: "#0C0C0E"
  paper: "#F4F5F7"
  on-action: "#FFFFFF"
  body-light: "#14161C"
  body-dark: "#E6E8EE"
  faint-light: "#3A3F4A"
  faint-dark: "#C5CAD6"
  basin-depth: "#10182C"
  basin-current: "#1A2748"
  basin-dilute: "#5C6A82"
typography:
  display:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(min(3.25rem, 24vw), 4.4vw + 2.2rem, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  role:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 0.9vw + 1.05rem, 1.875rem)"
    fontWeight: 500
    lineHeight: 1.28
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.8vw + 1rem, 2.4rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 0.5vw + 1.1rem, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 0.5vw + 1.05rem, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.28
    letterSpacing: "-0.02em"
  support:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.3vw + 0.95rem, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  meta:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  nav:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  control: "0.5rem"
  surface: "1.25rem"
  pill: "999px"
spacing:
  section: "5rem"
  section-wide: "7rem"
  page-gutter: "1.125rem"
  page-gutter-wide: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.royal}"
    textColor: "{colors.on-action}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "0 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.royal-deep}"
    textColor: "{colors.on-action}"
  hero-cue:
    backgroundColor: "{colors.neon}"
---

# Design System: Moe Ayoub Portfolio

## Overview

**Creative North Star: "Still Motion Cue"**

The first viewport is a calm professional letterhead on a living atmospheric film: the name is the artwork, neon titles it, a short neon cue breathes once, and soft ambient video washes behind. No photographic basin plate, no hard royal geometry band. Recruiters should feel intentional craft—not a stacked resume card wall.

Density stays gallery-air: generous section gaps, one job per band, no hero card grid. Motion is the ambient film, a short letterhead entrance, and two scroll-linked effects: film drift and the project shots settling. Sections are never hidden waiting for a reveal. Reduced motion keeps short fades and drops all movement.

**Key Characteristics:**
- First viewport: oversized name, neon title, neon cue hairline, support, Email + Resume
- Ambient background film (`/hero-atmosphere-av1.mp4`, H.264 fallback `/hero-atmosphere.mp4`) under a soft ground wash, with a pause control
- First viewport names AgTerra (now) and Raven (prior) in plain words
- Royal blue as the Email CTA; neon purple as the title and the cue only
- Outfit display + DM Sans body (no serif, no Inter/Space Grotesk defaults)
- Light paper / dark onyx grounds share the same three-hue grammar

## Colors

Three hues. Onyx is the field. Royal blue does the work. Neon purple is the interruption: the title and the cue, not the buttons.

### Onyx
- **Onyx** (`#0C0C0E`): Primary text and dark ground.

### Royal
- **Royal blue** (`#3E63D6`): the CTA. Text, focus ring, nav rule, and hovered buttons, footer labels, and project shots use `--color-depth`: **Royal Deep** (`#2E4CB0`) on light, **Royal Lift** (`#8EA4FF`) on dark, so they clear 4.5:1 on the ground.

### Neon
- **Neon purple** (`#A100E8` light, `#E46BFF` dark): “Full-Stack Engineer”, icon-only hover, the hero cue, and the ground bloom. It is the color that should feel out of place.

### Neutral
- **Paper** (`#F4F5F7`): Light ground, lifted from onyx rather than a fourth hue.
- **Basin Depth** (`#10182C`): Onyx mixed with royal; glass and dye structure.
- **Basin Current** (`#1A2748`): Mid filament.
- **Basin Dilute** (`#5C6A82`): Softened edges.
- **On-action** (`#FFFFFF`): Text on the royal CTA.

### Roles (CSS vars)
- `--color-muted` / `--color-faint`: cool-tinted secondary text
- `--color-strong` / `--color-body`: headings and running text
- `--color-hairline`: separators. `--color-control-line`: control boundaries that need 3:1
- `--color-ground`: paper 94% with onyx on light, onyx on dark. `utils/theme.ts` mirrors it for `theme-color`

### Named Rules
**The Dye Budget Rule.** Royal blue owns the action. Neon purple owns the title and the cue. Neither becomes a page-wide wash.

## Typography

**Display Font:** Outfit  
**Body Font:** DM Sans

**Character:** Soft geometric sans for names and section titles; quiet humanist sans for reading. No Times-adjacent serifs; no Inter / Space Grotesk defaults.

### Hierarchy
- **Display** (600, 3.25–6rem, 1.0): Hero name as the artwork.
- **Role** (500, 1.25–1.875rem): Title line under the name.
- **Title** (600, 1.75–2.4rem, 1.18): Section headings.
- **Subtitle** (600, 1.35–1.6rem, 1.2): Company, project, and menu items.
- **Lead** (500, 1.2–1.5rem): Job titles.
- **Body** (400, 1.0625rem, 1.65, max 60ch): Experience bullets and about copy.
- **Action / Meta / Nav** (0.9375 / 0.875 / 0.75rem): CTAs, dates and buttons, header links.

### Named Rules
**No Eyebrows.** Never place an uppercase wide-tracking kicker above a heading.

## Layout

`.page-frame` sets one 80rem column with a 1.125rem gutter (1.5rem from 48rem) for header, hero, sections, and footer, so every left edge lines up. Section rhythm is `gap-20`, `md:gap-28`. The hero is a single full-viewport stage: letterhead copy over ambient film.

Breakpoints are in `rem` (48 / 64), so large browser text falls back to the narrower layout instead of overflowing.

## Elevation & Depth

Mostly tonal: paper/onyx ground against soft atmospheric film. The CTA carries one soft royal-tinted shadow; controls press to `scale(0.97)`. No multi-layer card stacks.

### Shadow Vocabulary
- **CTA** (`0 12px 26px -14px`, royal 62% with onyx): Resting depth on the one primary action.

## Shapes

Controls and project shots use 0.5rem, surfaces 1.25rem. The theme toggle is the only pill; scroll-top and film controls are circles. The hero cue is a short rounded hairline, never a badge.

## Components

### Iconography
UI chrome uses one authored stroke set (`components/icons/InkIcon.tsx`): 16×16 viewBox, 1.6 stroke, round caps/joins, `currentColor`. Actions: arrow, menu, close, sun/moon, external, mail, pause, play. Brand and tech marks in Skills and the footer are Simple Icons rendered inline (`components/skillSets/skillMarks.ts`), never fetched from a CDN. No mixed icon packs for chrome; no emoji/unicode glyphs.

### Primary CTA (`InkCta`)
Solid royal blue `#3E63D6`, Outfit medium, drawn SVG arrow (no unicode). Pointer tracks a soft radial highlight.

### Contact actions (`ContactActions`)
“Email me” plus “Resume”, the same pair and labels in the hero and in About, so the page opens and closes on one ask. The resume opens in a new tab; there is no separate download button.

### Secondary buttons
`.ink-cta-secondary` and `.btn` share one outline and one hover: royal text and border over a faint tint, never a fill. Only the primary CTA is filled.

### Hero atmosphere
- Poster image paints first. The film loads only once the stage is visible, crossfades in over it, and pauses offscreen.
- `HeroFilm` owns playback and the pause button. The button appears only after the film starts.
- From 64rem the wash runs left to right: near-solid ground behind the letterhead, clear film on the right. Below that the wash sits behind the copy and falls off under the buttons.
- The wash is what keeps hero text above 4.5:1 on every film frame. Re-measure across the whole loop before lightening it.
- The film layer masks to transparent at the bottom, so the stage dissolves into the page.
- The stage pins for 20svh. Viewports under 36rem tall skip the pin and use tighter spacing.
- The letterhead enters once with staggered transform and opacity. No blur, no scale.

### Header
Sticky frosted ground, centred logo, uppercase Outfit nav with a rule under the current section. Under 48rem the nav becomes a full-screen drawer with a focus trap, Escape to close, and focus returned to the opener.

### Motion tokens
- `--ink-ease` `cubic-bezier(0.23, 1, 0.32, 1)` for entrances and presses, `--ink-ease-drawer` `cubic-bezier(0.32, 0.72, 0, 1)` for the menu.
- Press 140ms, hover 180ms, theme change 220ms, menu 320ms in and 200ms out.
- Hover styles sit behind `(hover: hover) and (pointer: fine)`.
- Scroll-linked motion is CSS `view-timeline` behind `@supports`; browsers without it get the still layout.

### Experience rows
One surface per employer, two-column meta/body on desktop with the meta sticky; AgTerra first, then Raven — headings carry the employers, no Current/Prior labels.

### Selected work
The first project leads at full width, the rest pair up below it, and an odd one out at the end goes full width again, so any count fills the grid. Shots are 1920×960 WebP files in `public/projects`, captured from the live sites in dark mode. A shot links to the live site for pointer users but stays out of the tab order, because the hostname button beside it is the same link.

### Skills
One hairline row per category: name on the left, a plain icon and label list on the right, on the same column as the Experience bullets. No boxes or tiles.

### Footer
Contact links carry visible labels. Only the “Built with” marks are icon-only.

## Do's and Don'ts

**Do**
- Lead the first viewport with the name as the artwork and keep color on role, cue, and Email
- Keep AgTerra first and Raven material in Experience
- Hide the film and drop all movement under `prefers-reduced-motion`
- Keep every control at least 2.75rem tall

**Don't**
- Put equal project cards, a logo wall, a photo plate, or a hard royal band in the hero
- Use serif display, Inter, or Space Grotesk as defaults
- Invent metrics, employers, or product claims beyond PRODUCT.md / LinkedIn / repo data
