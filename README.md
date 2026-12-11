# booknow

A Chennai-first bike and car ride marketplace prototype built with Next.js and Supabase.

## Current status
- [x] Initial Next.js app scaffold
- [x] Responsive landing page
- [x] Supabase browser-client helper
- [ ] Configure local environment variables
- [ ] Implement customer, owner and driver authentication
- [ ] Build vehicle submission and admin review screens
- [ ] Build a demo-only booking workflow
- [ ] Add automated tests and deployment checks

## Run locally
1. Install Node.js 20 or later.
2. Copy .env.example to .env.local.
3. Add your Supabase project URL and publishable/anon key to .env.local.
4. Run npm install.
5. Run npm run dev and open http://localhost:3000.

Never put a Supabase service-role key in browser code or commit secrets to GitHub.

## Safety and launch boundary
This repository is a software-learning prototype. It does not dispatch real rides or establish that any driver, vehicle, permit, insurance, payment flow or operator is approved. Keep all booking interactions in test/demo mode. A real transport service requires adult oversight and independent legal, regulatory, insurance, safety and operational review before launch.
