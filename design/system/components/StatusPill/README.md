# StatusPill

Status pills say where a teammate is; due chips say when a job is due.

- Status (`rp-status`): `r-pill`, `t-xs` 500, padding 3 `sp-2`, a 6px dot in the text colour. Active: `success` on `success-soft`. Invited: `warning` on `warning-soft`. Not invited yet: `red` on `danger-soft`. The word always carries the meaning, not the colour.
- Due (`rp-due`): `r-sm`, `t-xs` 500. Plain: `ink2` on `soft`. Soon (today, tomorrow): warning pair. Late: red pair, 600, "2 days late".
