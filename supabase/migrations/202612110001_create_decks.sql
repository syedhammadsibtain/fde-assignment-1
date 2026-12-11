create table public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (name = btrim(name) and char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create unique index decks_name_case_insensitive_key on public.decks (lower(name));

alter table public.decks enable row level security;

revoke all on table public.decks from anon, authenticated;
grant select, insert on table public.decks to service_role;
