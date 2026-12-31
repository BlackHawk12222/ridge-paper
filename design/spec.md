# Ridge Paper design spec

Handoff for the coding agent. Files: `design/tokens.css` (tokens), `design/system.html` (every token and component, light and dark), `design/screens.html` (every main screen, desktop and phone, light and dark), this spec. Component CSS lives in the `<style>` of system.html (the `rp-` rules); copy what you need into index.html. The same system is published as a Design System artifact.

## Summary

**What changed and why.** The look is main’s notebook design (black text on white, notebook colour, glass on what floats), and every value comes from one token set: 7 radii instead of 11, 8 type sizes instead of 22, 3 motion durations instead of 15, and no raw colours outside `tokens.css`. Each job has one pattern (one back button, one row, one dialog/sheet, one primary button). Contrast now passes AA in both themes with the same label hues. Phones get 44px targets, an ink camera button in the bottom bar and sheets for every overlay.

**Top 10 changes by impact**

1. Tokens replaced with `design/tokens.css`: AA contrast for secondary text, icons, the accent and four label colours (must).
2. One back button everywhere; grey breadcrumbs removed (must).
3. One primary per screen, in ink; + New becomes secondary (must).
4. 44px tap targets and no hover-only controls on phones (must).
5. Times and counts move from `ink3` to `ink2` so they can be read (must).
6. Dialog titles match the menu item that opens them; one name per thing (must).
7. Sync dot readable without colour: shape + word; saving pulses in the accent, not amber (must).
8. One list row for every list (Home, Search, Team, Competition check) (should).
9. Radii, type sizes and motion snapped to the scales (should).
10. Event ready counts what is done ("21 of 54 entries ready") (should).

## Pattern rules

Use X for Y, never Z. These are the rules the app follows everywhere.

- **Back navigation** is always the `rp-back` button with the parent's name ("‹ Practices"). Never a grey path, slashes, "›" chains or text arrows.
- **Top-level navigation** is the top bar on desktop (R menu, Home icon, Notebook, Search, page tabs) and the bottom bar on phones (Home, Notebook, camera, Jobs, Search). Never a sidebar, never both bars on one device.
- **Home tab** is always icon-only with `aria-label="Home"`. **Notebook** and **Search** always show their labels. Page tabs always show icon, title and ×.
- **The main action** is one `rp-btn--primary` on the right of a footer or toolbar, or `rp-btn--hero` on Home. Never two primaries, never a primary inside a card.
- **Creating things** goes through **+ New** (Today's practice, Add photo, Blank page, templates). Never a second create button elsewhere in the top bar.
- **Photos** start from the camera (phone bottom bar), Add photo (hero), Photo (page header) or + New, and always open the same Add photo flow: page, section, caption. Never a different photo picker per place.
- **Overlays** are `rp-dialog` centred on desktop and `rp-sheet` from the bottom on phones (≤760px). A dialog's title is exactly the label of the menu item that opened it. Never a full-page settings screen.
- **Menus** are `rp-menu`: rich (icon box, title, description) for the R menu and + New; plain for ⋯ menus and pickers. On phones every menu is a sheet.
- **Lists** are `rp-row` with leading icon, title, sub line, trailing meta, 40px (44px on phones). Never a custom row with its own height or gap.
- **Forward links** use `rp-link` with the `right` chevron icon ("Open competition check ›"). Never the text characters "→", "->" or "»".
- **Choosing one of a few** uses `rp-seg` (2–4 options) or chips (`rp-chip`, for picks and filters). Never radio buttons, never a select for 4 or fewer options.
- **Status** uses words plus colour: `rp-status` pills (Active, Invited, Not invited yet), `rp-due` chips (Today, Dec 22, 2 days late), the sync dot with a word when not synced. Never colour alone.
- **Locks** use the `lock` icon and the word "Locked" in one place per surface: a banner on the page, a 14px icon on the tab, an `rp-lock` badge on cards. Locked pages hide editing controls; they do not show disabled ones.
- **Empty** uses `rp-empty`: what would be here and the next step. Cards with nothing to show for this person (a teammate with no messages) are hidden instead.
- **Confirmation** of something done uses a toast with at most one action (Undo, Open). Errors that need a decision use a banner or a dialog.
- **Section labels** use only the 13 label colours, as pills and brackets. Never use a label colour for anything else.

## Audit

What is inconsistent in today's app (from the brief and from `index.html`'s stylesheet), and the one pattern that replaces it.

