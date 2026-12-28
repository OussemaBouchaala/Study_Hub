-- Anonymous visit counter of Study Hub Academy. Run once in the Supabase SQL editor.
-- No name, no e-mail, no IP address: only a random number per browser, the day and the subject.
create schema if not exists private;
create table if not exists public.visits (
  day date not null default (now() at time zone 'Africa/Tunis')::date,
  device uuid not null,
  subject text not null,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  primary key (day, device, subject)
);
create index if not exists visits_last_seen on public.visits (last_seen);
alter table public.visits enable row level security;          -- no policy: nobody reads or writes the table directly
revoke all on public.visits from anon, authenticated;

create table if not exists private.admins (user_id uuid primary key references auth.users (id) on delete cascade);
alter table private.admins enable row level security;

-- called by every visitor, once a minute while the page is visible
create or replace function public.ping(d uuid, s text) returns void language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'Africa/Tunis')::date;
begin
  if d is null or s is null or s not in ('home','game','planif','conduite','iot','entrepreneuriat','mobiles','eco','indexation','arch','normes','apprentissage','ethical','devops','cyberops') then return; end if;
  update public.visits set last_seen = now() where day = today and device = d and subject = s;
  if found then return; end if;
  if (select count(*) from public.visits where day = today) > 20000 then return; end if;   -- flood protection
  insert into public.visits (day, device, subject) values (today, d, s) on conflict (day, device, subject) do update set last_seen = now();
end $$;

-- admins only
create or replace function public.visit_stats() returns json language plpgsql stable security definer set search_path = '' as $$
declare today date := (now() at time zone 'Africa/Tunis')::date;
begin
  if not exists (select 1 from private.admins where user_id = auth.uid()) then raise exception 'not an admin' using errcode = '42501'; end if;
  return json_build_object(
    'now',   (select count(distinct device) from public.visits where last_seen > now() - interval '2 minutes'),
    'today', (select count(distinct device) from public.visits where day = today),
    'week',  (select count(distinct device) from public.visits where day > today - 7),
    'total', (select count(distinct device) from public.visits),
    'days',  (select json_agg(json_build_array(g::date, (select count(distinct v.device) from public.visits v where v.day = g::date)) order by g) from generate_series(today - 13, today, interval '1 day') g),
    'subjects', (select coalesce(json_object_agg(x.subject, json_build_array(x.n, x.t, x.w, x.a)), '{}'::json) from (
      select v.subject,
        (select count(*) from (select distinct on (l.device) l.device, l.subject from public.visits l where l.last_seen > now() - interval '2 minutes' order by l.device, l.last_seen desc) c where c.subject = v.subject) n,
        count(distinct v.device) filter (where v.day = today) t, count(distinct v.device) filter (where v.day > today - 7) w, count(distinct v.device) a
      from public.visits v group by v.subject) x));
end $$;

revoke all on function public.ping(uuid, text) from public, anon, authenticated;
revoke all on function public.visit_stats() from public, anon, authenticated;
grant execute on function public.ping(uuid, text) to anon, authenticated;
grant execute on function public.visit_stats() to authenticated;
