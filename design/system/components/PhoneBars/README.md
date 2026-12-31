# PhoneBars

On phones (≤760px) navigation splits: a short top bar and a bottom bar with the camera in the middle, always one tap away.

**Phone top bar** (`rp-mtop`, 52px): logo button (44px target), the current page title (`t-md` 600, ellipsis), sync dot (word hidden; the dot keeps its shape), + (icon button) and avatar. No tabs.

**Bottom bar** (`rp-bnav`): Home, Notebook, camera, Jobs, Search. Items are 52px tall, icon 20px over a `t-xs` label; current item: `ink` 600 label and `accent` icon. The camera is a 64×52 `accent-bg` button, radius `r-lg`, white `camera` icon 24px, label "Add photo" for screen readers. Red `rp-count` badges show open jobs and unread messages. Respect `env(safe-area-inset-bottom)`.
