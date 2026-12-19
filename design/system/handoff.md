# Handoff

For the coding agent that builds this into `index.html` (one file, plain CSS, vanilla JS, no build step). Copy `design/tokens.css` into the app's `<style>` (replacing the `body{--bg…}` and `body.dark{…}` blocks), then the `rp-` rules you need from `components/bundle.css`, and replace the old selectors listed in the change list. Token names only below; values live in tokens.css.

## Component specs (summary)

Full rules, states and phone differences are in each component card.

| Component | Size | Padding | Radius | Type | Colours | Phone |
|---|---|---|---|---|---|---|
| Button | `c-md` (sm `c-sm`, lg `c-lg`) | 0 `sp-3` | `r-md` | `t-base` 500 | primary `accent-bg`/`on-accent`; secondary `bg` + `line`; ghost `ink2`; danger `red` | min `c-tap` |
| Chip | `c-sm` | 0 `sp-3` | `r-pill` | `t-sm` 500 | `line` border, `ink2`; on: `accent` border, `accent-soft` | 36px + 4px hit margin = 44 |
| Back button | `c-md` | 0 10 0 6 | `r-md` | `t-base` 500 | `accent` on `soft`, hover `accent-soft` | `c-tap` |
| Top bar | 48px | 0 `sp-3` | — | tabs `t-base` 500 | `bg`, `line` bottom; tabs `ink2`, current `hover` + `ink` | replaced by phone bars |
| Phone top bar | 52px | 0 4 0 8 | — | title `t-md` 600 | `bg`, `line` bottom | — |
| Bottom bar | items 52px; camera 64×52 | 6 8 + safe area | camera `r-lg` | `t-xs` 500 | items `ink2`, current `ink` + `accent` icon; camera `accent-bg` | — |
| Menu | rows `c-md` | 6; rows 6 10 | `r-md`; rows `r-sm` | `t-base`; desc `t-xs` | `pop`, `sh-2`; desc `ink2`; danger `red` | opens as sheet |
| Dialog | 480 (wide 600) | head 16 12 8 24; body 8 24 16; foot 12 24 24 | `r-lg` | title `t-md` 600 | `pop`, `sh-2`, `scrim` | sheet: full width, top `r-lg`, handle, 44px buttons |
| Card | — | `sp-4` | `r-lg` | title `t-base` 600 | `bg`, `line` | full width, stacked |
| Section card | — | `sp-4` | `r-lg`; icon box `r-md` | `t-md` 600; sub `t-sm` | `line`; icon `accent` on `soft`; hover `accent` border + `sh-1` | one column |
| Row | min 40 | 6 `sp-2`, gap `sp-3` | `r-md` | title `t-base` 500; sub `t-sm`; meta `t-xs` | `ink`, `ink2`; hover `hover` | min 44 |
| Input | `c-md` (lg `c-lg`) | 0 10 | `r-md` | `t-base` | `soft` fill, `line` border; focus `focus` | 44, `t-md` |
| Big search | 52 | 0 `sp-4` | `r-lg` | `t-lg` 500 | `bg`, `line`, `sh-1` | 48, `t-md` |
| Checkbox | 18 | — | `r-xs` | label `t-base` | `line-strong` edge; checked `accent-bg` | 22 in 44 row |
| Segmented | track 28; segment 24 | 2; 0 `sp-3` | `r-md` / `r-sm` | `t-sm` 500 | `soft` track; selected `bg` + `sh-1` | 44 |
| Property row | min `c-md`; key col 148 | value 0 `sp-2` | `r-sm` | `t-base` | key `ink2`; empty `ink3` | key col 112, 44 |
| Section pill | 24 (sm 20) | 0 `sp-3` | `r-pill` | `t-sm` 600 | filled `s-*` + `on-label`; outlined `s-*` ring | same |
| Bracket | line 2px, 180 wide | left 22 | bottom-left `r-lg` | body `t-md`/1.6 | `s-*` | same |
| Toast | — | 10 8 10 16 | `r-md` | `t-base` | `inverse-*`, `sh-2` | above bottom bar |
| Progress ring | 56, stroke 4 | — | round cap | `t-sm` 600 | `line` track, `success` (`warning` < 50%) | same |
| Event chip | 28 | 0 `sp-3` | `r-pill` | `t-sm` 500 | `hero-chip-*`; new `accent-bg` | 36px + 4px hit margin = 44 |
| Status pill / due | 22 | 3 `sp-2` / 2 `sp-2` | `r-pill` / `r-sm` | `t-xs` 500 | success / warning / danger pairs | same |
| Lock badge | 22 | 0 8 0 6 | `r-pill` | `t-xs` 500 | `ink2` on `soft` | same |
| Banner | — | 10 `sp-3` | `r-md` | `t-sm` | `soft`, `line`; offline icon `warning` | same |
| Sync dot | 8 mark in `c-md` | 0 `sp-2` | — | `t-xs` | success / accent / `ink3` ring / red diamond | word hidden except problem |
| Avatar | 20 / 28 / 32 | — | `r-pill` | `t-xs` 600 | `hover`, `line`, `ink2` | 44 target |
| Hero | min 232 | 24 32 | `r-lg` | title `t-3xl` 700 | `art-*`, `hero-*` | title `t-2xl`; buttons full width |

