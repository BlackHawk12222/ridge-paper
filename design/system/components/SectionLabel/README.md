# SectionLabel

The 12 notebook section labels keep fixed hues so pages are recognisable on screen and in print. Each is a pill; inside a page the pill heads an L-shaped bracket.

| Label | Light | Dark | Print | Style |
|---|---|---|---|---|
| Problem | `s-problem` #da2323 | #ff7369 | #c8102e | filled |
| Build | `s-build` #0b6e99 | #529cca | #0b57d0 | filled |
| Brainstorm | `s-brainstorm` #64473a | #b9917a | #6b4a3a | filled |
| Solution | `s-solution` #ad1a72 | #e35ca5 | #b0186f | filled |
| Test | `s-test` #ab5b0a | #ffa344 | #b35000 | filled |
| Reflection | `s-reflection` #71706d | #979a9b | #555555 | filled |
| Program | `s-program` #0f7b6c | #4dab9a | #0f7a3d | filled |
| CAD | `s-cad` #6940a5 | #a47bdb | #5b2fa0 | filled |
| Research | `s-research` #8f6809 | #e0b84a | #8a6500 | filled |
| Design | `s-design` #4e7a12 | #9ccf5a | #4a6e10 | filled |
| Prototyping | `s-prototyping` #0b6e99 | #529cca | #0b57d0 | outlined |
| Drive | `s-drive` #706f6c | #9b9a97 | #444444 | outlined |
| Strategy | `s-strategy` #6940a5 | #a47bdb | #5b2fa0 | outlined |

- Pill (`rp-label` + `.k-<label>`): height 24, padding 0 `sp-3`, `r-pill`, `t-sm` 13/600. Filled: fill `--c`, text `on-label` (white in light, near-black in dark). Outlined: `bg` fill, 1.5px inset ring and text in `--c`. Small (`--sm`, 20px, `t-xs`) in search snippets.
- Bracket (`rp-bracket`): 2px left and bottom line in `--c`, 180px wide (70% max), bottom-left radius `r-lg`; the pill sits on the line's top; "by" name in `ink2` after the pill. Click the pill to change the label.
- Add section row: dashed top line, "Add section" in `ink2`, then chips with the label dot: Problem, Build, Test, Reflection, More (opens the full list as a menu).
- Print: paper white, pill text white on the print colour (`p-*`), outlined ones 1px ring, bracket 1.6px. Print colours are today's printout colours so old and new printouts match (Test darkened so its white text passes).
- Never invent a 13th colour; never use a label colour for anything except its section.
