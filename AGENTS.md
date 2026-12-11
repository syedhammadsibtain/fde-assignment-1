# StudySprint

StudySprint is a flashcard app for creating decks, adding cards, and studying with Leitner boxes. The PRD belongs in `docs/PRD.md` and implementation tickets belong in `tickets/`. Follow the assignment PDF in the workspace root.

## Stack

Next.js App Router, TypeScript, Tailwind CSS, Supabase Postgres, and Vitest. Use npm and deploy to Vercel. The MVP has no login, AI, or paid APIs.

## Commands

- `npm run dev`
- `npm test`
- `npm run lint`
- `npm run build`

## Engineering rules

- Complete discovery using `grill-me`, write the PRD with `to-spec`, and break it into vertical slices with `to-tickets`. Wait for approval of the PRD and ticket breakdown before starting application development.
- Work on one unblocked ticket at a time on a branch from `main`. Use `implement` with the ticket path, present the plan, and wait for approval before coding. Ask before adding any npm package.
- Use `tdd` for all application logic. Run each new test to observe it fail, make the smallest change that passes, then refactor with tests passing. Preserve test coverage and never delete or weaken a test to make it pass.
- Read secrets from `process.env`. Never print or commit `.env` files. Use `SUPABASE_SECRET_KEY` only in server code. Enable row-level security on both Supabase tables and keep database reads and writes on the server.
- Validate card input on the server. Both front and back are required and each has a 200-character maximum.
- Keep files around 200 lines or fewer. Prefer simple, readable code.
- Use `frontend-design` for UI work. Follow the assignment's calm study direction with a warm off-white background, one strong accent color, a large readable flashcard, clear grading controls, and a phone-friendly layout.
- Run tests and smoke-test the feature locally. Review the branch with `code-review` and address findings before merging. Use clear commit messages and deploy after the create-and-list-decks slice works.
- Before submission, verify the live create-deck, add-card, and study flows. Capture the passing test run and Git history. The assignment requires at least six meaningful tests, at least six commits, and five short reflection answers.

## Agent skills

### Issue tracker

Track issues as local Markdown files in `tickets/`. See [issue tracker conventions](docs/agents/issue-tracker.md).

### Domain docs

StudySprint uses a single domain context. See [domain documentation conventions](docs/agents/domain.md).
