-- Ridge Paper · Phase 1: page locks, team photo uploads, Archer-only messages.
-- Safe to run more than once. Run after schema.sql.
begin;

-- True when the page, or any page above it, has "locked": true in its body.
create or replace function public.ridge_is_locked(pid text) returns boolean
language sql stable security definer set search_path = public as $$
  with recursive up(id, parent, locked, depth) as (
    select id, body->>'parent', (body->'locked') = 'true'::jsonb, 0 from ridge_pages where id = pid
    union all
    select p.id, p.body->>'parent', (p.body->'locked') = 'true'::jsonb, up.depth + 1
    from ridge_pages p join up on p.id = up.parent where up.depth < 40
  )
  select coalesce(bool_or(locked), false) from up
$$;

-- Archer can do anything. Everyone else cannot change locked pages (or pages inside them),
-- cannot lock pages, cannot add pages inside a locked page, cannot post Archer's messages,
-- and can only write their own read receipts.
create or replace function public.ridge_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare me text;
begin
  if auth.uid() is null then return coalesce(new, old); end if;  -- dashboard / service role
  select name into me from ridge_members where id = auth.uid();
  if me = 'Archer' then return coalesce(new, old); end if;
  if tg_op in ('UPDATE', 'DELETE') and ridge_is_locked(old.id) then
    raise exception 'This page is locked by Archer' using errcode = '42501';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  if (new.body->'locked') = 'true'::jsonb then
    raise exception 'Only Archer can lock pages' using errcode = '42501';
  end if;
  if coalesce(new.body->>'parent', '') <> '' and ridge_is_locked(new.body->>'parent') then
    raise exception 'That section is locked by Archer' using errcode = '42501';
  end if;
  if new.id = 'ridge-news' then
    raise exception 'Only Archer can post messages' using errcode = '42501';
  end if;
  if new.id like 'ridge-seen-%' and new.id <> 'ridge-seen-' || coalesce(me, '') then
    raise exception 'Read receipts belong to their owner' using errcode = '42501';
  end if;
  return new;
end $$;

revoke all on function public.ridge_is_locked(text) from public, anon, authenticated;
revoke all on function public.ridge_guard() from public, anon, authenticated;

drop trigger if exists ridge_guard on public.ridge_pages;
create trigger ridge_guard before insert or update or delete on public.ridge_pages
  for each row execute function public.ridge_guard();

-- Every approved member can upload notebook photos (JPEG, 1 MB max, set on the bucket).
drop policy if exists ridge_seed on storage.objects;
drop policy if exists ridge_upload on storage.objects;
create policy ridge_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'ridge-photos' and exists (select 1 from public.ridge_members where id = auth.uid()));

commit;
