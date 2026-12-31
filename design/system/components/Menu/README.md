# Menu

A popover menu lists choices next to the button that opened it. Two kinds: plain (icon + label) and rich (icon box, title, one-line description).

**Use** the rich menu for the R menu and + New (things people pick rarely and need explained). **Use** the plain menu for page ⋯, row ⋯, the slash menu and pickers. **Never** put a main action only in a menu if it is the screen's main action.

- Surface `pop`, radius `r-md`, shadow `sh-2`, padding 6px, min width 220 (rich 320).
- Group header (`rp-menu__group`): `t-xs` 12/500 `ink2`, padding 8px 10px 4px. Separator: 1px `line`.
- Row: min height `c-md` (44 on phones), padding 6px 10px, radius `r-sm`, gap 10, icon `ink2`. Hover and keyboard focus: `hover` fill; keyboard focus also draws the 2px `focus` ring inset. Active/checked: `accent` text with a check at the end. Destructive: `red`, last, after a separator.
- Rich row: 36px icon box (`line` border, `r-sm`), title `t-base` 500, description `t-xs` `ink2` (one line).
- Filter row (`rp-menu__filter`): appears when a menu has more than 8 items (slash menu, move to). Typing filters; ↑↓ move; Enter picks; Esc closes.
- Open: fade + 4px drop over `dur-fast`; on phones every menu opens as a bottom sheet instead.
