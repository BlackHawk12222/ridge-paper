# SyncDot

The sync dot tells whether edits are saved. Shape and colour both change, and a word appears whenever it is not simply synced.

| State | Mark | Word |
|---|---|---|
| synced | filled `success` dot | none (title "All changes saved") |
| saving | `accent` dot, pulsing 1.2s (static with reduced motion) | Saving… |
| offline | hollow 2px `ink3` ring | Offline |
| problem | `red` diamond | Not saved (opens the reason) |

8px mark, `t-xs` `ink2` word, in a `c-md` button. On phones the word is hidden except for problem.
