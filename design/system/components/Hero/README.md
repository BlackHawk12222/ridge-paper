# Hero

The hero is the top of Home: flat on the page, a greeting, the next event and the screen's one main action.

- Radius `r-lg`, border `line`, min height 232; text `hero-ink`. The art (`[data-art]`, drawn by `RidgePaper.ridge()`) uses the `art-*` tokens: day sky with sun in light, night sky with moon and stars in dark.
- Date `t-sm` 500; welcome `hero-title` (40px, 28px on phones). Chips (`rp-evchip`, `hero-chip-bg`): next event "UND Signature Event · Jan 15–16 · 27 days"; for Archer only, "Invite your team" until everyone has joined; an ink "2 new messages" chip (`rp-evchip--new`) when there are unread messages.
- Actions: **Start today’s practice** (or **Continue today’s practice**) as `rp-btn--hero` (white pill, the main action) and **Add photo** as `rp-btn--heroghost`. Both 40px pills (44 on phones, full width, side by side).
- "Pick up where you left off: <page>" link chip under the actions; hidden when there is no recent page.
