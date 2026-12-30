# Dark mode review

**Status: review, plus option 1 applied (see "Applied: option 1" at the end).** Measured on the current build (`400f22d`) with the local dev login, empty-state data, 1440 px, 14 routes (10 logged-in with the theme toggle, 4 public without one). Automated axe-core (WCAG 2.x A/AA) plus screenshots.

## How dark mode works today
- Two independent switches exist:
  1. **App toggle** (`ThemeContext`): sets `html.dark` and a JavaScript `isDark` flag. Used by 130 files via `isDark ? ... : ...` ternaries.
  2. **`dark:` utility classes** (57 files): follow the **operating system** setting (`@custom-variant dark (@media (prefers-color-scheme: dark))`, kept that way when the Tailwind config was linked so behaviour did not change). They ignore the toggle.
  40 files use both, 90 use only `isDark`, 17 use only `dark:` (largest: `OpenClawPage`, `UpgradePage`, the ModuleFederation loaders, `ShortcutHelpDialog`).
- `ThemeContext` has a comment-marked **"TEMPORARY FIX: Force light mode startup"** that deletes any saved theme on every load, so the app always boots light and the toggle choice is not remembered across reloads. Its history/reason is not documented; removing it is a product decision.
- Public pages (landing, features, sign-in) have no toggle; they follow the OS only via `dark:` classes where present.

## Measurements (14 routes; axe violation nodes)
| OS scheme | App theme | Routes affected | Nodes | What the user sees |
|---|---|---|---|---|
| light | light | 0 | 0 | Intended look |
| **dark** | light | 3 (dashboard, invoicing, white-label) | 9 | **Mixed**: `dark:` classes switch on under a light app (for example `dark:text-white` headings on a light background) |
| light | **dark** (toggle) | 8 of 10 | 60 | App dark theme, half implemented (below) |
| dark | dark | 8 of 10 | 65 | Same as above, `dark:` classes also active |

(An earlier 58-route scan with the OS in dark mode and the app light found 16 routes / 43 nodes failing at 390 px and 18 routes / 56 nodes at 1440 px.)

### App dark theme (toggle on), by route
| Route | Nodes | Cause (measured) |
|---|---|---|
| `/appointments` | 23 | Calendar widget keeps white background but gets near-white text (`#f8fafc` on `#ffffff`, 1.04:1): effectively invisible |
| `/dashboard` | 16 | `text-gray-400/500` on dark cards (3.4 to 4.5:1); red-400 badges 3.6 to 4.0:1; "Welcome to Smart CRM" `dark:text-gray-400` rendering `#4a5565` on `#101828` (2.3:1) |
| `/tasks` | 9 | Stat labels `gray-400` on **white** cards (2.6:1): cards never go dark while the page does |
| `/white-label` | 6 | White headings and labels on light-grey cards (`#ccced1`, 1.5:1) |
| `/invoicing`, `/communication`, `/analytics`, `/settings/api-keys` | 1 to 2 each | Same pattern |

Screenshot (`docs/screenshots/dark-mode-review/app-dark-toggle-8-routes.jpg`, top row dashboard / contacts / tasks / communication, bottom row analytics / invoicing / white-label / appointments) shows the larger visual problem that axe only partly counts: **most pages are half-dark**. `/tasks` has white stat cards under a dark header; `/communication` is a white page with black cards; `/invoicing` is white on top and navy below; `/white-label` has black inputs on light grey cards; `/appointments` stays light. `/contacts` renders blank in this sandbox (remote app unreachable), so it could not be judged.

### Coverage
Of 79 app page files (excluding demos and landing), 24 contain neither `isDark` nor `dark:` (for example `Dashboard`, `Contacts`, `CommunicationHub`, `AITools`); some of those delegate to components that do handle dark, so this is an upper bound on pages with no dark support, not an exact count.

## Interpretation
The OS-dark case is a **bug**: a user whose OS is dark sees a half-dark light app, in the default (forced-light) state. The app-dark case is an **unfinished feature**: the toggle works, but most pages were not designed for it. These are two different problems with different fixes.

