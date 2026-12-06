# Exclusive Tint — Design System

Locked system. Every page shares these tokens; do not add literal colours or fonts outside `src/app/globals.css`.

Applied with [Hallmark](https://github.com/Nutlope/hallmark) (anti-AI-slop floor, one idea per screen, real content) and [Emil Kowalski's skills](https://github.com/emilkowalski/skills) (easing, motion performance, microinteraction craft).

## Direction

Warm near-black automotive studio. One amber signal, editorial grotesque headings, photography and real specs carry the page. No gradient text, particles, glow halos, eyebrows or tracked-capital labels.

## Tokens

| Token | Role |
| --- | --- |
| `--canvas` | Page background |
| `--surface` / `--surface-raised` | Panels and media beds |
| `--ink` / `--muted` / `--subtle` | Three-step text hierarchy |
| `--line` / `--line-strong` | Hairlines and control borders |
| `--accent` / `--accent-hover` / `--accent-ink` / `--accent-soft` | Single signal colour and its on-colour |
| `--on-media` / `--media-veil` | Text and veil over photographs |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |

Light mode remaps the same tokens under `html[data-theme="light"]`. The public site uses token utilities only (`bg-canvas`, `text-muted`, `border-line`, `bg-accent`…). The legacy admin surface keeps a compatibility remap.

## Type

- Display: `--font-display`, headings 600 weight, tracking `-0.02em`.
- Body: `--font-sans`, 16px minimum, measure capped near 65 characters with `max-w-[46ch]` / `max-w-[52ch]`.
- Numbers use `.spec-num` (`tabular-nums`).
- Labels are sentence case, one step smaller, never tracked capitals.

## Layout

- `.container-page`: max 80rem, gutters grow at 768px and 1280px.
- Hero headline, sentence and primary action fit at 1280 × 800.
- Image grids use single-fraction tracks (`minmax(0, 1fr)`); headings carry `overflow-wrap: break-word; min-width: 0`.
- `overflow-x: clip` on `html` and `body`.

## Motion

- Ease-out enter, 150–200ms; no `transition: all`.
- `transform` and `opacity` only; buttons compress to `scale(0.97)` on `:active`.
- One reveal at most; everything is visible with reduced motion and without scripting.
- Every control has an instant `:focus-visible` ring.

## Components

| Class | Use |
| --- | --- |
| `.btn` | Shared control base (padding, radius, easing, active scale) |
| `.btn-primary` | The single primary action |
| `.btn-ghost` | Secondary action |
| `.field` | Inputs and selects |
| `.spec-num` | Any changing number |

One primary button style per page. Cards are never nested. Icons come from `lucide-react`, never emoji.
