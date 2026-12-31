# PropertyRow

Page properties (Date, Duration, Attending, Focus, Assigned) sit between the title and the body as key/value rows.

- Grid 148px key column · value (112px on phones). Rows min `c-md` (44 on phones), gap 2.
- Key: icon `ink3` + label `ink2` `t-base`. Value: `ink`, padding 0 `sp-2`, radius `r-sm`, hover `hover`; empty shows "Empty" in `ink3`.
- People are `rp-tag` with a 20px avatar. Durations "3 h", "45 min".
- Empty properties are hidden; "+ Add a property" (ghost row, `ink2`) shows them. On a locked page values are plain text with no hover.