## Options
1. **Stop OS dark from leaking (recommended first, small).** Make `dark:` follow the app's `html.dark` class instead of the OS (`@custom-variant dark (&:where(.dark, .dark *))`, the "variant A" from `SMARTCRM_TAILWIND_CONFIG_REVIEW.md`). Expected effect, inferred from the matrix and **not yet built and measured**: (OS dark, app light) becomes identical to (OS light, app light), which measured 0 violations; toggle users get roughly today's (OS dark, app dark) rendering (65 nodes on this sample versus 60 now). Risk: 40 files that use both systems may double-apply or clash for toggle users; needs the same before/after pixel comparison used for the config link before merging.
2. **Finish the dark theme page by page.** Fix the half-dark pages listed above (about 8 on this sample; likely 20 or more overall) by moving them to theme tokens (`bg-card`, `text-foreground`, `text-muted-foreground`, now live) instead of hard-coded `bg-white` / `text-gray-*` plus `isDark` ternaries. Large effort; cannot be verified against real data here.
3. **Hide the toggle until it is finished.** Cheapest way to stop users reaching the broken state; removes a visible feature, so it needs your call.
4. **Remove the forced-light startup** only after 1 and 2, otherwise users would be returned to the broken state on every load.

## Not verified
Pages with real data, hover/focus/disabled states in dark, the embedded remote apps (they receive only a `SET_THEME`/`WL_THEME_CHANGE` message and are separate codebases), 390 px dark layouts, and the 44 routes outside the 14-route sample.

## Applied: option 1 (`dark:` follows the app toggle)
**Change:** one line in `client/src/index.css`: `@custom-variant dark (&:where(.dark, .dark *));` replaces the `prefers-color-scheme` media query, so `dark:` utilities respond to `html.dark` (set by `ThemeContext`) and ignore the OS setting. Nothing else changed.

**Measured on the new build (same 14-route matrix, 1440 px, axe + pixels):**
| OS scheme | App theme | Before | After |
|---|---|---|---|
| light | light | 0 nodes | 0 nodes |
| **dark** | light | 3 routes / 9 nodes, half-dark pages | **0 nodes, pixel-identical (0.0%) to OS light on all 14 routes** |
| light | dark (toggle) | 8 routes / 60 nodes | 8 routes / 65 nodes |
| dark | dark (toggle) | 8 routes / 65 nodes | 8 routes / 65 nodes |

- Toggle off, OS light: pixel-identical to before on all 14 routes (0.0%).
- Full scans, app light: **58/58 authenticated routes clean with the OS in dark mode and in light mode** (the OS-dark scan previously had 16 failing routes), and 18/18 public routes clean with the OS in dark mode.
- Toggle on: three pages now pick up their `dark:` styles, as intended: `/appointments` (80% of pixels changed; calendar and slot text now visible instead of near-invisible), `/settings/api-keys` (45%; dark page background) and `/invoicing` (22%). Compare images: `docs/screenshots/dark-mode-review/toggle-before-after.jpg` (left = before, right = after).
- The toggle-on contrast count rose from 60 to 65 nodes because pages that used to ignore the toggle now show their `dark:` colours; the toggle-on theme is still half finished (option 2).

**Behaviour changes to be aware of:**
- Visitors whose OS is in dark mode no longer get partly dark styling on pages that use `dark:` classes (landing, auth, upgrade, OpenClaw, loaders). Those pages are now always light unless the app toggle is on. Public pages have no toggle.
- The 17 files that use only `dark:` classes now follow the toggle too. The embedded remote apps are unaffected.

**Still open:** the half-finished toggle-on theme (option 2), whether to hide the toggle meanwhile (option 3), and the forced-light startup in `ThemeContext` (option 4). Tests: `tsc` unchanged (4 baseline errors); `KPICards`, `MetricsCards` and `RecentActivity` tests fail identically on the untouched tree (3 tests), the other 7 files in the dark/theme sample pass.
