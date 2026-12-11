create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200 and front ~ '[^[:space:]]'),
  back text not null check (char_length(back) between 1 and 200 and back ~ '[^[:space:]]'),
  box integer not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_creation_idx on public.cards (deck_id, created_at, id);

alter table public.cards enable row level security;

revoke all on table public.cards from anon, authenticated;
grant select, insert on table public.cards to service_role;
