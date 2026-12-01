# Design System — Personal Portfolio

A reference extracted from [rameerez.com](https://rameerez.com/), an indie-developer's
WordPress (custom "orangito" theme) personal site.

## The idea

The site is built on a **workshop / hardware "kit" metaphor**. Think a physical device or
assembly: a `rack` holds metal `plate` panels, each headed by a labelled `strip` with a
numbered badge, small "silk"-printed labels, `key`/`knob` controls, `seat` arrow targets and
a `lamp` indicator. Surfaces are warm paper/ink neutrals with a grain texture, anchored by a
single strong brand orange, and a toggleable dark "finish" (light ↔ black).

The tone is playful and personal (first-person copy, a poked plush-face portrait, hardware
naming), but the execution is precise and restrained.

---

## Colour

All colours are CSS custom properties on `:root`. Everything visual should reference these
tokens rather than hardcoding hex values, so the dark finish works automatically.

### Brand
| Token | Value | Use |
| --- | --- | --- |
| `--color-orange` | `#fa5b01` | primary accent, markers, lamps, focus rings |
| `--color-orange-deep` | `#d44d00` | pressed / recessed orange (switch track) |
| `--color-orange-soft` | `#ff8a3d` | lit orange on dark surfaces |
| `--color-on-orange` | `#0a0a0a` | print on orange |
| `--color-on-dark` | `#ffffff` | print on graphite/steel surfaces |

### Casing (light → dark)
| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `#ffffff` | brightest surface: inputs, lifted cells |
| `--color-plate` | `#f3f2ef` | raised plates / cards |
| `--color-body` | `#e2e1dd` | page background (the casing) |
| `--color-groove` | `#cdccc7` | recesses and 1px dividers between cells |
| `--color-steel` | `#8a8a8c` | mid-grey hardware parts |
| `--color-slate` | `#646568` | labelled strip blocks |
| `--color-graphite` | `#303032` | dark parts: primary keys, knobs |
| `--color-ink` | `#0a0a0a` | primary text + darkest surfaces |
| `--color-paper-warm` | `#fef6ea` | legacy cream band |

### By job (derived, so they invert with the finish)
| Token | Definition |
| --- | --- |
| `--color-text-strong` | `var(--color-ink)` |
| `--color-text` | `color-mix(in srgb, var(--color-ink) 85%, transparent)` |
| `--color-text-muted` | `color-mix(in srgb, var(--color-ink) 60%, transparent)` |
| `--color-text-faint` | `color-mix(in srgb, var(--color-ink) 42%, transparent)` |
| `--color-link` | `var(--color-ink)` |
| `--color-rule` | `color-mix(in srgb, var(--color-ink) 12%, transparent)` |
| `--color-rule-strong` | `color-mix(in srgb, var(--color-ink) 25%, transparent)` |
| `--color-surface` | `var(--color-paper)` |
| `--color-contrast` | `var(--color-ink)` |
| `--color-on-contrast` | `var(--color-plate)` |
| `--color-shine` / `--color-shade` | `#ffffff` / `#000000` (lighting for shadows) |

Selection: black background, white text (inverse on orange surfaces).

### Dark "finish"
Toggled by `data-finish="black"` on `<html>`; persisted in `localStorage` under `finish`.
| Token | Light | Black |
| --- | --- | --- |
| `--color-paper` | `#ffffff` | `#232325` |
| `--color-plate` | `#f3f2ef` | `#19191a` |
| `--color-body` | `#e2e1dd` | `#0b0b0c` |
| `--color-groove` | `#cdccc7` | `#2c2c2e` |
| `--color-steel` | `#8a8a8c` | `#6e6e71` |
| `--color-slate` | `#646568` | `#4c4c50` |
| `--color-graphite` | `#303032` | `#3c3c3f` |
| `--color-ink` | `#0a0a0a` | `#f1f0ed` |
| `--color-shine` | `#ffffff` | `#5a5a5e` |

There is also a `data-finish="white"` variant (plate `#f5f5f3`, body `#ffffff`).
Logo images are inverted (`filter: brightness(0) invert(1)`) in the black finish.

---

## Typography

Loaded from Google Fonts:

- **Inter** (400–900) — body / UI sans.
- **Inter Tight** (500–900) — serif-labelled title fallback.
- **Zalando Sans Expanded** (italic, 200–900) — expanded display accent.

| Token | Value |
| --- | --- |
| `--font-display` | `"Zalando Sans Expanded", "Inter Tight", "Inter", system-ui, sans-serif` |
| `--font-sans` | `"Inter", -apple-system, "Segoe UI", sans-serif` |
| `--font-serif` | `"Inter Tight", Georgia, Cambria, serif` |
| `--font-reading` | `"SF Pro Display", system-ui, "Inter", ...` |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |

Weights: `--weight-display: 800`, `--weight-title: 800`, `--weight-label: 700`,
`--weight-silk: 500`.

Type scale / tracking:
- `--text-silk: 0.6875rem` (11px), line-height `1.25` — small printed labels.
- `--text-silk-sm: 0.59375rem` (9.5px) — smallest labels.
- `--tracking-display: -0.05em`, `--tracking-tight: -0.025em`.
- `--tracking-cap: 0.06em` through `--tracking-silk: 0.11em` for uppercase labels.

Base: `html` is smooth-scrolling and antialiased; `body` uses `--font-sans` at **16px** with
`font-feature-settings: "ss01","cv11"` and `overflow-x: hidden`.

### Type utilities
- `.silk` — uppercase, `--font-display`, 11px, weight 500, `letter-spacing: 0.11em`,
  `--color-text-muted`. Variants: `--strong` (700, ink), `--orange`, `--sm`.
- `.figures` — mono, tabular numerals, for codes/years/counts (`PH–22`, `2022`).
- Display headings use `--font-display` at weight 800 with negative tracking.

---

## Layout

- `.rack` — page column: `display: grid`, `max-width: 86rem` (`--container-rack`),
  centered, `gap: --spacing-gutter`, horizontal padding `--spacing-gutter`.
  Appears in header, main, closer band and footer.
- `--container-reading: 48rem` — max line length for article body text.

### Spacing scale (fluid)
| Token | Value |
| --- | --- |
| `--spacing-gutter` | `clamp(0.625rem, 1.6vw, 1.25rem)` — gap between plates |
| `--spacing-plate` | `clamp(1.25rem, 4.2vw, 3.75rem)` — plate inner margin |
| `--spacing-card` | `clamp(1rem, 2.4vw, 1.5rem)` — card margin |
| `--spacing-masthead` | `2.75rem` — header height |
| `--spacing-knob` | `clamp(3.25rem, 17vw, 4.5rem)` — knob diameter |
| `--spacing-screw` / `--spacing-screw-head` | `0.75rem` / `1.375rem` — screw inset/head |
| `--spacing-pitch` / `--spacing-grain` | `0.75rem` / `12.5rem` — texture tiles |

### Radii
`--radius-plate: 0.625rem` (panels), `--radius-key: 0.25rem` (keys/inputs),
`--radius-cell: 0.125rem` (hairline edges).

---

## Surfaces & elevation

Everything is modelled physically — plates are raised, inputs are recessed, keys are
pressable.

| Token | Effect |
| --- | --- |
| `--shadow-plate` | 1px top highlight + 1px bottom shade + soft drop shadow |
| `--shadow-key` | 2px dark ring + top shine + bottom shade (chunky key cap) |
| `--shadow-key-pressed` | dark ring + inset top shadow (pressed in) |
| `--shadow-recess` | inset shadow + bottom highlight (a hole) |
| `--shadow-knob` | inset top shine + drop shadow (round control) |

The **grain** texture is a generated SVG `feTurbulence` (`--texture-grain`), tiled at
`12.5rem` and blended `soft-light`. It is applied to `body`/`.plate`/`.grain`; its tint flips
for the dark finish.

---

## Components

### Plate
The core panel. `.plate` = rounded (`--radius-plate`), `--color-plate` background, grain,
`--shadow-plate`.
- `.plate--screwed` — four inset corner screws (radial-gradient discs) via `::after`.
- `.plate--sheet` — uses `--color-paper` (a sheet of paper).
- `.plate--edged` — adds a 1px groove ring.
- `.plate--contrast` — inverted colourway (dark band); remaps ink/plate tokens for children.
- `.plate-body` — applies `--spacing-plate` padding.

### Strip (section header)
`.strip` is a flex bar, `min-height: 2.25rem`, bottom groove border, rounded top corners.
- `.strip-no` — numbered badge (01–04), orange background, ink text, mono 11px.
  `--slate` variant is grey.
- `.strip-name` — section title.
- `.strip-note` — right-side meta (hidden until `sm`), with a `lamp`.
- The remaining space is a studded masked texture (`::after`).

### Buttons & controls
- `.key` — hardware key button: graphite face, white print, uppercase display font, chunky
  `--shadow-key`, presses down 1px with `--shadow-key-pressed`. Hover flips to orange.
  Variants: `--orange`, `--light`, `--steel`, `--sm`. Arrow icons slide right on hover.
- `.knob` — round control with gradient lighting, a pointer nub that rotates 132° on hover,
  and a raised cap (`::after`). Variants: `--orange`, `--white`, `--steel`. Used for social
  links.
- `.seat` — 2rem round recessed cell holding an arrow; a hover target for cards/rows.
  On parent hover it becomes orange and the arrow shifts.
- `.switch` / `.switch-thumb` — light/dark finish toggle (orange pill with a sliding thumb).
- `.slot` — recessed text input: paper background, 2px dark ring + inset shadow, orange
  focus ring.

### Indicators
- `.lamp` — 6px round orange dot (a lit LED).
- `.pip` — 6px square orange bullet.

### Hero
`.hero.plate.plate--screwed` > `.hero-grid` (2-column on `md`: copy | stage).
- `.hero-copy` holds the H1, intro paragraphs and an inline newsletter form.
- `.hero-stage` holds `.plush` portrait + `.hero-follow`.
- `.display-1` heading, with `.marker` highlighting a word: a solid orange band painted
  behind the baseline (`linear-gradient` transparent 54%, orange 54–94%, transparent) with
  cloned box-decoration.
- `.plush` — square portrait with a circular orange `.plush-frame` behind it; interactive
  (pokeable face via canvas/face scripts).

### Products / catalogue
`.catalogue` is a 1px-gap grid on `--color-groove` (3 columns on `md`), so cells read as one
machined panel divided by hairlines. Each `.product` is an anchor with a 3-part area layout:
- `.product-top` — mono `.figures` code + year, justified apart.
- `.product-mark` — 7rem logo, black by default (`filter: brightness(0)`), centred.
- `.product-name` — display, weight 800, tight tracking.
- `.product-does` — muted one-line tagline.
- `.product-go` — `.seat` arrow.

Hover: cell lightens to `--color-paper` and the seat turns orange.

### Press row
`.press` flex row with a `.press-label` ("As featured in") and a scrollable `.press-row` of
`.press-mention` items. Logos are black-filtered at 70% opacity, 100% on hover; each has a
small external `press-archive` link.

### Newsletter
An inline form (`.newsletter-inline`) of `input.slot` + `button.key--orange`; on success the
form cross-fades in place into a check confirmation (`.newsletter-inline-done`), pinning the
container height so the layout doesn't jump. State classes: `is-pending`, `is-error`,
`is-success`, `is-leaving`, `is-subscribed`.

### Footer / closer
A dark `.plate--contrast.plate--screwed` closing band (`.closer`) with the newsletter pitch,
then `.site-footer` with a `.footer-panel`: "Write to me" email, a row of `.knob` social
links, and copyright. A `.blocks` strip (coloured flex cells sized with `--w`) mimics a
device's back-panel vents.

---

## Motion

Motion is small and physical, reinforcing the hardware feel.
- Keys press 1px with an eased shadow change (`80ms`).
- Arrows translate 1–3px on hover (`200ms`); knob pointer rotates 132°
  (`380ms cubic-bezier(0.3,1.5,0.5,1)`); switch thumb slides (`180ms`).
- Product/seat colour transitions `120–160ms`.
- Respect `prefers-reduced-motion` for the newsletter swap.
- Focus is always visible: `outline: 2px solid var(--color-orange); outline-offset: 4px`.

---

## Page structure (homepage)

1. **Header** — `.site-header` > `.rack` > `.masthead`: brand (avatar + `@handle`),
   nav tabs (About, Blog), theme `.switch`. Scroll-aware (`nav-scroll` controller).
2. **Hero** — name headline with marker, intro paragraphs, inline subscribe; portrait stage
   with speech-bubble CTA and "Follow me on X".
3. **Press** — "As featured in" logo row.
4. **01 — Some things I've built** — 3-product catalogue + horizontally scrolling project
   shelf + "+40 other projects" key.
5. **02 — About** — title, prose, `.points` list with `.pip` bullets, captioned figure
   ("Fig. 1").
6. **03 — Newsletter** — sheet-style plate pitch with inline form.
7. **04 — Blog** — `.post-list` of post rows (date, title, excerpt, seat) + "See all" key.
8. **Closer** — dark contrast plate with newsletter band.
9. **Footer** — email, social knobs, copyright, decorative `.blocks`.

---

## Design principles to carry over

- **Physical, honest surfaces**: raise what's interactive (plates, keys), recess what you
  type into (slots, seats), and keep lighting consistent (top light, bottom shadow).
- **One accent**: orange is the single loud colour; everything else is neutral paper/ink.
  Use it for the brand mark, indicators, focus, and hover states only.
- **Labels as hardware**: uppercase mono/expanded labels, numbered section strips, tabular
  figures — treat metadata as silkscreen print.
- **Token-driven theming**: never hardcode colours; derive everything from the palette so
  the light/black finish swap is free.
- **Texture, not flatness**: a subtle grain over every surface keeps it tactile.
- **Small, physical motion**: short eased presses, nudges and rotations — never bouncy or
  decorative for its own sake.
- **Accessibility**: visible 2px orange focus rings, `sr-only` labels, skip link, and
  reduced-motion handling.