# TextField

Text inputs, selects, the filter box and the big search field share one look.

- `rp-input`: height `c-md` (`--lg` 40; 44 and `t-md` 16px on phones so iOS does not zoom), padding 0 10, border `line`, fill `soft`, radius `r-md`, `t-base`; placeholder `ink3`.
- Hover border `line-strong`; focus border `focus` plus 1px ring (2px total); error border `red` with a `rp-help--error` line under it; disabled 50%.
- Labels above, `rp-fieldlabel` (`t-xs` 500 `ink2`). Help text `rp-help`.
- Filter box: `rp-inputwrap` with a leading `search` icon.
- Big search (`rp-search`): 52px, radius `r-lg`, `sh-1`, 20px icon, `t-lg` 20/500 text; Esc hint at the end.
- Select: the same input with `rp-select` (drawn chevron); in chips use `rp-selchip`.

Accepted contrast exception: the 1px `line` border is below 3:1; fields are identified by the `soft` fill plus a visible label. Open question for Archer whether to darken it.
