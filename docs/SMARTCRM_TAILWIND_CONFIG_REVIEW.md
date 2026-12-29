# Tailwind config review: should `tailwind.config.ts` be linked?

**Status: variant B (tokens-only) has been APPLIED** in `client/src/index.css` (3 lines: `@config` plus the OS-driven `dark` custom variant). The measurements below came from temporary builds outside the repo; the applied build was then re-measured and matches variant B (the only extra differences, on `/appointments` and `/analytics`, are the calendar date text, because the sandbox clock rolled over a day between runs). Class-driven `dark:` (variant A) is NOT applied and is still a separate decision.

## Problem
`index.css` loads Tailwind v4 with only `@import 'tailwindcss'`. Tailwind v4 ignores `tailwind.config.ts` unless linked with `@config`, so everything defined there is dead: the shadcn colour tokens (`bg-background`, `bg-card`, `bg-primary`, `bg-popover`, `bg-muted`, `text-muted-foreground`, `border-input`, ...), the `tailwindcss-animate` and `@tailwindcss/typography` plugins, and `darkMode: "class"`. Compiled CSS contains zero rules for those token classes, yet ~15 component files use them. Visible result today: shadcn primary buttons render outline-only, cards and dialogs are transparent, tab bars have no pill.

## What linking changes (measured by building three variants and diffing)
Variants: **current**, **A** = `@config` only, **B** = `@config` + `@custom-variant dark (@media (prefers-color-scheme: dark))` to keep `dark:` OS-driven.

| | A: `@config` only | B: `@config` + OS-driven dark |
|---|---|---|
| Rules added / removed / changed | +329 / -138 / 28 | +192 / -1 / 28 |
| Token utilities (`bg-background`, `bg-primary`, ...) | now generated | now generated |
| `dark:` utilities (57 files, ~887 uses) | **switch from OS preference to the app's `.dark` class** | unchanged (OS-driven) |
| `rounded-sm/md/lg` | rewritten, identical sizes (4/6/8 px) | same |
| `duration-*`, `delay-*`, `ease-*` | also set `animation-*` (affects 3 lines; `VoiceProfiles` pulse bars would now honour `delay-75/150`) | same |
| `prose` (2 files), `animate-in`/`fade-in-*` (2 files) | newly styled | same |
| CSS size | 240 KB -> 267 KB raw; 30.1 -> 33.4 KB gzip | 33.4 KB gzip |

(The one "removed" rule in B is `.top-[25%]`, a class deleted from the AI key modal earlier.)

## Pixel comparison (16 routes, 1440 px, reduced motion; % of pixels differing by >24/255 vs current build)
- **OS light, A and B identical:** 12 of 16 routes <=0.02%; `/communication` 1.22%, `/tasks` 0.83%, `/settings/api-keys` 0.43%, `/white-label` **79.7%**. These are the token effects: solid primary buttons, white cards, tab pills. `/white-label` goes from the global purple gradient with see-through cards to a normal white page (presumably the intended design, but it is a big visible change needing sign-off).
- **OS dark, variant A:** `/appointments` 79.9%, `/invoicing` 22.6%, `/pipeline` 91.0%, `/settings/api-keys` 45.8%, `/upgrade` 85.4%, `/white-label` 79.8%. Today, with the OS in dark mode and the app in its light theme, these pages render dark under a light navbar (a mixed theme). Variant A makes them follow the app toggle.
- **OS dark, variant B:** within 0.01-0.83% of current on every route (0.46-0.63% on invoicing/api-keys is the token effect), i.e. dark behaviour preserved.

Screenshots (left current, right linked): `docs/screenshots/config-review/`.

## Not verified
App dark theme itself (toggle on) with `dark:` classes active: 152 files also style via a JS `isDark` flag, so enabling class-driven `dark:` could double-apply or clash. Not tested. Data-filled states were not tested (empty states only). The embedded remote apps are unaffected by this CSS. Only 16 routes were compared, not all 58.

## Recommendation
1. **Apply B** (`@config` + keep `dark:` OS-driven) as its own commit. It fixes the missing tokens with the dark behaviour held constant, so the visible change is limited to token-using components. Needs your OK on the `/white-label` background change.
2. **Decide dark mode separately** (A's class-driven `dark:`): requires a manual review of the app's dark theme on the 57 files before switching.

## Verification after applying
`tsc` 4 errors (same baseline). `vite build` passes; compiled CSS now has `.bg-background` and `.bg-primary` rules, keeps the `prefers-color-scheme: dark` rules, 33.4 KB gzip. Pixel diffs vs the original build match variant B on all 16 routes. `dialog-select` and `InvoicingDashboard` tests pass (8/8). Not tested: the app's dark toggle, data-filled states, the other 42 routes.
