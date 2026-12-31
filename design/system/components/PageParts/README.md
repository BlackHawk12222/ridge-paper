# PageParts

Page-level parts: the lock and offline banners and the Before you finish checklist.

- **Banner** (`rp-banner`): padding 10 `sp-3`, border `line`, fill `soft`, radius `r-md`, `t-sm` `ink2` with the first sentence bold `ink`. 20px leading icon (`lock` in `ink`; offline `wifioff` in `warning`). At most one small action at the end. Sits 16px above the page title.
- Locked: one banner, the lock icon in the page header tab and on section cards; editing, renaming, moving, + and drag handles are hidden (not disabled).
- Offline: shown once per session on the current page; the sync dot also shows "Offline".
- **Before you finish** (`rp-finish`): border `line`, radius `r-lg`, padding `sp-3` `sp-4`; head 600 with "3 of 5 done" in `ink2`; items with `check` in `success` (done, text `ink2`) or `alert` in `ink3` (to do, text `ink`). Each to-do item is a button that adds or jumps to the missing part.
