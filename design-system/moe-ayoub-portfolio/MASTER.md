# Design System Master: Moe Ayoub Portfolio

Synthesized from **ui-ux-pro-max**, **design-taste-frontend**, and **impeccable** (Experience mode), constrained by PRODUCT.md brand commitments and the redesign brief.

## Design Read

Reading this as: **redesign-overhaul** of a **developer portfolio** for **recruiters / hiring managers**, with a **modern, clean, confident** language, leaning toward **Swiss minimalism + locked brand purple/blue**, not glassmorphism or logo-wall heroics.

## Mode (impeccable)

**Experience** - the work (integrations + case studies) leads from the first viewport; chrome recedes.

## Dials (design-taste · Portfolio / Developer)

| Dial | Value | Reason |
|------|-------|--------|
| `DESIGN_VARIANCE` | **6** | Clean/professional; asymmetric split OK, not artsy chaos |
| `MOTION_INTENSITY` | **5** | Standard scroll/hover reveals; honor reduced motion |
| `VISUAL_DENSITY` | **4** | Spacious but scannable for hiring evaluation |

## Pattern (ui-ux-pro-max)

**Portfolio Grid** adapted for integration positioning:

1. Hero (name + positioning + primary CTA)
2. Experience timeline
3. Project case studies (problem / built / stack / links)
4. Skills by strength (trimmed groups, not 29 logos)
5. About (short)
6. Contact

Primary CTA: Contact / Email. Secondary: View resume. One label per intent site-wide.

## Style

**Minimalism & Swiss Style** (ui-ux-pro-max match). Brief explicitly retires heavy glass and the wave background.

- Grid-based, high contrast, essential elements only
- Subtle hover 180ms; sharp or soft 1px borders; shadows only when hierarchy needs them
- No neon glows, no AI-purple mesh gradients, no three equal feature cards

## Brand-locked color (PRODUCT.md beats search defaults)

| Role | Token | Hex |
|------|-------|-----|
| Royal | `--color-primary` | `#3E63D6` |
| Neon | `--color-accent` | `#A100E8` / `#E46BFF` |
| Light ground | `--color-ground` | `#F4F5F7` paper mixed 94% with onyx |
| Dark ground | `--color-ground` | `#0C0C0E` onyx |
| Royal text, focus, nav rule | `--color-depth` | `#2E4CB0` / `#8EA4FF` |
| Secondary text | `--color-muted`, `--color-faint` | mixed from onyx, paper, and royal |
| Border | `--color-hairline`, `--color-control-line` | alpha of onyx / paper |

Royal `#3E63D6` for the CTA. Neon purple for the title and the bloom.

## Typography

- **Outfit** for display and controls, **DM Sans** for reading. No mono.
- Sizes come from the `--type-*` tokens in `app/globals.scss`; the ramp is documented in `DESIGN.md`.
- Body measure stays at or under 62ch.

## Shape

One radius system: **20px** surfaces, **8px** controls, chips, and shots, one pill for the theme toggle. No mixed random radii.

## Motion

- Signature: hero film plus one short letterhead stagger (`opacity` + `y`, 520ms). Sections are visible by default.
- No scroll hijack, no marquee. The hero film is the only loop and has a pause control.
- `prefers-reduced-motion: reduce` → short fades only, no film.

## Stack notes (ui-ux-pro-max · nextjs)

- `next/image` for all images; local `/public/projects/*` preferred over signed Supabase URLs.
- `next/font` only.
- `remotePatterns` for remaining remote hosts (new Supabase ref, IFS, worldvectorlogo, etc.).

## Accessibility floor (ui-ux-pro-max + brief fixes)

- Semantic `h1`/`h2`/`h3`
- Selectable text (no `select-none` on body)
- Icon buttons: native `<button>` + `aria-label`, 44px min hit target
- Meaningful `alt` text
- Friendly errors (never raw Postgrest messages)
- No-flash theme script that does not hide `body`

## Anti-patterns (skills + brief)

- Glass / wave as page chrome
- 29-logo skill wall
- Eyebrow over every section (max ~1 per 3 sections; prefer none)
- Em-dashes in copy
- Invented metrics / employers / dates
- Centering everything when variance allows a left-led split hero
