# ProgressRing

The progress ring shows how ready the notebook is for the next event (Event ready card, Competition check).

- 56px, 4px stroke; track `line`, fill `success` (`warning` below 50%, `is-low`); round cap; percentage `t-sm` 600 in the middle.
- Always next to words that say the same thing: "21 of 54 entries ready". Never "54 of 54 entries need work" (count what is done, not what is missing).
- Fills over `dur-slow` on first view; static with reduced motion.
