# Prompt: Ridge Paper design system and screen designs

Paste everything below the line into a new Claude conversation, or a design-focused Claude agent. It makes the design system and the screen designs. Then bring the files back to the Ridge Paper coding session, which turns them into the real app.

---

You are the product designer for **Ridge Paper**, the engineering notebook web app of robotics Team Ridge (VEX V5). Make a **design system** and **designs for every main screen**. A separate coding agent will then build them into the real app. Your files are the spec it works from, so be exact.

## Who uses it

- **Archer**: team lead and notebook writer. Assigns jobs, posts messages, locks finished pages, prints the notebook for judges. Uses a laptop and a phone.
- **Kyle**: main driver and builder. Mostly on a phone at practice, often with dirty hands. Takes photos of the robot and needs them in the right page in a few taps.
- **Daniel and Micah**: coders. Use laptops. Write code notes and test results.

They are high-school students. The app must feel **quick, calm and obvious**, like Notion but simpler. A teammate should never wonder where something goes or what a button does.

## What the app does today

The app is live at https://blackhawk12222.github.io/ridge-paper/ (sign-in required). Screenshots will be provided where possible.

- **Sign in**: email and password, "Keep me signed in on this device", mountain artwork.
- **Top bar (desktop)**: "R Ridge Paper" menu button; Home tab (icon only); Notebook tab; search tab ("Search notebook", Ctrl K); open page tabs with ×; then a sync dot, a **+ New** button and an avatar.
- **Top bar (phone)**: R logo, current page title, sync dot, + button, avatar. **Bottom bar**: Home, Notebook, a big camera button, Jobs, Search.
- **R menu** (grouped popover with an icon, title and one-line description per item):
  - Notebook: How the notebook works, Competition check, Print or save as PDF, Trash
  - Team: Team, Assigned pages
  - You: Settings & backup, Account (or Sign in)
- **Home**:
  - A hero card with mountain art: date, "Welcome back, Archer", a next-event chip ("UND Signature Event · Jan 15–16 · 27 days"), an "Invite your team" nudge (Archer only), a primary "Start today's practice" button (or "Continue"), "Add photo", and a "Pick up where you left off: <page>" link.
  - Cards: Jobs (Mine / Team switch, tick to finish, "Assign: @Kyle wire the intake" input with a due date); Messages to the team; Event ready (progress ring, "54 of 54 entries need work", top 3 problems, "Open competition check"); Recent changes.
- **Notebook**: section cards (icon, title, "2 pages →", lock if locked), a filter box, and inside a folder a blue "‹ Notebook" back button.
- **Page**:
  - A blue back button "‹ Parent" plus the page name; on the right "Edited 45 min", Photo, star, ⋯ menu.
  - A big icon and title, then properties (Date, Duration, Attending, Focus, Assigned; empty ones hidden behind "+ Add a property").
  - The body has **colored labelled sections** (brackets with a badge).
  - An "Add section" row (Problem, Build, Test, Reflection, More), a "/" slash menu, and a "Before you finish" checklist.
- **12 section labels with fixed colors** that must stay recognizable on screen and in print:
  - Problem #e03e3e
  - Build #0b6e99
  - Brainstorm #64473a
  - Solution #ad1a72
  - Test #d9730d
  - Reflection #9b9a97
  - Program #0f7b6c
  - CAD #6940a5
  - Research #b8860b
  - Prototyping #0b6e99 (outlined)
  - Drive #787774 (outlined)
  - Strategy #6940a5 (outlined)
  - Dark-mode versions exist too.
- **Search**: big input, label filter chips, "Anyone" and "Any date", result rows (icon box, title, section, snippet, time).
- **Dialogs** (centered on desktop, bottom sheet on phone): Team (status pills: Active, Invited, Not invited yet), Competition check (hours table), Print or save as PDF (segmented What to print, checkboxes, primary button), Settings & backup, Account, Trash, Help.
- **Locks**: a locked page is read-only and shows a lock icon.
- **Offline**: the sync dot is grey; edits are kept on the device.
- **Print**: cover page, contents, then pages with colored section badges on white paper.

## Current visual language (keep its spirit)

Notion-like: warm neutrals, Inter, quiet borders, one blue accent. Current tokens:

```
light: --bg #fff  --ink #37352f  --ink2 #787774  --ink3 #a5a4a0  --line #e9e9e7
       --hover #f1f1ef  --soft #f7f7f5  --pop #fff  --red #e03e3e  --accent #2383e2
dark:  --bg #191919  --ink rgba(255,255,255,.86)  --ink2 .5  --ink3 .32  --line .09
       --hover .055  --soft #202020  --pop #252525  --red #ff7369
font:  14px/1.5 Inter, -apple-system, "Segoe UI", sans-serif
radii today: cards 12, hero 14, dialogs 14, buttons 8–9, pills 999
```

The team likes the **blue back button** (accent text on a soft background, chevron left) and the **icon-only Home tab**. Treat those as the reference for how things should look.

## Problems to solve

