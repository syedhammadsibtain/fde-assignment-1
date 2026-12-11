# Run StudySprint locally

1. Create a Supabase project or use a development project. Apply the migrations in version order in the Supabase SQL editor or with the Supabase CLI.
2. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `.env.local`. Use the project URL and a server-side secret key.
3. Run `npm ci` and `npm run dev`, then open localhost on port 3000.
4. Create “ Biology ” and reload. The list should show “Biology”. Try “biology” and confirm that the form reports the duplicate.

Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` for the code checks.

## Production

[Open StudySprint](https://fde-assignment-1.vercel.app). Vercel deploys from the GitHub repository's `main` branch. Production uses the hosted Supabase project in FDE Learning.
