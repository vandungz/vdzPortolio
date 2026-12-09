create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null,
  summary text not null,
  role text,
  year smallint check (year is null or year between 1900 and 2200),
  skills text[] not null default '{}',
  cover_image_url text,
  live_url text,
  repository_url text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index projects_published_order_idx
  on public.projects (sort_order, created_at desc)
  where is_published;

alter table public.projects enable row level security;
revoke all on table public.projects from anon, authenticated;
grant select on table public.projects to anon;

create policy "Published projects are public"
  on public.projects
  for select
  to anon
  using (is_published);
