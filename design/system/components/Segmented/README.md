# Segmented

A segmented control switches between 2–4 views of the same thing.

**Use** it for Mine / Team (Jobs) and What to print. **Never** for actions or more than 4 options (use a select).

- Track: `soft` fill, 1px `line`, radius `r-md`, padding 2. Segment: height 24 (44 on phones), padding 0 `sp-3`, `t-sm` 500 `ink2`, radius `r-sm`.
- Selected: `bg` fill, `ink`, `sh-1`; the count bubble turns ink. Change animates over `dur-fast`.
- `role="tablist"` with `aria-selected`; ←→ move between segments.
