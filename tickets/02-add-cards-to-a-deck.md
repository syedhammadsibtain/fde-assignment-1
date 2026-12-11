# 02 — Add cards to a deck

**PRD** [StudySprint](../docs/PRD.md)

**Blocked by:** 01 — Create and list decks

**Status:** ready-for-agent

## What to build

A student can open a deck and save plain-text question-and-answer cards.

## Acceptance criteria

- [ ] An empty deck prompts the student to add a card before studying.
- [ ] A saved card belongs to the selected deck, persists after reload, and starts in box 1.
- [ ] The server rejects an empty front with “Front is required”. It also rejects an empty back or either field over 200 characters without saving.
- [ ] Server-side validation tests cover the empty front, a 201-character back, and valid input at the limit.
- [ ] Row-level security is enabled for cards and database access stays on the server.
