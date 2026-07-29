# LEBMONEY Admin Dashboard

Next.js + TypeScript + Tailwind, per the architecture decision (Phase 0): same design tokens as the mobile app, separate application, separate audience. Every page except Login is now connected to the real `lebmoney-api` backend.

## Run it
1. Start `lebmoney-api` first (see its README): `npm install && npx prisma generate && npx prisma migrate dev && npm run seed && npm run start:dev` — listens on `http://localhost:3001`
2. `npm install && npm run dev` here — listens on `http://localhost:3000`, redirects to `/login`

If your backend runs somewhere other than `localhost:3001`, set `NEXT_PUBLIC_API_BASE_URL` in a `.env.local` file.

## What's real
- **Overview** — live KPIs, live flagged transactions and KYC queue previews
- **Users** — live search, live detail + freeze/unfreeze (writes to the real audit log)
- **KYC Queue** — live pending list, live approve/reject — approving actually updates the user's KYC tier in the database
- **Transaction Monitoring** — live feed with a real flagged-only filter, live clear-flag/reverse/annotate actions
- **Support Tickets** — live queue, live conversation thread, live reply/resolve
- **Billers, Perks, Roles** — live CRUD against the backend
- **Audit Log** — reads the real append-only log; every action above writes to it

Every request authenticates with a static `x-admin-key` header (see `src/lib/adminApi.ts`), matching the backend's current (deliberately simple) `AdminGuard`.

## What's still not connected
- **Login** (`/login`) — still a hardcoded UI-only mock (any email + password `admin123` + code `123456`); it doesn't call the backend, and there's no real session — every other page just calls the API directly with the static admin key
- **Roles aren't enforced** — the backend tracks a Support Agent/Compliance Officer/Super Admin distinction (Roles page), but every admin endpoint currently accepts any valid `x-admin-key` regardless of role

## Next implementation steps
1. Real internal SSO/session-based admin auth, replacing the static API key
2. Enforce role-based access per endpoint (a Support Agent shouldn't be able to reverse transactions, for instance)
3. Compliance/Regulatory Reports
