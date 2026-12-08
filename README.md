# TRX Apps

Reusable mobile-first PWA starter built with React, Vite, TypeScript, Tailwind CSS, TanStack Query, lucide-react, Vaul, and Supabase.

## Stack
- React + Vite + TypeScript
- Tailwind CSS
- TanStack Query for server state
- Vaul for mobile bottom sheets
- lucide-react icons
- vite-plugin-pwa for installability and offline app shell
- Supabase Postgres

## Setup
1. Install Node.js 20.19+ and npm.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Apply `supabase/migrations/001_trx_apps_init.sql` to the intended Supabase project.
5. Run `npm run dev`.

## Scripts
- `npm run dev` — local development
- `npm run build` — production build and TypeScript check
- `npm run preview` — preview production build

## Supabase conventions
All objects introduced by this starter use the `trx_apps_` prefix. The migration creates only `public.trx_apps_items`; it does not modify existing tables, policies, buckets, or Edge Functions. The sample item table is intended for non-sensitive demo/content data. Its anon CRUD policies make rows publicly readable and writable; review or replace those policies before storing private or business-critical data.

The existing WhatsApp integration is deliberately left untouched. Connect it as a separate feature after auditing its current schema and Edge Function contracts.

## GitHub Pages
The Vite base defaults to `/`. If deploying to GitHub Pages at `https://<owner>.github.io/trx-apps/`, set `VITE_BASE_PATH=/trx-apps/` in the build environment.

## Structure
See `src/features/items` for the reusable CRUD example and `src/components/layout/AppShell.tsx` for the viewport/scroll containment architecture.
