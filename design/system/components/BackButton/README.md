# BackButton

The back button is the only way to show "where you are and how to go up": accent text on `soft`, a chevron, and the parent's name.

**Use** it at the top left of every page and folder, on desktop and phone. **Never** use a grey path, slashes, "›" separators or text arrows ("← Back", "→").

- Height `c-md` (44 on phones), padding 0 10px 0 6px, radius `r-md`, `t-base` 14px / 500, colour `accent` on `soft`; hover fill `accent-soft`. Icon `left` 16px.
- Label is the parent's title, truncated with an ellipsis at 320px (55% of the row).
- In a top-level folder the parent is "Notebook". On Home, Search and Notebook root there is no back button.

**Page header row** (`rp-pagehead`, 48px): back button, current page name (`ink`, desktop only), spacer, "Edited 45 min ago" (`ink2`, `t-sm`), then Photo (secondary, sm), star and ⋯ (icon buttons). On phones the page name moves to the top bar and Edited is hidden.
