# Portfolio

Next.js portfolio project with TypeScript, Tailwind CSS, Supabase Postgres and Vercel.

## Requirements

- Node.js 22 LTS (20.9 or later is required by Next.js 16)
- Docker Desktop for the local Supabase stack
- npm

## Local development

1. Install dependencies: `npm ci`
2. Start Supabase: `npm run db:start`
3. Copy `.env.example` to `.env.local` and set the local URL and publishable key printed by Supabase.
4. Apply migrations and run database access tests: `npm run db:reset` then `npm run db:test`.
5. Start the site: `npm run dev`.

The home page is intentionally a placeholder until real portfolio material is supplied. See [docs/lifecycle.md](docs/lifecycle.md) for development, review, deployment and recovery procedures.

## Quality checks

Run `npm run check` before opening a pull request. It runs ESLint, TypeScript and a production build. Database migrations have a separate local test command (`npm run db:test`).

## Supabase credentials

Only the project URL and publishable key belong in `NEXT_PUBLIC_*` variables. Never put a Supabase secret/service-role key in the browser, a `NEXT_PUBLIC_*` variable, or a committed file. Production and Preview variables belong in Vercel project settings; local secrets belong in the ignored `.env.local` file.
