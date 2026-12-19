# SectionCard

A notebook section card opens one top-level section or folder on the Notebook screen.

- Grid 40px icon box · title/subtitle · chevron. Padding `sp-4`, border `line`, radius `r-lg`.
- Icon box: 40px, `soft` fill, `accent` icon 20px, radius `r-md`.
- Title `t-md` 16/600 one line with ellipsis; subtitle `t-sm` `ink2`: "2 pages" (never "2 pages →").
- Chevron `right` in `ink3` at the end. The card's ⋯ menu opens on right-click / long-press, not a visible button.
- Hover: border `accent` and `sh-1`.
- Locked: a `rp-lock` badge ("Locked") before the count; the icon turns `ink2`.
- Desktop: grid, min 260px columns, gap 12. Phone: one column list, same card.
