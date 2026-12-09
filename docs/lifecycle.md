# Project lifecycle

## Architecture

- Next.js App Router and React Server Components render a public portfolio.
- Supabase Postgres stores portfolio project records. Anonymous visitors can read published rows; browser roles cannot write. Add content in the Supabase dashboard or through a reviewed migration.
- Vercel builds deployments from Git. Pull requests get preview deployments; merging to `main` publishes production.
- Keep the portfolio static or server-rendered until a real interaction needs client state. Do not add Auth, an admin app, analytics, email delivery or a CMS until there is a concrete need.

## Change lifecycle

1. Create a short-lived branch from `main` and make one focused change.
2. For database changes, create a migration with `npx supabase migration new <name>`. Keep schema and access-policy changes in the same migration.
3. Run `npm run db:reset` and `npm run db:test` for schema changes. Run `npm run check` for every application change.
4. Open a pull request. GitHub Actions runs lint, type checks and a production build; Vercel supplies a Preview deployment for visual review.
5. Review the preview on mobile and desktop, keyboard navigation, page metadata, links, image alternatives and browser console before merging.
6. Link the production project deliberately with `npx supabase link --project-ref <project-ref>`, then apply reviewed migrations before merging any app change that requires the new schema. With Supabase CLI v3, hosted targets must be explicit: use `npm run db:push:dry`, inspect the output, then run `npm run db:push` deliberately.
7. Merge to `main`; Vercel publishes the production deployment. Check the deployment and logs, then use Vercel's rollback if the application release is faulty.

Production migrations should be additive and backward-compatible with the current deployment. Fix a bad migration with a new forward migration; do not reset a production database.

## Environments and secrets

- Local: local Supabase stack, `.env.local`, and uncommitted development data.
- Preview: Vercel Preview variables. Until a separate staging database exists, Preview can read the same public portfolio data as Production; never point it at a database with private draft exposure.
- Production: Vercel Production variables and the production Supabase project.

Use `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for publishable read access. A publishable key is expected to be public; Row Level Security is the access boundary. `DATABASE_URL` and `DIRECT_URL` are PostgreSQL credentials for trusted server-side tooling only; the current site does not need them at runtime. Never expose either through `NEXT_PUBLIC_*` or client-side code. Secret/service-role keys must also remain server-side and are not needed by the current read-only site.

## Operations and recovery

- Check Vercel deployment status and function logs after releases; check Supabase project health, database size, egress and advisories periodically.
- Supabase Free projects can pause after a week of low activity. Resume a paused project from the dashboard. Free projects do not provide downloadable managed backups, so export data with `npx supabase db dump --remote --file ../portfolio-backup.sql` before meaningful schema/content changes and keep that export outside the repository.
- Keep migrations in Git as the source of schema history. Restore exported data only after confirming the target project and reviewing the SQL.
- Vercel Hobby is limited to personal, non-commercial use. Confirm the site's use fits its current terms; if the portfolio is used for commercial work, switch to an eligible plan before production use.
- Revisit provider quotas and terms before launch because free-plan allowances can change.

## Before launch

- Replace the placeholder with supplied name, biography, projects, links and licensed images; verify every claim and URL.
- Add `metadataBase`, canonical metadata and a sitemap once a domain is selected.
- Set local and Vercel Preview/Production Supabase variables; apply reviewed migrations to the intended production project.
- Confirm the Vercel Hobby use is eligible, then connect the Git repository and select `main` as the production branch.
- Smoke-check the deployed URL, responsive layout, accessibility, metadata, 404 behavior and database read permissions.
- If collecting contact details, add a separate reviewed feature for validation, abuse protection, privacy/retention and delivery; the current schema deliberately does not store visitor submissions.
