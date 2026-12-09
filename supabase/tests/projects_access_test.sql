BEGIN;
SELECT plan(1);

-- Examples: https://pgtap.org/documentation.html

SELECT * FROM finish();
ROLLBACK;
begin;

select plan(5);

insert into public.projects (slug, title, summary, is_published)
values
  ('published-example', 'Published example', 'Public project fixture.', true),
  ('draft-example', 'Draft example', 'Private draft fixture.', false);

set local role anon;

select is(
  (select count(*)::integer from public.projects),
  1,
  'anonymous visitors can see published projects only'
);

select throws_ok(
  $$insert into public.projects (slug, title, summary) values ('visitor-write', 'Visitor write', 'Must fail.')$$,
  '42501',
  null,
  'anonymous visitors cannot create projects'
);

select throws_ok(
  $$update public.projects set title = 'Changed' where slug = 'published-example'$$,
  '42501',
  null,
  'anonymous visitors cannot update projects'
);

select throws_ok(
  $$delete from public.projects where slug = 'published-example'$$,
  '42501',
  null,
  'anonymous visitors cannot delete projects'
);

reset role;

select ok(
  not has_table_privilege('authenticated', 'public.projects', 'select'),
  'authenticated clients have no direct table access'
);

select * from finish();
rollback;