## Motion spec

| What | Animation | Duration | Easing | Reduced motion |
|---|---|---|---|---|
| Button, chip, tab hover | background/colour | `dur-fast` | `ease` | instant |
| Button press | scale .97 | `dur-fast` | `ease` | none |
| Menu open | fade + 4px drop, scale .98 → 1 | `dur-fast` | `ease-out` | appears |
| Dialog open | fade + 8px rise, scale .98 → 1; scrim fade | `dur` | `ease` | appears |
| Sheet open (phone) | slide up from 40% | `dur-slow` | `ease` | appears |
| View change (Home, Notebook, Search, page) | fade + 6px rise | `dur` | `ease` | instant |
| Toast in | fade + 12px rise | `dur` | `ease` | appears |
| Job ticked | box pops (scale 1.2), title strikes, row fades and folds | `dur-slow` | `ease` | row removed at once |
| Message "Got it" | height and opacity fold | `dur-slow` | `ease` | removed at once |
| Segmented change | thumb background/shadow | `dur-fast` | `ease` | instant |
| New section added | fade + 8px rise | `dur` | `ease` | appears |
| Progress ring | stroke fills from 0 | `dur-slow` | `ease` | drawn full |
| Saving dot | opacity pulse | 1.2s loop | ease-in-out | static dot |
| Photo uploading | image at 55% opacity, dashed outline (no pulse) | — | — | same |

Home cards no longer stagger in. Nothing moves on its own except the saving dot. Implement with the `--dur*` tokens so the reduced-motion block in tokens.css (durations → 0) plus `components/bundle.css`'s `@media (prefers-reduced-motion: reduce)` turn everything off.

## Change list against today's app

