# PizzaHub — Frontend (Next.js 16 + Better Auth)

PizzaHub is a pizza ordering & delivery platform. **Customers** discover local
pizza shops, browse/search/filter menus, and place delivery orders. **Vendors
(restaurants)** publish menu items (subject to admin approval), manage incoming
orders, and can upgrade to a Premium subscription. **Admins** moderate users
and menu items and monitor subscription transactions.

This folder is the frontend. The Express backend lives in
[`../pizza-hub-server`](../pizza-hub-server) — **both must run** (or be
deployed) for the app to work, and they share one MongoDB database.

[![Live Demo](https://img.shields.io/badge/Live_Demo-PizzaHub-D4FF00?style=for-the-badge&logo=vercel&logoColor=black)](https://pizza-hub-client-ruddy.vercel.app/)
[![Live API](https://img.shields.io/badge/Live_API-PizzaHub-D4FF00?style=for-the-badge&logo=vercel&logoColor=black)](https://pizza-hub-server-beta.vercel.app/)

---

## Tech stack

| Area        | Choice                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Framework   | Next.js 16 (App Router, `src/`, Turbopack), React 19, TypeScript                                                         |
| Styling/UI  | Tailwind CSS v4, shadcn-style components (`src/components/ui`)                                                           |
| Auth        | **Better Auth on the frontend** (`src/app/api/auth/[...all]`, MongoDB adapter, JWT plugin, optional Google OAuth)        |
| Backend API | Separate Express server; this app sends Better Auth JWTs (`Authorization: Bearer …`) which the backend verifies via JWKS |
| Images      | `next/image` everywhere (via `SafeImage` with a local placeholder fallback); uploads go to **ImgBB**                     |
| Payments    | Stripe Checkout (backend-created sessions, webhook-verified)                                                             |
| Extras      | Framer Motion animations, `next-themes` dark/light mode, Sonner toasts, Lucide icons                                     |

## Features

- **Home** — hero banner, featured approved items (Premium vendors first), category explorer, “Why PizzaHub”, “How it works”, testimonials.
- **Browse Menu** (`/menu`) — public; search by name (as-you-type), filter by category/location, sort by price (asc/desc), loading & empty states.
- **Item Details** (`/menu/[id]`) — private (redirects to Sign In with return URL); image gallery, vendor info, order form (delivery date/address/message). Vendors can't order their own items; admins can't order.
- **Auth** — email/password (min 6 chars, upper + lower case, live rules checklist) and Google; role chosen at sign-up (Customer/Vendor — Admin is **never** creatable publicly). Redirects by role after login.
- **Customer** — dashboard overview (order stats + chart), My Orders (cancel pending only), Favorites/wishlist (heart any card).
- **Vendor** — dashboard overview (item/order stats + charts), Add/Edit/Delete menu items with ImgBB image upload (new items start `Pending`), availability toggle, Customer Orders (accept/reject once), Subscription page (Free = max 3 active items; Premium via Stripe Checkout).
- **Admin** — overview (users/items/transactions + revenue + chart), Manage Users (search/filter/block — blocking instantly kills backend access), Manage Menu Items (approve/reject/deactivate/delete), Transactions (read-only; owned by Stripe webhooks).
- **Profile Settings** — update name, business name (vendors), profile image; role/plan cannot be changed here.
- Custom 404 (“Slice Not Found”), error page, loading skeletons, toast notifications for every success/error (no `alert()`), fully responsive with a mobile sidebar/drawer.

## Project structure

```
pizza-hub-client/
├── public/placeholder-pizza.svg      # fallback art for broken images
├── src/
│   ├── app/
│   │   ├── api/auth/[...all]/        # Better Auth route handler
│   │   ├── icon.svg                  # favicon
│   │   ├── page.tsx                  # Home
│   │   ├── menu/                     # Browse + [id] details
│   │   ├── sign-in/  sign-up/
│   │   ├── favorites/  profile/
│   │   ├── payment-success/  payment-cancel/
│   │   └── dashboard/                # role-based layouts & pages
│   │       ├── customer/  vendor/  admin/
│   ├── components/                   # Navbar, Footer, MenuCard, SafeImage,
│   │                                 # GoogleButton, MenuItemForm, ui/*
│   └── lib/                          # auth.ts, auth-client.ts, api.ts,
│                                     # upload.ts, hooks.ts, types, constants
```

## Prerequisites

- Node.js 20+ and npm
- MongoDB (Atlas cluster recommended — free tier works)
- The backend running (see server README) — or its deployed URL
- Optional: ImgBB API key (menu images), Google OAuth credentials, Stripe (server-side)

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable                                    | Required | Description                                                                                                                                     |
| ------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `MONGODB_URI`                               | ✅       | Same Atlas DB as the server. Network Access must allow `0.0.0.0/0` for Vercel.                                                                  |
| `BETTER_AUTH_SECRET`                        | ✅       | Long random secret (≥ 32 chars).                                                                                                                |
| `BETTER_AUTH_URL`                           | ✅       | Public URL of **this** app (`http://localhost:3000` locally). The backend fetches JWKS from `<BETTER_AUTH_URL>/api/auth/jwks`.                  |
| `NEXT_PUBLIC_APP_URL`                       | ✅       | Same as above (trusted origins).                                                                                                                |
| `NEXT_PUBLIC_API_URL`                       | ✅       | Backend base URL (`http://localhost:5000` locally; deployed server URL in prod). Baked in at build time — changing it needs a rebuild/redeploy. |
| `NEXT_PUBLIC_IMGBB_API_KEY`                 | 🔶       | ImgBB key for menu-item uploads. Without it, uploads fall back to data-URL previews.                                                            |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | 🔶       | Enables Google sign-in. Redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google`.                                                             |

## Run locally

```bash
# 1) Start the backend first (separate terminal — see ../pizza-hub-server/README.md)
# 2) This frontend:
cp .env.example .env.local   # fill in the values above
npm install
npm run dev                  # http://localhost:3000
```

Seed demo data (optional, from the server folder): `npm run seed` — creates
admin/vendor/premium-vendor/customer accounts (password `PizzaHub123`) plus
menu items, orders and a transaction.

### Demo Login Credentials

After running `npm run seed` once (from `../pizza-hub-server`), sign in with:

| Role             | Email                         | Password      | Notes                                                  |
| ---------------- | ----------------------------- | ------------- | ------------------------------------------------------ |
| Admin            | `admin@pizzahub.com`          | `PizzaHub123` | Full Admin Dashboard                                   |
| Vendor (Free)    | `vendor@pizzahub.com`         | `PizzaHub123` | Tony's Slice House (Riverside)                         |
| Vendor (Premium) | `premium.vendor@pizzahub.com` | `PizzaHub123` | Bella Forno (Downtown) — Premium badge, featured items |
| Customer         | `customer@pizzahub.com`       | `PizzaHub123` | Carol Customer                                         |
| Customer         | `customer2@pizzahub.com`      | `PizzaHub123` | Dan Diner                                              |

> Demo accounts only — run `npm run seed` in the server folder first if
> signing in fails, and don't use these credentials in a real production
> deployment beyond evaluation.

### Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Development server         |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Next.js lint               |

## Deploy on Vercel

Two Vercel projects (one per folder). For this frontend:

1. New project → Root Directory = `pizza-hub-client`, framework Next.js (auto-detected).
2. Set all env vars above to production values (`BETTER_AUTH_URL`/`NEXT_PUBLIC_APP_URL` = this project's live URL, `NEXT_PUBLIC_API_URL` = server project's live URL).
3. Deploy the **server first**, then this project; finally set the server's `BETTER_AUTH_URL` and `CLIENT_URL` to this URL and redeploy both once so the values are baked in.

## How auth & protected routes work

- Better Auth runs here (route handler + Mongo adapter) and owns the `users`,
  `sessions`, `accounts`, `verifications`, `jwks` collections. The business
  collections `menuItems`, `orders`, `transactions` live in the **same**
  database and are managed by the Express backend.
- After sign-in the client fetches a short-lived JWT (`authClient.jwt.getToken()`)
  and sends it to the backend; the backend verifies it against this app's JWKS.
- Dashboard guards wait for the session **and** role before redirecting, so a
  hard reload on `/dashboard/...` or `/menu/[id]` shows a loader instead of
  bouncing a signed-in user to Login. Role enforcement happens again on the
  backend (hiding links is never trusted).

## Troubleshooting

- **Login loop / “Invalid origin”** — `BETTER_AUTH_URL` must exactly match the
  URL you're browsing (including scheme/port locally).
- **API calls fail (`Cannot reach the server`)** — backend not running or
  `NEXT_PUBLIC_API_URL` wrong; rebuild after changing it.
- **Blocked-user sign-out** — expected: the backend returns 403 and the app
  signs the user out with a toast.
