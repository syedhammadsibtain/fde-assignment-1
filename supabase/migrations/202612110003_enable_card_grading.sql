alter table public.cards
  add column grade_revision uuid not null default gen_random_uuid();

revoke update on public.cards from service_role;
grant update (box, grade_revision) on public.cards to service_role;

create function public.study_card_snapshot(target_deck_id uuid)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce(jsonb_agg(to_jsonb(card)), '[]'::jsonb)
  from (
    select id, front, back, box, created_at, grade_revision
    from public.cards
    where deck_id = target_deck_id
  ) as card;
$$;

revoke execute on function public.study_card_snapshot(uuid) from public, anon, authenticated;
grant execute on function public.study_card_snapshot(uuid) to service_role;
