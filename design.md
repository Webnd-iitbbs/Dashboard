# WebnD Dashboard: Design System

## 1. Overview
A dark, flat, content-first interface in Storybook's shape language: one friendly type family, pill controls, small-radius cards, 1px hairlines and no drop shadows. Yellow is the only brand accent.

Two densities share the same tokens:
- **Marketing** (landing, login, register): spacious, large headlines, soft yellow glow.
- **App** (member, mentor, admin, settings): compact, quiet, scannable.

## 2. Colors
The existing theme. Do not change or add brand colors.

| Variable | Value | Use |
|---|---|---|
| `--wd-black` | #0D0D0D | Page background |
| `--wd-surface` | #111111 | Sidebar, header, inputs |
| `--wd-charcoal` | #1A1A1A | Cards, modals |
| `--wd-gray` | #2A2A2A | Borders, dividers, tracks |
| `--wd-muted` | #888888 | Secondary text |
| `--wd-white` | #F5F5F5 | Primary text |
| `--wd-yellow` | #F5C518 | Primary action, links, active state, XP |
| `--wd-yellow-dark` | #C49A00 | Primary hover |
| `--wd-yellow-light` | #FFF3B0 | Rare highlight |

Already used in the code, to be named as variables:
- `--wd-hover` #1E1E1E: row and control hover.
- `--wd-danger` #EF4444: errors, rejected, suspended, destructive actions.
- `--wd-success` #22C55E: completed, approved, active.

Text on yellow is always `--wd-black`. Never use greys darker than `--wd-muted` for text.

## 3. Typography
Font: **Nunito Sans** (400, 500, 700, 800) via `next/font`. Code and URLs use `--font-mono`.

| Token | Size / line | Weight | Use |
|---|---|---|---|
| display | 56/64 (36/44 mobile) | 800 | Landing hero |
| section | 36/44 (28/36 mobile) | 700 | Landing section titles |
| page-title | 28/36 | 700 | App page titles |
| heading | 20/28 | 700 | Section and card group titles |
| stat | 32/40 | 800 | Stat numbers (tabular figures) |
| body | 16/26 | 400 | Prose |
| body-sm | 14/20 | 400 | Tables, cards, nav |
| label | 14/20 | 700 | Buttons, active nav |
| caption | 12/16 | 500 | Badges, metadata |
| eyebrow | 12/16, 1.2px tracking, uppercase | 700 | Small group labels |

## 4. Layout
- Spacing on a 4/8px scale: 4, 8, 12, 16, 24, 32, 48, 96.
- App shell: 248px sidebar, content max 1200px, page padding 32px (16px mobile).
- Page order: title and subtitle with primary action on the right, then stats, then main content.
- Grids: stats 4 > 2 > 1; cards 3 > 2 > 1.
- Breakpoints: 640, 768, 1024, 1280. Below 1024 the sidebar becomes a drawer.
- Touch targets at least 40px. No horizontal page scroll.

## 5. Shape and Depth
- Radius: 4px tags, 6px inputs and nav items, 8px cards, 12px modals, full for buttons and badges.
- Depth comes from surface steps and 1px `--wd-gray` borders. No card shadows.
- Sticky headers: 70% `--wd-black` with backdrop blur.
- Marketing hero only: radial glows of yellow and yellow-dark at 8-18% opacity.

## 6. Components
**Buttons** (40px, pill, label type)
- `primary`: yellow fill, black text; hover yellow-dark. One per view.
- `secondary`: transparent, 1px gray border, white text; hover `--wd-hover`.
- `ghost`: text only, for row actions.
- `danger`: transparent, red border and text.
- All have hover, focus-visible, disabled and loading states.

**Inputs**: 44px, surface fill, 1px gray border, 6px radius, visible label, yellow focus ring, error text below. Search fields are pills with an icon.

**Cards**: charcoal fill, gray border, 8px radius, 24px padding. Clickable cards turn the border yellow at 40% on hover.
- `stat-card`: caption label, stat number, one-line context, small icon.
- `task-card`: title, status badge, tech tags, deadline, XP. Selected: yellow border.
- `resource-card`, `person-card`: icon or avatar, name, two-line description, footer metadata.

**Badges** (pill, caption, 10% tint of the text color, always with a word)
- Pending: muted. Submitted and Under review: yellow. Completed: green. Rejected, Overdue, Suspended: red.

**Navigation**
- Sidebar: surface fill, icon plus label, 40px items. Active: yellow text on 8% yellow tint. User block and Logout at the bottom, showing the real role.
- Tabs: 2px yellow underline on the active tab.

**Tables**: eyebrow headers, 52px rows, hairline dividers, row hover, numbers right-aligned. Below 768px, rows become cards.

**Leaderboard**: flat podium for the top three with a yellow border on first place; the current user's row has a yellow tint.

**Modals**: charcoal, 12px radius, 70% black overlay, sticky title and actions, Escape to close, focus trapped. Full-screen on mobile.

**States**: every data view has loading skeletons, an empty state (icon, sentence, action) and an error state with retry.

## 7. Motion
150-200ms ease for color and border changes; modals and drawers fade and slide. No tilted cards, no cursor effects inside the app. Respect `prefers-reduced-motion`.

## 8. Do and Don't
**Do**
- Use CSS variables, never raw hex values in components.
- Reuse shared components across all three roles.
- Keep yellow for actions, active states and XP.

**Don't**
- Add new accent colors, gradient fills or card shadows.
- Mix Syne, DM Mono, Inter or Arial with Nunito Sans.
- Show placeholder or invented data to fill a layout.
- Use color as the only signal of status.
