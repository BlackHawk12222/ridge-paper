-- Phase 4: team status for the Team screen.
-- Members (and only members) can see each member's name, whether they have
-- ever signed in, when they last signed in and when they were invited.
-- Emails and everything else in auth.users stay hidden.
create or replace function public.ridge_team()
returns table(name text, joined boolean, last_seen timestamptz, invited_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select m.name, u.last_sign_in_at is not null, u.last_sign_in_at, u.invited_at
  from public.ridge_members m
  left join auth.users u on u.id = m.id
  where exists (select 1 from public.ridge_members me where me.id = auth.uid())
$$;
revoke execute on function public.ridge_team() from public, anon;
grant execute on function public.ridge_team() to authenticated;
