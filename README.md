# BookNow

A Chennai-first bike and car marketplace software prototype built with Next.js 15, React 19 and Supabase.

## Included
- Email/password sign-up, sign-in, email confirmation callback and sign-out.
- Cookie-backed Supabase SSR session refresh.
- Customer dashboard with saved demo booking requests.
- Vehicle-owner access requests and vehicle listing submission.
- Admin review UI for owner requests and vehicle listings.
- Marketplace view for approved and available listings.
- Supabase Row Level Security on existing database tables.

## Local setup
1. Use Node.js 20 or later.
2. Copy .env.example to .env.local.
3. Run npm install.
4. Run npm run dev and open http://localhost:3000.

Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your local environment and hosting provider. The publishable key is intended for browser use. Never add a Supabase secret or service-role key to NEXT_PUBLIC variables or commit it to GitHub.

The connected Supabase project already contains profiles, account_roles, vehicles and ride_requests tables with RLS policies. This build uses those tables and does not apply a new schema migration.

## Launch boundary
This is a functional software prototype, not an operational transport service. Saved booking requests are demo records only: the app does not dispatch drivers, assign vehicles, contact transport providers, verify permits or insurance, or collect payments. A real transport launch requires adult-operated legal, regulatory, insurance, safety and operational review.

Admin approval screens require an admin role granted through a trusted project-owner process. Users cannot grant themselves admin access.
