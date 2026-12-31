# ListRow

Every list in the app is made of one row: leading thing, main text, trailing meta. Same height and gaps everywhere.

- Base `rp-row`: min height 40px (44 on phones), padding 6px `sp-2`, gap `sp-3`, radius `r-md`; clickable rows get `hover` fill. Title `t-base` 500 `ink` (one line, ellipsis); sub `t-sm` `ink2`; meta `t-xs` `ink2` right-aligned; leading icon 16px `ink3`.
- **Job row**: checkbox first, title wraps, due chip last (`rp-due`: plain date, `--soon` for today/tomorrow, `--late` in red for past). Ticking: the box pops, the title strikes through, then the row folds away (`dur-slow`).
- **Recent change**: page icon, page title, "Daniel edited Program", time.
- **Search result**: 32px icon box, title, section path on its own line, a two-line snippet with the matched words in `accent-soft` marks and the section label as a small pill, date at the end (hidden on phones).
- **Team row**: 32px avatar, name + role and last sign-in, status pill (`Active`, `Invited`, `Not invited yet`), then at most one small secondary button. Team rows are divided by `line`.
- Times: "2 h", "Yesterday", "Dec 11"; due dates "Today", "Tomorrow", "Dec 22".