| # | Today | Where | Pattern that fixes it |
|---|---|---|---|
| 1 | Four breadcrumb styles: grey `.crumb` path with "/" separators, `.backFolder` blue pill, `.nbdir nav` text links, phone-only back button | Page header, Notebook folder, phone | `rp-back` everywhere: blue text on `soft`, `left` chevron, parent's name. Current page name beside it on desktop only. |
| 2 | Tabs sometimes labelled, sometimes not (Notebook loses its label under 760px; Search hides its label; Home always icon) | Top bar | Desktop: Home icon-only, Notebook and Search always labelled. Phone: no tabs at all; the bottom bar holds Home, Notebook, Jobs, Search with labels. |
| 3 | Dialog titles differ from the menu item ("Export PDF" on Home, "Print or save as PDF" in the menu; "Notebook check" card vs "Competition check" dialog) | Home, R menu, dialogs | Dialog title = menu label. One name per thing: "Print or save as PDF", "Competition check", "Event ready" (Home card only). |
| 4 | Text arrows "→" mixed with icon arrows (`arrow`, `right`) | Section cards ("2 pages →"), "See all", Recent | Forward links are `rp-link` + `right` icon; row ends are the `right` icon in `ink3`. No arrow characters in copy. |
| 5 | Different row heights and gaps for the same kind of row: `.tp` 9px/11px gap, `.rc` 8px/10px, `.pg` 6px/9px, `.td` 5px/9px, `.res` 10px/12px, `.trow` 9px/10px | Home cards, Search, Team | One `rp-row`: 40px min (44 touch), padding 6×8, gap 12. Variants only add parts (checkbox, icon box, snippet, status). |
| 6 | Five primary button styles: `.go`, `dialog .primary`, `.newb`, `.sendmsg`, `.tinv.pri`, plus `.hacts .pri` (white) and `.cbtns .primary` | Sign in, dialogs, top bar, messages, team | `rp-btn--primary` (accent fill) once per screen; `rp-btn--hero` only on the ridge art. + New becomes secondary. Send becomes an icon button. |
| 7 | Primary is ink-black while the "one accent" is blue; blue appears only in links and the back button | Everywhere | Primary = `accent-bg`. Black fills are gone except primary actions. |
| 8 | 11 different radii (2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16) | All CSS | Five: `r-xs` 4, `r-sm` 6, `r-md` 8, `r-lg` 12, `r-pill`. |
| 9 | 22 font sizes (9 … 46px, including 10.5, 11.5, 12.5, 13.5, 14.5) | All CSS | Eight: 12, 13, 14, 16, 20, 24, 28, 40. Print keeps its own point sizes. |
| 10 | ~70 raw hex colours outside tokens (hero, chips, status pills, toast, sync dot, star) | Hero, Team, due chips, toast | Every colour is a token (`hero-*`, `art-*`, `success`/`warning`/`danger` pairs, `inverse-*`). |
| 11 | Three greens for "good": `#22a06b` (sync, ring), `#448361` (ok messages), `#0f7b6c` (Active) | Sync, rings, Team | One `success` token. |
| 12 | Saving shown in amber (`#e0a100`), which reads as a warning | Sync dot | Saving = pulsing `accent` dot + "Saving…"; amber is only for warnings (due soon, invited). |
| 13 | Sync dot relies on colour only | Top bar | Shape + colour + word: filled, pulsing, hollow ring, diamond; word whenever not synced. |
| 14 | Contrast misses: `ink2` 4.48:1, `ink3` 2.5:1 used for times and counts, `accent` text 3.9:1, white on Problem/Test/Reflection/Research badges 2.8–4.3:1, print meta #888 3.5:1, dark `ink3` 2.9:1 | Meta text, back button, badges, print | Tuned lightness, same hues (see Contrast). Times and counts move from `ink3` to `ink2`. |
| 15 | Hover-only controls: job delete (`.td .del` opacity 0), code block buttons, block + and drag handle, section card ⋯ | Home, editor, Notebook | Phone (coarse pointer): actions in a ⋯ / long-press menu or always visible. Desktop keeps hover reveal only for the editor's block handles. Job editing opens on tap. |
| 16 | Small tap targets on phones: tab close 16px, `.cb` 15px, chips 26px, pills 24px | Phone | `c-tap` 44px for all tap targets; checkbox 22px with a 44px target; chips, event chip and text links 36px plus a 4px invisible hit margin (44px). |
| 17 | Two dialog close styles and positions; info dialogs with and without footers | Dialogs | One head: title left, `x` icon button right. Footer only when there is an action. |
| 18 | Two segmented controls (`.seg` in cards, `.switcher` on phone Home, `.chips.big` in print) | Home, Print | One `rp-seg`. Phone Home stacks cards instead of a tab switcher. |
| 19 | Hero buttons translucent white on art in light, different in dark; event chip and "new messages" chip use raw colours | Home | Hero tokens per theme; one white primary, one dark-glass secondary; chips use `hero-chip-*`; new messages uses `accent-bg`. |
| 20 | "54 of 54 entries need work" counts the problem, which reads as failure | Event ready | Count what is done: "21 of 54 entries ready", ring shows the same number. |
| 21 | Locked state shown four ways (banner, `.lk` absolute icon, tab lock, "Not printed" text) with different icon sizes | Page, Notebook, tabs | `lock` icon everywhere; banner on the page, 14px icon on the tab, `rp-lock` badge on cards. |
| 22 | Motion durations 0.1, 0.14, 0.15, 0.2, 0.22, 0.25, 0.28, 0.3, 0.35, 0.38, 0.4, 0.5, 0.8, 1s, 1.2s | All CSS | Three: 150, 200, 250ms (plus the 1.2s saving pulse), one easing. |
| 23 | Labels for empty properties, "+ Add a property", and Add section use three different greys and sizes | Page | `rp-prop__add` and `rp-addsec__lbl`: `ink2`, `t-sm`. |
| 24 | Toast uses its own colours (`#2f2f2d`, `#9cc9ff`), and a second toast style exists (`.toast`) | Toast | One `rp-toast` with `inverse-*` tokens. |

## Since `main`'s notebook colours

Found while bringing the system up to date. The system uses the fixed values; the app has not been changed.

- **Selected bottom-bar tab in dark:** the app draws `#56679c` text on a near-black bar, about 3.2:1 (needs 4.5:1 for its 12px label). The system uses `brand-ink` (`#8194c6` in dark).
- **Text mixed from a section colour** (section tag, avatar initial): the app mixes 70–75% of the colour into `ink`, which is faint for the lighter colours in light theme. The system mixes 45%.


## Component specs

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

### Button

Buttons run every action; there are five kinds and one main action per screen.

**Use** `rp-btn--primary` (accent-bg fill) for the single main action on a screen or dialog: Start today’s practice, Print, Sign in, Save photo. **Use** `rp-btn--secondary` (bordered) for other actions next to it. **Use** `rp-btn--ghost` for Cancel and low-weight actions. **Use** `rp-btn--danger` for Move to trash, Sign out of this device, Remove; it never sits alone as the primary. **Use** `rp-btn--icon` for icon-only actions (⋯, star, close) and always give it an `aria-label`.

- Height `c-md` 32px (`c-sm` 28, `c-lg` 40); on a coarse pointer every button is at least `c-tap` 44px.
- Padding 0 `sp-3`; radius `r-md`; `t-base` 14px / 500; icon 16px, gap `sp-2`.
- Hover: primary to `accent-bg-hover`, others to `hover`. Pressed: scale .97 over `dur-fast`. Focus: 2px `focus` ring, 2px offset. Disabled: 45% opacity, no pointer. Loading: label hidden, 16px spinner, `aria-busy="true"`.
- Labels are verbs in sentence case, 1–3 words. Icon left of the label, never a text arrow.
- On the ridge art use `rp-btn--hero` and `rp-btn--heroghost` (see Hero).

The consumer provides: the label, an optional icon (`<i data-i="plus">` hydrated by `RidgePaper.hydrate()`, or inline SVG), and `aria-label` for icon-only buttons.

### Chip

A chip is a small pill button that picks or filters; it toggles with `aria-pressed`.

**Use** chips for filters (Search label filters, Anyone, Any date), quick picks in sheets (photo flow section), and the Add section row. **Never** use a chip for a main action: that is a button.

- Height `c-sm` 28px; on phones 36px plus an invisible 4px hit margin above and below (44px target), padding 0 `sp-3`, radius `r-pill`, border `line`, `t-sm` 13px / 500, text `ink2`.
- On: border `accent`, fill `accent-soft`, text `ink`. Hover: fill `hover`.
- A section chip leads with an 8px `rp-dot` in the label colour (`.k-<label>`).
- Dropdown filters use `rp-selchip` (a native select styled as a chip).
- `rp-chip--dashed` means "add another".

### BackButton

The back button is the only way to show "where you are and how to go up": accent text on `soft`, a chevron, and the parent's name.

