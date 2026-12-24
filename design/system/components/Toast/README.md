# Toast

A toast confirms something that just happened and offers at most one action (Undo, Open).

- Bottom centre, 20px above the bottom (above the bottom bar on phones). One at a time; a new toast replaces the old one.
- Fill `inverse-bg`, text `inverse-ink`, action `inverse-accent` 600; radius `r-md`; shadow `sh-2`; padding 10 8 10 16; `t-base`; leading icon 16px.
- Stays 4s (6s with an action); hover or focus pauses it. `role="status"`.
- Enters with a 12px rise over `dur`; no motion with reduced motion.
- Never use a toast for errors that need a decision: use a banner or the dialog.
