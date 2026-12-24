# TopBar

The desktop top bar is the one row of global navigation: R menu, Home, Notebook, Search, open pages, then sync, + New and your avatar.

- Height 48px, padding 0 `sp-3`, bottom border `line`, background `bg`.
- **R menu button** (`rp-logo`): 22px `rp-mark` (ink square, bg "R") + "Ridge Paper" 14/600. Opens the R menu.
- **Tabs** (`rp-tab`): height `c-md`, padding 0 10px, radius `r-md`, `t-base` 14/500, `ink2`; hover and current: `hover` fill, `ink`. Home is always icon-only (`home`, aria-label "Home"). Notebook and Search always show their label. Search shows the shortcut in an `rp-kbd` ("Ctrl K", "⌘K" on Mac).
- **Page tabs**: page icon, title (ellipsis at 200px), a lock icon if locked, and a close × (20px box) that is always visible. A 1px `rp-tabsep` separates fixed tabs from page tabs.
- **Sync dot**: shape and colour together, plus a word when it is not synced. Synced: `success` dot, no word (title "All changes saved"). Saving: `accent` dot pulsing, "Saving…". Offline: hollow `ink3` ring, "Offline". Problem: `red` diamond, "Not saved" in red; click opens the reason.
- **+ New** is a secondary button (the page's own main action is the only filled one). **Avatar** 28px opens Account.