1. **Inconsistency.** Recent finds included four breadcrumb styles, tabs that sometimes showed labels and sometimes didn't, dialogs titled differently from the menu item that opens them, text arrows "→" mixed with icon arrows, and different gaps and row heights for the same kind of row. Define **one** pattern for each job and say where it applies.
2. **Clutter.** Every screen should have one clear main action. Secondary actions go quieter or into a menu.
3. **Phone first for Kyle.** Big tap targets (44px minimum), one-handed reach, the camera always one tap away. Nothing important hidden behind hover.
4. **Calm motion.** Short, purposeful animations (150–250ms) that all turn off with reduced motion.

## Deliverables

Make these files:

1. **`design/tokens.css`**: CSS custom properties only, light on `body`, dark on `body.dark`.
   - Keep the existing names (`--bg`, `--ink`, `--ink2`, `--ink3`, `--line`, `--hover`, `--soft`, `--pop`, `--red`, `--accent`, `--s-<label>`). Add new ones for spacing (`--sp-1`…), radii (`--r-sm`, `--r-md`, `--r-lg`, `--r-pill`), shadows (`--sh-1`, `--sh-2`), type sizes (`--t-xs`…`--t-2xl`), motion (`--dur-fast`, `--dur`, `--ease`), and states (focus ring, success, warning, danger, with soft backgrounds).
   - Check every text and background pair against WCAG AA (4.5:1 for body text, 3:1 for large text and icons) in both themes. List any pair that fails and the fix.
2. **`design/system.html`**: one self-contained page (no external scripts; Google Fonts Inter is fine) that shows every token and component, in light and dark side by side, with all states. Components:
   - Buttons: primary, secondary, ghost, icon, destructive, plus a pill/chip button; sizes; hover, pressed, focus-visible, disabled, loading.
   - Back button (the blue one) and the page header row.
   - Top bar tabs (icon-only Home, Notebook, Search with shortcut, page tab with close), + New, sync dot states (synced, saving, offline, problem), avatar.
   - Phone top bar and bottom bar with the camera button.
   - Popover menu: plain and rich (icon, title, description), group headers, a search-to-filter row, active and focused rows.
   - Dialog and phone bottom sheet: title, close button, body, footer buttons.
   - Cards (Home box, notebook section card, locked card), list rows (job row with checkbox and due date, recent-change row, search result row, team row with a status pill), empty states.
   - Inputs: text, search, select, checkbox, segmented control (Mine / Team, What to print), property row.
   - Section label pills and the in-page section bracket with badge, in all 12 colors (filled and outlined), plus how they print.
   - Toast, progress ring, event chip, lock badge, unread dot.
3. **`design/screens.html`**: high-fidelity mockups made from the same components, at **desktop 1280×800** and **phone 390×844**, light and dark:
   - Sign in
   - Home (Archer view, and a teammate with no jobs and no messages)
   - Notebook root and a folder
   - Page: editing, locked read-only, and the photo flow (pick page, pick section, caption)
   - Search with results and with no results
   - R menu and + New menu
   - Team, Competition check, Print, Settings & backup, Account
   - Offline state
   - The printed page and cover (on a white Letter page)
4. **`design/spec.md`**, the handoff for the coding agent:
   - **Pattern rules**: one line each, "Use X for Y, never Z". For example: "Back navigation is always the blue back button with the parent's name. Never a grey path or text arrows."
   - **Component specs**: sizes, padding, radius, font size and weight, colors (token names only, no raw hex outside tokens.css), states, and phone differences.
   - **Motion spec**: what animates, duration, easing, and the reduced-motion fallback.
   - **Wording rules**: sentence case; a dialog title equals the label of the menu item that opens it; short labels; how numbers and dates are written ("27 days", "Jan 15–16", "45 min").
   - **A change list against today's app**: each item says what changes, on which screen, and its priority (must, should, nice).

## Hard constraints

- The real app is **one HTML file with plain CSS and vanilla JS**: no frameworks, no build step, no icon fonts. Icons are inline SVG, 24×24 viewBox, 1.6–2px stroke, round caps (Lucide style). Name the icon for each place.
- Use only the CSS that will be written by hand: custom properties, flex and grid, `color-mix()` is fine, container queries are fine.
- Keep the 12 label colors' hues (you may tune lightness for contrast) so old printed pages still match.
- Print must stay black text on white with colored section badges.
- No new features, only how existing things look and behave. If you think a feature is missing, list it in a "Later ideas" section of spec.md instead of designing it.
- Keep it **original**: no copying of Notion's or anyone else's exact screens, logos or assets.

## How to work

1. Start with a short audit: list every inconsistency you can find in the description above, then propose the pattern that fixes each one.
2. Build tokens, then components, then screens, in that order, reusing components exactly.
3. Before finishing, check: every screen uses only components from system.html; every color is a token; light and dark both pass contrast; phone tap targets are 44px or more; reduced motion is covered.
4. Finish with a summary: what changed and why, the top 10 changes by impact, and any open questions for Archer.
