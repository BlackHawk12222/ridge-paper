# Card

A Home card groups one kind of thing (Jobs, Messages to the team, Event ready, Recent changes) under a title.

- Border `line`, radius `r-lg`, padding `sp-4`, background `bg`; cards sit `sp-4` apart.
- Head (min 28px): icon (`ink3`) + title `t-base` 600; a count or date in `ink2` `t-sm`; actions (a segmented control or an icon button) pushed right.
- Body is a `rp-list` of rows (see ListRow) or an empty state.
- Foot: one text link (`rp-link`, accent, with the `right` chevron icon), never a text arrow "→". Or the add-job input.
- A card never holds the screen's main action; that lives in the hero.
