alter table public.cards
  add column grade_revision uuid not null default gen_random_uuid();

revoke update on public.cards from service_role;
grant update (box, grade_revision) on public.cards to service_role;
