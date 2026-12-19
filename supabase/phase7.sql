-- Ridge Paper · one-use team invite link
-- There is one current invite code. Archer copies a link with it; the
-- ridge-join Edge Function swaps it for a new code the moment someone joins,
-- so a link that gets passed around stops working after one use.

create table if not exists public.ridge_invite (
  id int primary key default 1 check (id = 1),
  code text not null,
  changed_at timestamptz not null default now()
);
alter table public.ridge_invite enable row level security;
revoke all on table public.ridge_invite from public, anon, authenticated;
grant select, insert, update on table public.ridge_invite to service_role;

create or replace function public.ridge_new_code() returns text
language sql volatile set search_path = public as
$$ select replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '') $$;
revoke execute on function public.ridge_new_code() from public, anon, authenticated;

insert into public.ridge_invite (id, code) values (1, public.ridge_new_code()) on conflict (id) do nothing;

-- Archer reads the current code, or replaces it (fresh = true) so old links stop working.
create or replace function public.ridge_invite_code(fresh boolean default false) returns text
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if not exists (select 1 from ridge_members where id = auth.uid() and name = 'Archer') then
    raise exception 'Only Archer can see the invite link' using errcode = '42501';
  end if;
  if fresh then
    update ridge_invite set code = ridge_new_code(), changed_at = now() where id = 1;
  end if;
  select i.code into c from ridge_invite i where i.id = 1;
  return c;
end $$;
revoke execute on function public.ridge_invite_code(boolean) from public, anon;
grant execute on function public.ridge_invite_code(boolean) to authenticated;

-- Whoever holds the current code can see which names are still open.
-- Returns null when the code is wrong or already used.
create or replace function public.ridge_invite_check(invite text) returns text[]
language sql stable security definer set search_path = public as $$
  select case when exists (select 1 from ridge_invite i where i.id = 1 and i.code = invite)
    then array(select n from unnest(array['Kyle', 'Micah', 'Daniel']) n
               where not exists (select 1 from ridge_members m where m.name = n))
  end
$$;
revoke execute on function public.ridge_invite_check(text) from public;
grant execute on function public.ridge_invite_check(text) to anon, authenticated;