**Use** it at the top left of every page and folder, on desktop and phone. **Never** use a grey path, slashes, "›" separators or text arrows ("← Back", "→").

- Height `c-md` (44 on phones), padding 0 10px 0 6px, radius `r-md`, `t-base` 14px / 500, colour `accent` on `soft`; hover fill `accent-soft`. Icon `left` 16px.
- Label is the parent's title, truncated with an ellipsis at 320px (55% of the row).
- In a top-level folder the parent is "Notebook". On Home, Search and Notebook root there is no back button.

**Page header row** (`rp-pagehead`, 48px): back button, current page name (`ink`, desktop only), spacer, "Edited 45 min ago" (`ink2`, `t-sm`), then Photo (secondary, sm), star and ⋯ (icon buttons). On phones the page name moves to the top bar and Edited is hidden.

### TopBar

The desktop top bar is the one row of global navigation: R menu, Home, Notebook, Search, open pages, then sync, + New and your avatar.

- Height 48px, padding 0 `sp-3`, bottom border `line`, background `bg`.
- **R menu button** (`rp-logo`): 22px `rp-mark` (the ridge logo) + "Ridge Paper" 14/600. Opens the R menu.
- **Tabs** (`rp-tab`): height `c-md`, padding 0 10px, radius `r-md`, `t-base` 14/500, `ink2`; hover and current: `hover` fill, `ink`. Home is always icon-only (`home`, aria-label "Home"). Notebook and Search always show their label. Search shows the shortcut in an `rp-kbd` ("Ctrl K", "⌘K" on Mac).
- **Page tabs**: page icon, title (ellipsis at 200px), a lock icon if locked, and a close × (20px box) that is always visible. A 1px `rp-tabsep` separates fixed tabs from page tabs.
- **Sync dot**: shape and colour together, plus a word when it is not synced. Synced: `success` dot, no word (title "All changes saved"). Saving: `accent` dot pulsing, "Saving…". Offline: hollow `ink3` ring, "Offline". Problem: `red` diamond, "Not saved" in red; click opens the reason.
- **+ New** is a secondary button (the page's own main action is the only filled one). **Avatar** 28px opens Account.

### PhoneBars

On phones (≤760px) navigation splits: a short top bar and a bottom bar with the camera in the middle, always one tap away.

**Phone top bar** (`rp-mtop`, 52px): logo button (44px target), the current page title (`t-md` 600, ellipsis), sync dot (word hidden; the dot keeps its shape), + (icon button) and avatar. No tabs.

**Bottom bar** (`rp-bnav`): Home, Notebook, camera, Jobs, Search. Items are 52px tall, icon 20px over a `t-xs` label; current item: `ink` 600 label and `accent` icon. The camera is a 64×52 `accent-bg` button, radius `r-lg`, white `camera` icon 24px, label "Add photo" for screen readers. Red `rp-count` badges show open jobs and unread messages. Respect `env(safe-area-inset-bottom)`.

### Menu

A popover menu lists choices next to the button that opened it. Two kinds: plain (icon + label) and rich (icon box, title, one-line description).

**Use** the rich menu for the R menu and + New (things people pick rarely and need explained). **Use** the plain menu for page ⋯, row ⋯, the slash menu and pickers. **Never** put a main action only in a menu if it is the screen's main action.

- Surface `pop`, radius `r-md`, shadow `sh-2`, padding 6px, min width 220 (rich 320).
- Group header (`rp-menu__group`): `t-xs` 12/500 `ink2`, padding 8px 10px 4px. Separator: 1px `line`.
- Row: min height `c-md` (44 on phones), padding 6px 10px, radius `r-sm`, gap 10, icon `ink2`. Hover and keyboard focus: `hover` fill; keyboard focus also draws the 2px `focus` ring inset. Active/checked: `accent` text with a check at the end. Destructive: `red`, last, after a separator.
- Rich row: 36px icon box (`line` border, `r-sm`), title `t-base` 500, description `t-xs` `ink2` (one line).
- Filter row (`rp-menu__filter`): appears when a menu has more than 8 items (slash menu, move to). Typing filters; ↑↓ move; Enter picks; Esc closes.
- Open: fade + 4px drop over `dur-fast`; on phones every menu opens as a bottom sheet instead.

### Dialog

A dialog asks for one focused task. On desktop it is centred; on phones the same dialog is a bottom sheet.

**Use** a dialog for Team, Competition check, Print or save as PDF, Settings & backup, Account, Trash, How the notebook works and Add photo. Its title is exactly the label of the menu item that opened it.

- Surface `pop`, radius `r-lg`, shadow `sh-2`, width 480 (wide 600 for Team and Competition check), max height 80vh; scrim `scrim`.
- Head: title `t-md` 16/600, padding 16 12 8 24; close is an icon button (`x`), always top right, aria-label "Close". Esc and a click on the scrim close too (unless there are unsaved changes).
- Body: padding 8 24 16, `t-base`; help text `ink2`; field labels `rp-fieldlabel` (`t-xs` 500 `ink2`).
- Foot: right-aligned, Cancel (ghost) then the one primary; buttons `c-lg`, min width 96. Dialogs that only show information have no footer.
- **Sheet** (phones ≤760px): full width, top corners `r-lg`, grab handle 36×4 `line`, padding 16, footer buttons share the width at 44px, safe-area padding at the bottom. Primary sits on the right, under the thumb.
- Motion: dialog fades and rises 8px over `dur`; sheet slides up over `dur-slow`; both off with reduced motion. Focus moves to the first field (or the close button) and returns to the opener on close.

### Toast

A toast confirms something that just happened and offers at most one action (Undo, Open).

- Bottom centre, 20px above the bottom (above the bottom bar on phones). One at a time; a new toast replaces the old one.
- Fill `inverse-bg`, text `inverse-ink`, action `inverse-accent` 600; radius `r-md`; shadow `sh-2`; padding 10 8 10 16; `t-base`; leading icon 16px.
- Stays 4s (6s with an action); hover or focus pauses it. `role="status"`.
- Enters with a 12px rise over `dur`; no motion with reduced motion.
- Never use a toast for errors that need a decision: use a banner or the dialog.

### Card

A Home card groups one kind of thing (Jobs, Messages to the team, Event ready, Recent changes) under a title.

- Border `line`, radius `r-lg`, padding `sp-4`, background `bg`; cards sit `sp-4` apart.
- Head (min 28px): icon (`ink3`) + title `t-base` 600; a count or date in `ink2` `t-sm`; actions (a segmented control or an icon button) pushed right.
- Body is a `rp-list` of rows (see ListRow) or an empty state.
- Foot: one text link (`rp-link`, accent, with the `right` chevron icon), never a text arrow "→". Or the add-job input.
- A card never holds the screen's main action; that lives in the hero.

### SectionCard

A notebook section card opens one top-level section or folder on the Notebook screen.

- Grid 40px icon box · title/subtitle · chevron. Padding `sp-4`, border `line`, radius `r-lg`.
- Icon box: 40px, `soft` fill, `accent` icon 20px, radius `r-md`.
- Title `t-md` 16/600 one line with ellipsis; subtitle `t-sm` `ink2`: "2 pages" (never "2 pages →").
- A section is a grid tile: a preview of its pages, the title, then the page count. ⋯ is always on the tile and right-click opens the same menu; on touch, a long-press lifts the tile to drag it.
- Hover: border `accent` and `sh-1`.
- Locked: a `rp-lock` badge ("Locked") before the count; the icon turns `ink2`.
- Desktop: grid, min 260px columns, gap 12. Phone: one column list, same card.

### ListRow

Every list in the app is made of one row: leading thing, main text, trailing meta. Same height and gaps everywhere.

- Base `rp-row`: min height 40px (44 on phones), padding 6px `sp-2`, gap `sp-3`, radius `r-md`; clickable rows get `hover` fill. Title `t-base` 500 `ink` (one line, ellipsis); sub `t-sm` `ink2`; meta `t-xs` `ink2` right-aligned; leading icon 16px `ink3`.
- **Job row**: checkbox first, title wraps, due chip last (`rp-due`: plain date, `--soon` for today/tomorrow, `--late` in red for past). Ticking: the box pops, the title strikes through, then the row folds away (`dur-slow`).
- **Recent change**: page icon, page title, "Daniel edited Program", time.
- **Search result**: 32px icon box, title, section path on its own line, a two-line snippet with the matched words in `accent-soft` marks and the section label as a small pill, date at the end (hidden on phones).
- **Team row**: 32px avatar, name + role and last sign-in, status pill (`Active`, `Invited`, `Not invited yet`), then at most one small secondary button. Team rows are divided by `line`.
- Times: "2 h", "Yesterday", "Dec 11"; due dates "Today", "Tomorrow", "Dec 22".

### EmptyState

An empty state says what would be here and, if there is one, the next step.

- Centred column: 24px icon `ink3`, a bold line (`t-base` 600 `ink`), one sentence `t-sm` `ink2`, and at most one small secondary button. Padding `sp-6` `sp-4`.
- In small cards use `rp-empty--inline` (one line, icon + text).
- Never blame the user; never show an empty card that has nothing to do (teammates with no messages: the Messages card is hidden).

### Hero

The hero is the top of Home: flat on the page, a greeting, the next event and the screen's one main action.

- Radius `r-lg`, border `line`, min height 232; text `hero-ink`. The art (`[data-art]`, drawn by `RidgePaper.ridge()`) uses the `art-*` tokens: day sky with sun in light, night sky with moon and stars in dark.
- Date `t-sm` 500; welcome `hero-title` (40px, 28px on phones). Chips (`rp-evchip`, `hero-chip-bg`): next event "UND Signature Event · Jan 15–16 · 27 days"; for Archer only, "Invite your team" until everyone has joined; an ink "2 new messages" chip (`rp-evchip--new`) when there are unread messages.
- Actions: **Start today’s practice** (or **Continue today’s practice**) as `rp-btn--hero` (white pill, the main action) and **Add photo** as `rp-btn--heroghost`. Both 40px pills (44 on phones, full width, side by side).
- "Pick up where you left off: <page>" link chip under the actions; hidden when there is no recent page.

### TextField

Text inputs, selects, the filter box and the big search field share one look.

- `rp-input`: height `c-md` (`--lg` 40; 44 and `t-md` 16px on phones so iOS does not zoom), padding 0 10, border `line`, fill `soft`, radius `r-md`, `t-base`; placeholder `ink3`.
- Hover border `line-strong`; focus border `focus` plus 1px ring (2px total); error border `red` with a `rp-help--error` line under it; disabled 50%.
- Labels above, `rp-fieldlabel` (`t-xs` 500 `ink2`). Help text `rp-help`.
- Filter box: `rp-inputwrap` with a leading `search` icon.
- Big search (`rp-search`): 52px, radius `r-lg`, `sh-1`, 20px icon, `t-lg` 20/500 text; Esc hint at the end.
- Select: the same input with `rp-select` (drawn chevron); in chips use `rp-selchip`.

Accepted contrast exception: the 1px `line` border is below 3:1; fields are identified by the `soft` fill plus a visible label. Open question for Archer whether to darken it.

### Checkbox

A checkbox turns one option on or off.

- 18px box (22px on phones, with a 44px target), 1.5px `line-strong` edge, radius `r-xs`, fill `bg`. Checked: `accent-bg` fill, white tick. Focus: 2px `focus` ring.
- Label to the right, `t-base` `ink`, gap 10; the whole label is the target.
- In job rows the checkbox ticks the job (see ListRow).

### Segmented

A segmented control switches between 2–4 views of the same thing.

**Use** it for Mine / Team (Jobs) and What to print. **Never** for actions or more than 4 options (use a select).

- Track: `soft` fill, 1px `line`, radius `r-md`, padding 2. Segment: height 24 (44 on phones), padding 0 `sp-3`, `t-sm` 500 `ink2`, radius `r-sm`.
- Selected: `bg` fill, `ink`, `sh-1`; the count bubble turns ink. Change animates over `dur-fast`.
- `role="tablist"` with `aria-selected`; ←→ move between segments.

### PropertyRow

Page properties (Date, Duration, Attending, Focus, Assigned) sit between the title and the body as key/value rows.

- Grid 148px key column · value (112px on phones). Rows min `c-md` (44 on phones), gap 2.
- Key: icon `ink3` + label `ink2` `t-base`. Value: `ink`, padding 0 `sp-2`, radius `r-sm`, hover `hover`; empty shows "Empty" in `ink3`.
- People are `rp-tag` with a 20px avatar. Durations "3 h", "45 min".
- Empty properties are hidden; "+ Add a property" (ghost row, `ink2`) shows them. On a locked page values are plain text with no hover.

### SectionLabel

The 12 notebook section labels keep fixed hues so pages are recognisable on screen and in print. Each is a pill; inside a page the pill heads an L-shaped bracket.

| Label | Light | Dark | Print | Style |
|---|---|---|---|---|
| Problem | `s-problem` #da2323 | #ff7369 | #c8102e | filled |
| Build | `s-build` #0b6e99 | #529cca | #0b57d0 | filled |
| Brainstorm | `s-brainstorm` #64473a | #b9917a | #6b4a3a | filled |
| Solution | `s-solution` #ad1a72 | #e35ca5 | #b0186f | filled |
| Test | `s-test` #ab5b0a | #ffa344 | #b35000 | filled |
| Reflection | `s-reflection` #71706d | #979a9b | #555555 | filled |
| Program | `s-program` #0f7b6c | #4dab9a | #0f7a3d | filled |
| CAD | `s-cad` #6940a5 | #a47bdb | #5b2fa0 | filled |
| Research | `s-research` #8f6809 | #e0b84a | #8a6500 | filled |
| Design | `s-design` #4e7a12 | #9ccf5a | #4a6e10 | filled |
| Prototyping | `s-prototyping` #0b6e99 | #529cca | #0b57d0 | outlined |
| Drive | `s-drive` #706f6c | #9b9a97 | #444444 | outlined |
| Strategy | `s-strategy` #6940a5 | #a47bdb | #5b2fa0 | outlined |

- Pill (`rp-label` + `.k-<label>`): height 24, padding 0 `sp-3`, `r-pill`, `t-sm` 13/600. Filled: fill `--c`, text `on-label` (white in light, near-black in dark). Outlined: `bg` fill, 1.5px inset ring and text in `--c`. Small (`--sm`, 20px, `t-xs`) in search snippets.
- Bracket (`rp-bracket`): 2px left and bottom line in `--c`, 180px wide (70% max), bottom-left radius `r-lg`; the pill sits on the line's top; "by" name in `ink2` after the pill. Click the pill to change the label.
- Add section row: dashed top line, "Add section" in `ink2`, then chips with the label dot: Problem, Build, Test, Reflection, More (opens the full list as a menu).
- Print: paper white, pill text white on the print colour (`p-*`), outlined ones 1px ring, bracket 1.6px. Print colours are today's printout colours so old and new printouts match (Test darkened so its white text passes).
- Never invent a 13th colour; never use a label colour for anything except its section.

### PageParts

Page-level parts: the lock and offline banners and the Before you finish checklist.

- **Banner** (`rp-banner`): padding 10 `sp-3`, border `line`, fill `soft`, radius `r-md`, `t-sm` `ink2` with the first sentence bold `ink`. 20px leading icon (`lock` in `ink`; offline `wifioff` in `warning`). At most one small action at the end. Sits 16px above the page title.
- Locked: one banner, the lock icon in the page header tab and on section cards; editing, renaming, moving, + and drag handles are hidden (not disabled).
- Offline: shown once per session on the current page; the sync dot also shows "Offline".
- **Before you finish** (`rp-finish`): border `line`, radius `r-lg`, padding `sp-3` `sp-4`; head 600 with "3 of 5 done" in `ink2`; items with `check` in `success` (done, text `ink2`) or `alert` in `ink3` (to do, text `ink`). Each to-do item is a button that adds or jumps to the missing part.

### SyncDot

The sync dot tells whether edits are saved. Shape and colour both change, and a word appears whenever it is not simply synced.

| State | Mark | Word |
|---|---|---|
| synced | filled `success` dot | none (title "All changes saved") |
| saving | `accent` dot, pulsing 1.2s (static with reduced motion) | Saving… |
| offline | hollow 2px `ink3` ring | Offline |
| problem | `red` diamond | Not saved (opens the reason) |

8px mark, `t-xs` `ink2` word, in a `c-md` button. On phones the word is hidden except for problem.

### Avatar

Avatars show a teammate's first initial; the unread dot and count badge mark new things.

- Avatar: circle, `hover` fill, 1px `line`, `ink2` initial 600. Sizes 20 (tags), 28 (top bar), 32 (team rows).
- Unread dot (`rp-unread`): 8px `accent`, before an unread message or on a tab.
- Count (`rp-count`): `red` pill, white 11px/600, min 18px; bottom bar only (open jobs, unread messages). Over 9 shows "9+".

### StatusPill

Status pills say where a teammate is; due chips say when a job is due.

- Status (`rp-status`): `r-pill`, `t-xs` 500, padding 3 `sp-2`, a 6px dot in the text colour. Active: `success` on `success-soft`. Invited: `warning` on `warning-soft`. Not invited yet: `red` on `danger-soft`. The word always carries the meaning, not the colour.
- Due (`rp-due`): `r-sm`, `t-xs` 500. Plain: `ink2` on `soft`. Soon (today, tomorrow): warning pair. Late: red pair, 600, "2 days late".

### ProgressRing

The progress ring shows how ready the notebook is for the next event (Event ready card, Competition check).

- 56px, 4px stroke; track `line`, fill `success` (`warning` below 50%, `is-low`); round cap; percentage `t-sm` 600 in the middle.
- Always next to words that say the same thing: "21 of 54 entries ready". Never "54 of 54 entries need work" (count what is done, not what is missing).
- Fills over `dur-slow` on first view; static with reduced motion.

### EventChip

The event chip shows the next competition and opens Competition check.

- On the ridge art: `hero-chip-bg` / `hero-chip-ink`, height 28, `r-pill`, `t-sm` 500, event name 600, `flag` icon. Format: "<Event> · Jan 15–16 · 27 days" ("Tomorrow", "Today" when close).
- Off the art (Competition check header): `rp-evchip--plain` (`soft` / `ink2`).
- New messages: `rp-evchip--new` (`accent-bg`, white, 600) — the one filled thing on the hero, so it is seen.

### LockBadge

The lock badge marks a locked (read-only) page or section.

- `rp-lock`: 22px pill, `soft` fill, `ink2`, `t-xs` 500, 14px `lock` icon, word "Locked". Icon-only version (`--icon`) in tight places, with aria-label "Locked".
- Where: section cards (badge), page tabs (14px icon after the title), the page banner. Same icon everywhere: `lock`.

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

## Wording rules

- **Sentence case everywhere**: "Print or save as PDF", "Settings & backup", "Start today's practice". Proper nouns keep capitals (Team Ridge, UND Signature Event, VEX V5).
- **Talk to the teammate as "you"**; the app never says "I" or "we". "You're offline. Changes stay on this device."
- **Short labels**: buttons are 1–3 words, verbs first (Print, Invite, Add photo, Move to trash). Menu descriptions are one line, no full stop.
- **A dialog title equals the menu item that opens it**: R menu → "Competition check" opens "Competition check"; + New → "Add photo" opens "Add photo".
- **Numbers and dates**: "27 days", "Jan 15–16" (en dash, no spaces), "Dec 22", "December 19, 2026" for page dates, "Saturday, December 19" in the hero, practice titles "12/19/2026 - Practice". Durations "45 min", "3 h", "2 h 30 min". Relative times "2 h", "Yesterday", then "Dec 11". Counts "21 of 54 entries ready" (count what is done).
- **No emoji in the interface.** Icons do that job.
- **Real copy from the app**: "Welcome back, Archer" · "Pick up where you left off: Intake v3" · "Assign: @Kyle wire the intake" · "Keep me signed in on this device" · "Before you finish" · "+ Add a property".

## Visual foundations

**Colour.** Surfaces: `bg` (page), `soft` (quiet fills: back button, inputs, banners), `hover` (hover and current), `pop` (menus, dialogs). Hairlines `line`; control edges `line-strong`. Text: `ink` main, `ink2` secondary (always ≥4.5:1), `ink3` for icons, placeholders and disabled only (≥3:1, never body text). The accent is ink (`#111`, `#f5f5f7` in dark): `accent` for links and focus; `accent-bg` + `on-accent` for the primary fill and the camera; `accent-soft` for selected and hover tints. States: `red` / `danger-soft`, `success` / `success-soft`, `warning` / `warning-soft`. Every text pair is checked in both themes (see Contrast).

**Section labels.** `s-problem`, `s-build`, `s-brainstorm`, `s-solution`, `s-test`, `s-reflection`, `s-program`, `s-cad`, `s-research` are filled pills with `on-label` text; `s-prototyping`, `s-drive`, `s-strategy` are outlined. Print uses `p-<label>`, today's printout colours, on `p-paper`.

**Type.** Sora (`--font-heading`, 600/700) for headings, dialog and card titles; Inter (400/500/600/700) for everything else. Both from Google Fonts, falling back to the system UI font. Eight sizes: `t-xs` 12 (meta), `t-sm` 13 (chips, descriptions), `t-base` 14 (UI default), `t-md` 16 (editor text, dialog titles, phone inputs), `t-lg` 20, `t-xl` 24, `t-2xl` 28, `t-3xl` 40 (page title, hero). Weights: 400 text, 500 controls and row titles, 600 titles and badges, 700 page titles. Styles: `page-title`, `hero-title`, `folder-title`, `editor-h2`, `editor-h3`, `dialog-title`, `card-title`, `editor-body`, `body`, `ui-strong`, `small`, `badge`, `meta`, `group-label`, `code`.

**Spacing.** 4px steps: `sp-1` 4 · `sp-2` 8 · `sp-3` 12 · `sp-4` 16 · `sp-5` 20 · `sp-6` 24 · `sp-8` 32 · `sp-10` 40. Card and dialog padding `sp-4`/`sp-6`; gaps between cards `sp-4`; view padding `sp-10` on desktop, `sp-3` on phones.

**Radii.** `r-xs` 4 (checkbox, code), `r-sm` 6 (menu rows, small chips), `r-md` 8 (buttons, inputs, tabs, rows), `r-lg` 12 (small panels), `r-xl` 18 (menus, task rows, action tiles), `r-2xl` 24 (Home cards, notebook tiles, dialogs, sheets), `r-pill` (pills, chips, bottom bar, toast).

**Controls.** Heights `c-sm` 28, `c-md` 32 (default), `c-lg` 40 (dialog footers, sign-in), `c-tap` 44 (minimum on touch).

**Notebook colour.** `brand` fills + New and the camera button (white text); `brand-ink` marks the selected bottom-bar tab. Each notebook section has a colour, set as `--c` on its card, tab, search icon box and page: Build `water`, Experts and unnamed sections `mtn`/`water`, Ideation `c-violet`, Innovate `c-jobs`, Intro `c-teal`, Overview `c-msg`, Program `c-ok`, Refinement `c-coral`, Tournaments `c-event`. A page is a sheet with a section tag (`rp-sectag`), a short coloured rule (`rp-rule`) and the water line at its foot (`rp-paper`). On a phone its properties fold into one row (`rp-psum`). The menu is a hub of tinted tiles (`rp-tile`); the event opens a dashboard (`rp-event`, `rp-stats`, `rp-hbar`).

**Borders, shadows and glass.** Home cards are `soft` or notebook-tinted fills with no border. Rows divide with a 1px `line`. What floats (top bar, menus, dialogs, sheets, toast, bottom bar) is `glass` with `frost`, a `glass-line` edge and the `float` shadow; with reduced transparency it turns solid.

**Focus.** Every focusable element shows a 2px solid `focus` ring with a 2px offset on `:focus-visible` (inset in menus). It passes 3:1 on `bg`, `soft` and `pop` in both themes.

**Imagery.** The only illustration is the ridge art: layered mountain bands (`art-band-1` … `art-band-6`) under a day sky with a sun (light) or a night sky with moon and stars (dark), drawn by `RidgePaper.ridge()`. It appears behind the sign-in card and on printed covers, nowhere else; Home is flat. Robot photos sit in pages at full width (max 420px tall, `r-xs`), caption below in `ink2` `t-sm`.

**Motion.** `dur-fast` 150ms for hover, press and menu open; `dur` 200ms for dialogs, views and toasts; `dur-slow` 250ms for sheets, job fold-away and the ring; easing `ease` (cubic-bezier(.2,.8,.2,1)). Under `prefers-reduced-motion: reduce` every animation and transition is off and the saving dot stops pulsing.

**Layout.** Desktop: 48px top bar; Home is a greeting with the event card beside today’s tasks, then messages and jobs; pages are a 760px reading column. Phone (≤760px): 52px top bar, bottom bar, one column, sheets for every overlay.

## Iconography

- Inline SVG only (no icon fonts): 24×24 viewBox, `fill="none"`, `stroke="currentColor"`, stroke 1.7, round caps and joins. 16px in controls and rows, 20px in the bottom bar and section card boxes, 24px in empty states and the camera button.
- The set is Ridge Paper's own (copied from the app); four additions follow the same rules: `left` (back), `help`, `wifioff`, `unlock`. They are in the Icons asset group and in `RidgePaper.icons`.
- Icons by place: Home `home` · Notebook `book` · Search `search` · New `plus` · camera `camera` · Jobs `todo` · back `left` · forward link and row end `right` · close `x` · page menu `more` · favourite `star` · lock `lock` · unlock `unlock` · Photo `camera` · photos `image` · R menu items: How the notebook works `help`, Competition check `trophy`, Print or save as PDF `print`, Trash `trash`, Team `users`, Assigned pages `todo`, Settings & backup `gear`, Account `user` · Date `cal` · Duration `clock` · Attending `users` · Focus `flag` · event chip `flag` · invite `uplus` · messages `msg` · send `send` · recent changes `hist` · problems in checks `alert` · done `check` · offline `wifioff` · backup `download` / `upload` · password `pkey` · sign out `logout` · templates `wrench`, `chart`, `code`.
- Asset SVG files are drawn in `ink` (#37352f); in a page use the inline version so it takes `currentColor`.
- The app icon is the ridge logo: liquid-glass mountain ridges on a dark rounded square (Logos group). In the interface it is `rp-mark`, 22px in the top bar and 64px on sign-in.

## Contrast

Every text and mark pair the components use, measured with the WCAG 2 formula (semi-transparent colours blended onto their ground). Text needs 4.5:1; large text, icons, control edges and focus rings need 3:1. All pass in both themes.

| Use | Pair | Needs | Light | Dark | |
|---|---|---|---|---|---|
| Body text | `ink` on `bg` | 4.5:1 | 18.88 | 18.07 | pass |
| Text on soft | `ink` on `soft` | 4.5:1 | 17.34 | 16.12 | pass |
| Text on hover row | `ink` on `hover` | 4.5:1 | 16.70 | 16.30 | pass |
| Text in menus, dialogs | `ink` on `pop` | 4.5:1 | 18.88 | 14.08 | pass |
| Secondary text | `ink2` on `bg` | 4.5:1 | 7.41 | 9.12 | pass |
| Secondary text on soft | `ink2` on `soft` | 4.5:1 | 6.81 | 8.14 | pass |
| Secondary text on hover | `ink2` on `hover` | 4.5:1 | 6.55 | 8.22 | pass |
| Descriptions in menus | `ink2` on `pop` | 4.5:1 | 7.41 | 7.10 | pass |
| Icons, placeholders | `ink3` on `bg` | 3:1 | 4.64 | 5.73 | pass |
| Icons on soft | `ink3` on `soft` | 3:1 | 4.27 | 5.12 | pass |
| Icons in menus | `ink3` on `pop` | 3:1 | 4.64 | 4.47 | pass |
| Links | `accent` on `bg` | 4.5:1 | 18.88 | 18.07 | pass |
| Back button text | `accent` on `soft` | 4.5:1 | 17.34 | 16.12 | pass |
| Back button hover, selected chip | `accent` on `accent-soft` | 4.5:1 | 16.02 | 13.13 | pass |
| Links in dialogs | `accent` on `pop` | 4.5:1 | 18.88 | 14.08 | pass |
| Primary button | `on-accent` on `accent-bg` | 4.5:1 | 18.88 | 18.07 | pass |
| + New and camera button | `on-brand` on `brand` | 4.5:1 | 5.50 | 5.50 | pass |
| Selected bottom-bar tab | `brand-ink` on `bg` | 4.5:1 | 5.50 | 6.54 | pass |
| Focus ring | `focus` on `bg` | 3:1 | 18.88 | 18.07 | pass |
| Focus ring on soft | `focus` on `soft` | 3:1 | 17.34 | 16.12 | pass |
| Focus ring in dialogs | `focus` on `pop` | 3:1 | 18.88 | 14.08 | pass |
| Error text, destructive | `red` on `bg` | 4.5:1 | 4.98 | 7.41 | pass |
| Destructive menu item | `red` on `pop` | 4.5:1 | 4.98 | 5.77 | pass |
| Late chip, Not invited yet | `red` on `danger-soft` | 4.5:1 | 4.61 | 5.73 | pass |
| Done text | `success` on `bg` | 4.5:1 | 5.16 | 7.13 | pass |
| Active pill | `success` on `success-soft` | 4.5:1 | 4.68 | 5.17 | pass |
| Due soon text | `warning` on `bg` | 4.5:1 | 5.24 | 12.21 | pass |
| Invited pill, due soon chip | `warning` on `warning-soft` | 4.5:1 | 4.73 | 8.17 | pass |
| Toast text | `inverse-ink` on `inverse-bg` | 4.5:1 | 13.42 | 14.74 | pass |
| Toast action | `inverse-accent` on `inverse-bg` | 4.5:1 | 7.80 | 5.36 | pass |
| Checkbox edge | `line-strong` on `bg` | 3:1 | 4.64 | 5.73 | pass |
| Checkbox edge in dialogs | `line-strong` on `pop` | 3:1 | 4.64 | 4.47 | pass |
| Hero date (top of sky) | `hero-ink` on `art-sky-1` | 4.5:1 | 7.45 | 16.24 | pass |
| Hero welcome line | `hero-ink` on `art-sky-2` | 4.5:1 | 11.36 | 12.99 | pass |
| Event chip | `hero-chip-ink` on `hero-chip-bg` | 4.5:1 | 11.24 | 13.09 | pass |
| Hero primary button | `hero-btn-ink` on `hero-btn-bg` | 4.5:1 | 13.15 | 15.70 | pass |
| Add photo on ridge (over band 4) | `hero-btn-bg` on `hero-ghost-bg` | 4.5:1 | 8.44 | 14.72 | pass |
| problem pill | `on-label` on `s-problem` | 4.5:1 | 4.98 | 6.62 | pass |
| problem bracket line | `s-problem` on `bg` | 3:1 | 4.98 | 7.41 | pass |
| build pill | `on-label` on `s-build` | 4.5:1 | 5.67 | 5.83 | pass |
| build bracket line | `s-build` on `bg` | 3:1 | 5.67 | 6.53 | pass |
| brainstorm pill | `on-label` on `s-brainstorm` | 4.5:1 | 8.39 | 6.19 | pass |
| brainstorm bracket line | `s-brainstorm` on `bg` | 3:1 | 8.39 | 6.93 | pass |
| solution pill | `on-label` on `s-solution` | 4.5:1 | 6.63 | 5.31 | pass |
| solution bracket line | `s-solution` on `bg` | 3:1 | 6.63 | 5.94 | pass |
| test pill | `on-label` on `s-test` | 4.5:1 | 5.06 | 8.85 | pass |
| test bracket line | `s-test` on `bg` | 3:1 | 5.06 | 9.91 | pass |
| reflection pill | `on-label` on `s-reflection` | 4.5:1 | 5.10 | 6.21 | pass |
| reflection bracket line | `s-reflection` on `bg` | 3:1 | 5.10 | 6.94 | pass |
| program pill | `on-label` on `s-program` | 4.5:1 | 5.16 | 6.37 | pass |
| program bracket line | `s-program` on `bg` | 3:1 | 5.16 | 7.13 | pass |
| cad pill | `on-label` on `s-cad` | 4.5:1 | 7.30 | 5.39 | pass |
| cad bracket line | `s-cad` on `bg` | 3:1 | 7.30 | 6.03 | pass |
| research pill | `on-label` on `s-research` | 4.5:1 | 5.23 | 9.31 | pass |
| research bracket line | `s-research` on `bg` | 3:1 | 5.23 | 10.42 | pass |
| design pill | `on-label` on `s-design` | 4.5:1 | 5.45 | 9.62 | pass |
| design bracket line | `s-design` on `bg` | 3:1 | 5.45 | 10.76 | pass |
| prototyping outlined pill text | `s-prototyping` on `bg` | 4.5:1 | 5.67 | 6.53 | pass |
| drive outlined pill text | `s-drive` on `bg` | 4.5:1 | 5.02 | 6.99 | pass |
| strategy outlined pill text | `s-strategy` on `bg` | 4.5:1 | 7.30 | 6.03 | pass |

## Print

Print is black (`p-ink`) on white (`p-paper`) with coloured badges carrying white 9.5px text.

| Label | Print colour | Badge text |
|---|---|---|
| problem | `p-problem` #c8102e | white on it 5.88 |
| build | `p-build` #0b57d0 | white on it 6.39 |
| brainstorm | `p-brainstorm` #6b4a3a | white on it 7.88 |
| solution | `p-solution` #b0186f | white on it 6.55 |
| test | `p-test` #b35000 | white on it 5.17 |
| reflection | `p-reflection` #555555 | white on it 7.46 |
| program | `p-program` #0f7a3d | white on it 5.42 |
| cad | `p-cad` #5b2fa0 | white on it 8.90 |
| research | `p-research` #8a6500 | white on it 5.33 |
| design | `p-design` #4a6e10 | white on it 5.95 |
| prototyping | `p-prototyping` #0b57d0 | white on it 6.39 |
| drive | `p-drive` #444444 | white on it 9.74 |
| strategy | `p-strategy` #5b2fa0 | white on it 8.90 |
| meta text | `p-meta` #666666 | 5.74 on white |

## Fixes made (same hues)

| Token | Was | Now | Why |
|---|---|---|---|
| `ink2` light | #787774 | #6b6a66 | 4.48:1 on bg, 4.2 on soft |
| `ink3` light | #a5a4a0 | #8b8a85 | 2.5:1; now 3:1 for icons (and no longer used for text) |
| `ink3` dark | rgba(255,255,255,.32) | .40 | 2.9:1 |
| `accent` light | #2383e2 | #1a71c7 | 3.9:1 as text; white on it 3.9:1 |
| `accent` dark | #2383e2 | #3c91e5 | 4.5 on bg but 4.2 on pop |
| `red`, `s-problem` light | #e03e3e | #da2323 | white on it 4.3:1 |
| `s-test` light | #d9730d | #ab5b0a | white on it 3.3:1 |
| `s-reflection` light | #9b9a97 | #71706d | white on it 2.8:1 |
| `s-research` light | #b8860b | #8f6809 | white on it 3.3:1 |
| `s-drive` light | #787774 | #706f6c | outlined text 4.48:1 |
| `s-solution` dark | #e255a1 | #e35ca5 | 4.4 on pop |
| `s-cad`, `s-strategy` dark | #9a6dd7 | #a47bdb | 4.0 on pop |
| print meta | #888888 | `p-meta` #666666 | 3.5:1 |
| print Test | #c75a00 | `p-test` #b35000 | white 9.5px text 4.3:1 |

Accepted exception: input borders use `line` (below 3:1); fields are identified by their `soft` fill and a visible label.

## Change list against today's app

Priority: **must** (inconsistency, accessibility or Kyle's phone flow), **should** (clear improvement), **nice**.

Status: every **must** and **should** item (1–26) is applied in `index.html`. The **nice** items are not.

| # | Change | Screen | Priority |
|---|---|---|---|
| 1 | Replace `body{--…}` / `body.dark{…}` with `design/tokens.css` (new values for `ink2`, `ink3`, `accent`, `red`, four light label colours, two dark label colours) | All | must |
| 2 | One back button (`rp-back`) on pages and folders, desktop and phone; remove `.crumb` grey path and `.sl` separators | Page, Notebook folder | must |
| 3 | Primary buttons become `rp-btn--primary` (ink). `.go`, `dialog .primary`, `.cbtns .primary`, `.tinv.pri`, `.sendmsg`, `.snapbtns .primary` all map to it | Sign in, dialogs, Team, Add photo | must |
| 4 | + New becomes a secondary button (`.newb` → `rp-btn--secondary`) | Top bar | must |
| 5 | Meta text (times, counts, "Edited 45 min", card counts, due dates) moves from `ink3` to `ink2` | Home, Search, Page | must |
| 6 | White text on Problem, Test, Reflection, Research pills passes with the new `s-*` values; dark pills use `on-label` (near-black) text | Page, Search, Help | must |
| 7 | Every tap target ≥44px on coarse pointers (tab close, checkboxes, chips, menu rows, property rows, icon buttons) | Phone | must |
| 8 | Camera button: `accent-bg` instead of ink, 64×52 | Phone bottom bar | must |
| 9 | Hover-only controls (job delete, section card ⋯, code block buttons) get a visible or long-press route on touch | Home, Notebook, Page | must |
| 10 | Dialog titles match menu labels: "Export PDF" → "Print or save as PDF"; "Notebook check" → "Event ready" card opening "Competition check" | Home, dialogs | must |
| 11 | Sync dot: saving is a pulsing accent dot with "Saving…"; offline a hollow ring with "Offline"; problem a red diamond with "Not saved" | Top bar | must |
| 12 | One row (`rp-row`) for `.tp`, `.rc`, `.pg`, `.td`, `.res`, `.trow`, `.chk`, `.crow` | Home, Search, Team, Competition check | should |
| 13 | Text arrows removed: "2 pages →", "See all →"; links use `rp-link` + `right` icon | Notebook, Home | should |
| 14 | Radii reduced to `r-xs`/`r-sm`/`r-md`/`r-lg`/`r-pill`; cards and dialogs 12 (dialogs were 14, hero 14, notebook cards 16) | All | should |
| 15 | Type sizes snapped to the 8-step scale (13.5 → 14, 12.5 → 13, 11.5 → 12, 15 → 16, 10.5 → 12) | All | should |
| 16 | Event ready counts what is done: "21 of 54 entries ready"; ring uses `success`, `warning` below 50% | Home | should |
| 17 | Notebook sections: grid tiles with a page preview, title, page count and lock badge; ⋯ on the tile and right-click; long-press drags | Notebook | should |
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

1. Input borders: keep the light hairline (calm, but below 3:1) or darken to `line-strong` (clearer, a bit heavier)?
2. Print colours stay exactly as today's printouts (Build stays #0b57d0 in print while the screen uses #0b6e99). Keep that, or align print to screen colours for new printouts?
3. Phone Home: stacked cards (proposed) or keep the tab switcher under the hero?
5. Should "Invite your team" stay on the hero for Archer, or move into the Team dialog only once most people have joined?
