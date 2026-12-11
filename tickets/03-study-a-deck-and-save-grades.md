# 03 — Study a deck and save grades

**PRD** [StudySprint](../docs/PRD.md)

**Blocked by:** 02 — Add cards to a deck

**Status:** ready-for-agent

## What to build

A student can study each card once per session, reveal its answer, and save a grade that changes its priority in the next session.

## Acceptance criteria

- [ ] A session uses a fixed list, ordered by box, oldest first within each box, then stable card ID for ties. New cards wait for the next session.
- [ ] Reveal the answer before showing “Got it” and “Missed it”. Disable grading during saves. A failed save shows an error and allows a retry on the same card.
- [ ] “Got it” moves the card up one box to a maximum of 5. “Missed it” resets it to box 1. A successful save advances once.
- [ ] Progress uses the original card count and shows completion after the final grade. Leaving early preserves saved grades. Starting again uses the current boxes.
- [ ] Study-rule tests cover box 2 to 3, the box 5 cap, the reset from box 4, lowest-box-first order, and oldest-first order within a box.
