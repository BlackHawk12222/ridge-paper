Ridge Paper is Team Ridge's engineering notebook: four high-school students write practice logs, build notes, code notes and test results, and print the notebook for judges. Design for a calm, quick tool that a teammate understands at a glance, on a laptop or on a phone at practice with dirty hands.

Build every screen from the `rp-` components in this system and the tokens in `tokens.css`. Never write a raw colour, size or radius outside the tokens.

## Principles

1. **One clear main action per screen.** Exactly one `rp-btn--primary` (or `rp-btn--hero` on Home) per screen or dialog. Everything else is secondary, ghost, or in a menu.
2. **One pattern per job.** Back is the one back button. Lists are `rp-row`. Choices are chips or a segmented control. Overlays are dialogs on desktop and sheets on phones. If two things look different, they must do different things.
3. **Phone first for the builder.** Every tap target is at least `c-tap` 44px on a coarse pointer. The camera is one tap away on every phone screen. Nothing important hides behind hover.
4. **A team notebook.** Black text on white (near-white on near-black in dark) with ink for primary actions, warmed by notebook colour: blue on + New and the camera, a colour for each section, tinted Home cards, a ridge line and a water line. Meaning never rests on colour alone. Glass is for what floats over the page.
5. **Calm motion.** 150–250ms, purposeful, and fully off under reduced motion.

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

## Content and wording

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

All text pairs pass WCAG AA in both themes (table in Contrast). Fixed from today's values: `ink2` #55555a, `ink3` #74747a (dark #8a8a90), `red`/`s-problem` #d32f2f, `s-test` #a95a08, `s-reflection` #6f6e6a, `s-research` #8c6606, `s-drive` #706f6c, dark `s-solution` → #e35ca5, dark `s-cad`/`s-strategy` → #a47bdb, print meta #888 → `p-meta` #666, print Test #c75a00 → #b35000. Label hues are unchanged. One accepted exception: the 1px `line` border on inputs is below 3:1; inputs are identified by their `soft` fill and label.

## Files

- `tokens.css`: the tokens as custom properties (this system); in the app, `design/tokens.css` (light on `body`, dark on `body.dark`).
- `components/bundle.css`: every `rp-` component; `components/bundle.js`: `window.RidgePaper` with `icons`, `icon(name, size)`, `ridge(w, h, night)` and `hydrate()` (turns `<i data-i="name">` into inline SVG and draws `[data-art]`).
- Component cards: one per component with its rules; Screens cards: every main screen.
- Sections: Audit (the inconsistencies found and the pattern that fixes each), Handoff (component sizes, motion, wording, the change list against today's app, later ideas, open questions), Contrast.
