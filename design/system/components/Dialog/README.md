# Dialog

A dialog asks for one focused task. On desktop it is centred; on phones the same dialog is a bottom sheet.

**Use** a dialog for Team, Competition check, Print or save as PDF, Settings & backup, Account, Trash, How the notebook works and Add photo. Its title is exactly the label of the menu item that opened it.

- Surface `pop`, radius `r-lg`, shadow `sh-2`, width 480 (wide 600 for Team and Competition check), max height 80vh; scrim `scrim`.
- Head: title `t-md` 16/600, padding 16 12 8 24; close is an icon button (`x`), always top right, aria-label "Close". Esc and a click on the scrim close too (unless there are unsaved changes).
- Body: padding 8 24 16, `t-base`; help text `ink2`; field labels `rp-fieldlabel` (`t-xs` 500 `ink2`).
- Foot: right-aligned, Cancel (ghost) then the one primary; buttons `c-lg`, min width 96. Dialogs that only show information have no footer.
- **Sheet** (phones ≤760px): full width, top corners `r-lg`, grab handle 36×4 `line`, padding 16, footer buttons share the width at 44px, safe-area padding at the bottom. Primary sits on the right, under the thumb.
- Motion: dialog fades and rises 8px over `dur`; sheet slides up over `dur-slow`; both off with reduced motion. Focus moves to the first field (or the close button) and returns to the opener on close.
