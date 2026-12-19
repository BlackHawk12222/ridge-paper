# Button

Buttons run every action; there are five kinds and one main action per screen.

**Use** `rp-btn--primary` (accent-bg fill) for the single main action on a screen or dialog: Start today’s practice, Print, Sign in, Save photo. **Use** `rp-btn--secondary` (bordered) for other actions next to it. **Use** `rp-btn--ghost` for Cancel and low-weight actions. **Use** `rp-btn--danger` for Move to trash, Sign out of this device, Remove; it never sits alone as the primary. **Use** `rp-btn--icon` for icon-only actions (⋯, star, close) and always give it an `aria-label`.

- Height `c-md` 32px (`c-sm` 28, `c-lg` 40); on a coarse pointer every button is at least `c-tap` 44px.
- Padding 0 `sp-3`; radius `r-md`; `t-base` 14px / 500; icon 16px, gap `sp-2`.
- Hover: primary to `accent-bg-hover`, others to `hover`. Pressed: scale .97 over `dur-fast`. Focus: 2px `focus` ring, 2px offset. Disabled: 45% opacity, no pointer. Loading: label hidden, 16px spinner, `aria-busy="true"`.
- Labels are verbs in sentence case, 1–3 words. Icon left of the label, never a text arrow.
- On the ridge art use `rp-btn--hero` and `rp-btn--heroghost` (see Hero).

The consumer provides: the label, an optional icon (`<i data-i="plus">` hydrated by `RidgePaper.hydrate()`, or inline SVG), and `aria-label` for icon-only buttons.
