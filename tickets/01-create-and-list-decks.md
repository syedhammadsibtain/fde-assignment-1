# 01 — Create and list decks

**PRD** [StudySprint](../docs/PRD.md)

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## What to build

A visitor can create a deck and find it in the shared deck list after reloading. Start with a runnable Next.js app connected to Supabase through server code.

## Acceptance criteria

- [ ] A visitor can create and list persisted decks without signing in.
- [ ] A name is required and has at most 80 characters after trimming. Saving “ Biology ” displays “Biology”.
- [ ] Saving “biology” after “Biology” displays “A deck with this name already exists”. Concurrent equivalent submissions create at most one deck.
- [ ] Row-level security is enabled for decks. Database access and credentials stay on the server.
- [ ] Tests exercise the approved Supabase-backed deck creation seam, and a local smoke test covers creation and reload.
