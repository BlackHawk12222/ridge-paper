-- Run once in a dedicated Supabase project. Invite the four users in Auth.
-- In ridge_members add each confirmed Auth user UUID and their first name.
begin;
create table public.ridge_members (
  id uuid primary key references auth.users(id) on delete cascade,
  name text unique not null check (name in ('Archer','Kyle','Micah','Daniel'))
);
create table public.ridge_pages (
  id text primary key,
  revision integer not null default 1,
  body jsonb not null check (body->>'id'=id),
  editor uuid not null default auth.uid()
);
alter table public.ridge_members enable row level security;
alter table public.ridge_pages enable row level security;
revoke all on public.ridge_members,public.ridge_pages from public,anon,authenticated;
grant select on public.ridge_members,public.ridge_pages to authenticated;
grant insert,update on public.ridge_pages to authenticated;
create policy own_membership on public.ridge_members for select to authenticated using (id=auth.uid());
create policy team_notes on public.ridge_pages for all to authenticated
using (exists(select 1 from public.ridge_members where id=auth.uid()))
with check (editor=auth.uid() and exists(select 1 from public.ridge_members where id=auth.uid()));
alter publication supabase_realtime add table public.ridge_pages;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('ridge-photos','ridge-photos',false,1048576,array['image/jpeg']);
create policy ridge_read on storage.objects for select to authenticated using(bucket_id='ridge-photos' and exists(select 1 from public.ridge_members where id=auth.uid()));
create policy ridge_seed on storage.objects for insert to authenticated with check(bucket_id='ridge-photos' and exists(select 1 from public.ridge_members where id=auth.uid() and name='Archer'));
commit;
