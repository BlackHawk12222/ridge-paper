# Chip

A chip is a small pill button that picks or filters; it toggles with `aria-pressed`.

**Use** chips for filters (Search label filters, Anyone, Any date), quick picks in sheets (photo flow section), and the Add section row. **Never** use a chip for a main action: that is a button.

- Height `c-sm` 28px; on phones 36px plus an invisible 4px hit margin above and below (44px target), padding 0 `sp-3`, radius `r-pill`, border `line`, `t-sm` 13px / 500, text `ink2`.
- On: border `accent`, fill `accent-soft`, text `ink`. Hover: fill `hover`.
- A section chip leads with an 8px `rp-dot` in the label colour (`.k-<label>`).
- Dropdown filters use `rp-selchip` (a native select styled as a chip).
- `rp-chip--dashed` means "add another".
