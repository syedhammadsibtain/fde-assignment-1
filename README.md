# StudySprint

StudySprint is a flashcard app for creating shared decks, adding cards, and studying with the Leitner system. Correct answers advance a card by one box, up to box 5. Missed answers send it back to box 1. Each new session starts with the lowest boxes.

## Assignment links

- [GitHub repository](https://github.com/syedhammadsibtain/fde-assignment-1)
- [Live Vercel site](https://fde-assignment-1.vercel.app)
- [Product requirements document](docs/PRD.md)
- [Implementation tickets](tickets/)

## Evidence

Both screenshots show recorded command output from `main` at `4125b78`, displayed in a browser for capture.

### Tests

`npm test` passed all 24 tests across five files.

![Screenshot of npm test output showing 24 passing tests](docs/evidence/npm-test.jpg)

### Git history

`git log --oneline` shows 16 commits, including the merges for tickets 01 through 04.

![Screenshot of git log showing 16 commits](docs/evidence/git-log.jpg)

## Reflection

1. **Which discovery recommendation did I disagree with, and why?** I disagreed with allowing duplicate deck names. Requiring unique names makes it easier to tell which deck I’m opening or adding cards to, even when someone types the same name with different capitalization.
2. **What did I cut from scope, and why?** I left out accounts, editing and deletion, imports, and statistics. That kept the assignment focused on creating decks, adding cards, and reviewing them with the Leitner system.
3. **What bug did review or a test catch?** Review caught that trimming before counting let a 201-character submission through if it ended in a space. I added regression tests for both card fields and changed validation to count the submitted text before trimming.
4. **How do `CLAUDE.md` rules differ from a skill like `tdd`?** `CLAUDE.md` sets project-wide rules, such as keeping secrets server-side and waiting for plan approval. The `tdd` skill guides how to implement behavior by writing a failing test first, then making the smallest change that passes.
5. **Why keep `.env.local` out of Git, and where do production keys live?** `.env.local` can hold the Supabase secret key, which gives server-level database access. Production values are stored in Vercel’s Production environment variables and read by server code.

## Local development

See [local development setup](docs/local-development.md) for the Supabase migrations, environment variables, and project commands.
