# Audit

What is inconsistent in today's app (from the brief and from `index.html`'s stylesheet), and the one pattern that replaces it.

| # | Today | Where | Pattern that fixes it |
|---|---|---|---|
| 1 | Four breadcrumb styles: grey `.crumb` path with "/" separators, `.backFolder` blue pill, `.nbdir nav` text links, phone-only back button | Page header, Notebook folder, phone | `rp-back` everywhere: blue text on `soft`, `left` chevron, parent's name. Current page name beside it on desktop only. |
| 2 | Tabs sometimes labelled, sometimes not (Notebook loses its label under 760px; Search hides its label; Home always icon) | Top bar | Desktop: Home icon-only, Notebook and Search always labelled. Phone: no tabs at all; the bottom bar holds Home, Notebook, Jobs, Search with labels. |
| 3 | Dialog titles differ from the menu item ("Export PDF" on Home, "Print or save as PDF" in the menu; "Notebook check" card vs "Competition check" dialog) | Home, R menu, dialogs | Dialog title = menu label. One name per thing: "Print or save as PDF", "Competition check", "Event ready" (Home card only). |
| 4 | Text arrows "→" mixed with icon arrows (`arrow`, `right`) | Section cards ("2 pages →"), "See all", Recent | Forward links are `rp-link` + `right` icon; row ends are the `right` icon in `ink3`. No arrow characters in copy. |
| 5 | Different row heights and gaps for the same kind of row: `.tp` 9px/11px gap, `.rc` 8px/10px, `.pg` 6px/9px, `.td` 5px/9px, `.res` 10px/12px, `.trow` 9px/10px | Home cards, Search, Team | One `rp-row`: 40px min (44 touch), padding 6×8, gap 12. Variants only add parts (checkbox, icon box, snippet, status). |
| 6 | Five primary button styles: `.go`, `dialog .primary`, `.newb`, `.sendmsg`, `.tinv.pri`, plus `.hacts .pri` (white) and `.cbtns .primary` | Sign in, dialogs, top bar, messages, team | `rp-btn--primary` (accent fill) once per screen; `rp-btn--hero` only on the ridge art. + New becomes secondary. Send becomes an icon button. |
| 7 | Primary is ink-black while the "one accent" is blue; blue appears only in links and the back button | Everywhere | Primary = `accent-bg`. Black fills are gone except the R mark. |
| 8 | 11 different radii (2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16) | All CSS | Five: `r-xs` 4, `r-sm` 6, `r-md` 8, `r-lg` 12, `r-pill`. |
| 9 | 22 font sizes (9 … 46px, including 10.5, 11.5, 12.5, 13.5, 14.5) | All CSS | Eight: 12, 13, 14, 16, 20, 24, 28, 40. Print keeps its own point sizes. |
| 10 | ~70 raw hex colours outside tokens (hero, chips, status pills, toast, sync dot, star) | Hero, Team, due chips, toast | Every colour is a token (`hero-*`, `art-*`, `success`/`warning`/`danger` pairs, `inverse-*`). |
| 11 | Three greens for "good": `#22a06b` (sync, ring), `#448361` (ok messages), `#0f7b6c` (Active) | Sync, rings, Team | One `success` token. |
| 12 | Saving shown in amber (`#e0a100`), which reads as a warning | Sync dot | Saving = pulsing `accent` dot + "Saving…"; amber is only for warnings (due soon, invited). |
| 13 | Sync dot relies on colour only | Top bar | Shape + colour + word: filled, pulsing, hollow ring, diamond; word whenever not synced. |
| 14 | Contrast misses: `ink2` 4.48:1, `ink3` 2.5:1 used for times and counts, `accent` text 3.9:1, white on Problem/Test/Reflection/Research badges 2.8–4.3:1, print meta #888 3.5:1, dark `ink3` 2.9:1 | Meta text, back button, badges, print | Tuned lightness, same hues (see Contrast). Times and counts move from `ink3` to `ink2`. |
| 15 | Hover-only controls: job delete (`.td .del` opacity 0), code block buttons, block + and drag handle, section card ⋯ | Home, editor, Notebook | Phone (coarse pointer): actions in a ⋯ / long-press menu or always visible. Desktop keeps hover reveal only for the editor's block handles. Job editing opens on tap. |
| 16 | Small tap targets on phones: tab close 16px, `.cb` 15px, chips 26px, pills 24px | Phone | `c-tap` 44px for all tap targets; checkbox 22px with a 44px target; chips, event chip and text links 36px plus a 4px invisible hit margin (44px). |
| 17 | Two dialog close styles and positions; info dialogs with and without footers | Dialogs | One head: title left, `x` icon button right. Footer only when there is an action. |
| 18 | Two segmented controls (`.seg` in cards, `.switcher` on phone Home, `.chips.big` in print) | Home, Print | One `rp-seg`. Phone Home stacks cards instead of a tab switcher. |
| 19 | Hero buttons translucent white on art in light, different in dark; event chip and "new messages" chip use raw colours | Home | Hero tokens per theme; one white primary, one dark-glass secondary; chips use `hero-chip-*`; new messages uses `accent-bg`. |
| 20 | "54 of 54 entries need work" counts the problem, which reads as failure | Event ready | Count what is done: "21 of 54 entries ready", ring shows the same number. |
| 21 | Locked state shown four ways (banner, `.lk` absolute icon, tab lock, "Not printed" text) with different icon sizes | Page, Notebook, tabs | `lock` icon everywhere; banner on the page, 14px icon on the tab, `rp-lock` badge on cards. |
| 22 | Motion durations 0.1, 0.14, 0.15, 0.2, 0.22, 0.25, 0.28, 0.3, 0.35, 0.38, 0.4, 0.5, 0.8, 1s, 1.2s | All CSS | Three: 150, 200, 250ms (plus the 1.2s saving pulse), one easing. |
| 23 | Labels for empty properties, "+ Add a property", and Add section use three different greys and sizes | Page | `rp-prop__add` and `rp-addsec__lbl`: `ink2`, `t-sm`. |
| 24 | Toast uses its own colours (`#2f2f2d`, `#9cc9ff`), and a second toast style exists (`.toast`) | Toast | One `rp-toast` with `inverse-*` tokens. |

## Since `main`'s notebook colours

Found while bringing the system up to date. The system uses the fixed values; the app has not been changed.

- **Selected bottom-bar tab in dark:** the app draws `#56679c` text on a near-black bar, about 3.2:1 (needs 4.5:1 for its 12px label). The system uses `brand-ink` (`#8194c6` in dark).
- **Text mixed from a section colour** (section tag, avatar initial): the app mixes 70–75% of the colour into `ink`, which is faint for the lighter colours in light theme. The system mixes 45%.