Priority: **must** (inconsistency, accessibility or Kyle's phone flow), **should** (clear improvement), **nice**.

| # | Change | Screen | Priority |
|---|---|---|---|
| 1 | Replace `body{--…}` / `body.dark{…}` with `design/tokens.css` (new values for `ink2`, `ink3`, `accent`, `red`, four light label colours, two dark label colours) | All | must |
| 2 | One back button (`rp-back`) on pages and folders, desktop and phone; remove `.crumb` grey path and `.sl` separators | Page, Notebook folder | must |
| 3 | Primary buttons become `rp-btn--primary` (blue). `.go`, `dialog .primary`, `.cbtns .primary`, `.tinv.pri`, `.sendmsg`, `.snapbtns .primary` all map to it | Sign in, dialogs, Team, Add photo | must |
| 4 | + New becomes a secondary button (`.newb` → `rp-btn--secondary`) | Top bar | must |
| 5 | Meta text (times, counts, "Edited 45 min", card counts, due dates) moves from `ink3` to `ink2` | Home, Search, Page | must |
| 6 | White text on Problem, Test, Reflection, Research pills passes with the new `s-*` values; dark pills use `on-label` (near-black) text | Page, Search, Help | must |
| 7 | Every tap target ≥44px on coarse pointers (tab close, checkboxes, chips, menu rows, property rows, icon buttons) | Phone | must |
| 8 | Camera button: `accent-bg` instead of ink, 64×52 | Phone bottom bar | must |
| 9 | Hover-only controls (job delete, section card ⋯, code block buttons) get a visible or long-press route on touch | Home, Notebook, Page | must |
| 10 | Dialog titles match menu labels: "Export PDF" → "Print or save as PDF"; "Notebook check" → "Event ready" card opening "Competition check" | Home, dialogs | must |
| 11 | Sync dot: saving is a pulsing blue dot with "Saving…"; offline a hollow ring with "Offline"; problem a red diamond with "Not saved" | Top bar | must |
| 12 | One row (`rp-row`) for `.tp`, `.rc`, `.pg`, `.td`, `.res`, `.trow`, `.chk`, `.crow` | Home, Search, Team, Competition check | should |
| 13 | Text arrows removed: "2 pages →", "See all →"; links use `rp-link` + `right` icon | Notebook, Home | should |
| 14 | Radii reduced to `r-xs`/`r-sm`/`r-md`/`r-lg`/`r-pill`; cards and dialogs 12 (dialogs were 14, hero 14, notebook cards 16) | All | should |
| 15 | Type sizes snapped to the 8-step scale (13.5 → 14, 12.5 → 13, 11.5 → 12, 15 → 16, 10.5 → 12) | All | should |
| 16 | Event ready counts what is done: "21 of 54 entries ready"; ring uses `success`, `warning` below 50% | Home | should |
| 17 | Notebook section cards: grid card with 40px icon box, "38 pages", `right` chevron, lock badge; ⋯ moves to right-click / long-press | Notebook | should |
| 18 | Search result rows: path on its own line, small section pill in the snippet, `accent-soft` marks | Search | should |
| 19 | Phone Home stacks cards (Jobs, Event ready, Messages, Recent) instead of the `.switcher` tabs | Home (phone) | should |
| 20 | Dialogs: one head (title + `x`), footer only with an action, sheet on phones for every dialog including Team and Competition check | Dialogs | should |
| 21 | Toast uses `inverse-*` tokens; remove the old `.toast` rule | Toast | should |
| 22 | Status pills and due chips use the success/warning/danger token pairs (remove raw `#fbf3db`, `#946200`, `#fdebec`, dark variants) | Team, Jobs | should |
| 23 | Hero: tokenised art colours and hero buttons; "new messages" chip uses `accent-bg`; title 40px desktop, 28px phone | Home | should |
| 24 | Motion durations reduced to `dur-fast`/`dur`/`dur-slow`; remove Home card stagger and photo pulse | All | should |
| 25 | Print: meta text `p-meta` #666 instead of #888; Test badge #b35000 | Print | should |
| 26 | Focus ring: 2px solid `focus`, 2px offset, on every focusable element (today only some dialogs and sign-in input) | All | should |
| 27 | Rich menu rows 36px icon boxes (were 40), descriptions in `ink2` | R menu, + New | nice |
| 28 | Locked tab shows a 14px lock after the title; locked page hides (not disables) editing controls | Tabs, Page | nice |
| 29 | Offline banner on the current page once per session | Page | nice |
| 30 | Add photo flow as three short steps on phones (page → section → caption) with today's practice preselected | Add photo | nice |

## Later ideas

Not designed here (no new features); listed for Archer to decide.

- A "Retake" action right after a photo uploads, for blurry shots at practice.
- Showing which teammate is editing the same page right now.
- A per-person weekly summary of hours on Home.
- Offline queue detail ("3 photos waiting to upload") inside the sync dot's popover.
- Keyboard shortcuts list (only Ctrl K exists today).

## Open questions for Archer

1. Primary buttons move from black to blue so the main action is obvious and matches the back button. OK, or keep black primaries and use blue only for navigation?
2. Input borders: keep the light hairline (calm, but below 3:1) or darken to `line-strong` (clearer, a bit heavier)?
3. Print colours stay exactly as today's printouts (Build stays #0b57d0 in print while the screen uses #0b6e99). Keep that, or align print to screen colours for new printouts?
4. Phone Home: stacked cards (proposed) or keep the tab switcher under the hero?
5. Should "Invite your team" stay on the hero for Archer, or move into the Team dialog only once most people have joined?
