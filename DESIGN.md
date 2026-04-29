# Design system: India–NZ Import Tool

## Visual theme (scene)

A founder sits at a desk in **daylight**, laptop open, cross-referencing this tool with customs PDFs and email. The UI should feel like **warm paper and ink**: low glare, generous line height in body copy, and a single deep green anchor for “do this next” actions. Not a night-mode observability product.

## Color strategy

**Restraint:** Tinted neutrals across ~90% of surfaces; **forest green** as the only saturated accent for primary buttons, key metrics, and section emphasis. No pure `#000` or `#fff`: all neutrals lean slightly warm (hue ~80–100) or green (accent).

| Token        | Role                          | OKLCH (approx.)              |
|-------------|-------------------------------|------------------------------|
| `canvas`    | Page background               | `oklch(0.96 0.012 82)`      |
| `parchment` | Hero / callout bands          | `oklch(0.93 0.028 82)`      |
| `surface`   | Cards, panels                 | `oklch(0.99 0.006 82)`      |
| `forest`    | Dark bands, primary buttons   | `oklch(0.22 0.04 158)`      |
| `ink`       | Primary text                  | `oklch(0.21 0.016 48)`      |
| `ink-muted` | Secondary text                | `oklch(0.42 0.018 48)`      |
| `accent`    | Links, secondary emphasis     | `oklch(0.42 0.09 156)`      |

Selection highlight uses accent fill with near-white foreground (tinted, not `#fff`).

## Typography

- **Font:** Geist Sans for UI and body; Geist Mono for codes and numeric hashes where monospace helps.
- **Scale:** Hero title `text-4xl`–`md:text-7xl` with tracking tight on large sizes; body `text-base` with `leading-7` minimum; section headings `text-2xl` with `tracking-tight`.
- **Measure:** Primary marketing blurb capped around **65ch**; long compliance notes may use full column width inside panels only when necessary.

## Layout and spacing

- **Vertical rhythm:** Section gaps `space-y-8` page-level; inside panels prefer `gap-4`/`gap-5` grids over stacking identical card heights everywhere.
- **Radii:** Vary **`rounded-2xl`** vs **`rounded-3xl`** so every block is not the same silhouette; avoid nesting multiple rounded rectangles with the same radius (one container per hierarchy level).
- **Width:** Content max width `max-w-7xl` for dashboard; product detail `max-w-5xl`.

## Motion

Ease-out curves only for hover/focus (no bounce). Prefer `transition-colors` on interactive elements; avoid animating layout properties.

## Components

- **Panels:** White or `surface` background, `border` at low contrast (`ink` at ~8% opacity or stone equivalent), subtle shadow optional.
- **Primary button:** `bg-forest` (or emerald-900 token-mapped), `text-stone-50`, visible focus ring.
- **Danger / warning chips:** Amber and rose tones used sparingly for risk and caveat callouts only.

## Impeccable alignment

Uses shared design laws from `@pbakaus/impeccable`: no gradient text for emphasis, no decorative glass blur stacks, side-stripe accents avoided in favor of full borders or tinted backgrounds.
