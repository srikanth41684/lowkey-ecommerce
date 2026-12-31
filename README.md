# LOWKEY ecommerce demo

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo checkout

Create an account using a throwaway email and a password of at least 8
characters. Add products to the bag, sign in, and place a demo order. Checkout
does not ask for card details and does not charge money. Use the tracking code
shown in the order details to try the tracking page.

The catalog and order APIs use local seed data. Accounts and sessions are
stored in Netlify Database (Postgres), using the migration in
`netlify/database/migrations`. Netlify applies this migration during deploy
when Netlify Database is enabled for the site. For local development, use
`netlify dev` with Netlify Database or set `DATABASE_URL` to a PostgreSQL
database that has the migration applied.

Demo orders are still held in server memory and are cleared when the server
restarts. The bag is saved in the current browser's local storage. Existing
accounts created before database setup were stored only in memory and need to
be created again after deployment.

This is still a demo storefront. Use production-grade authentication,
persistent order storage, and a payment provider before accepting real orders.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/categories` | List active categories |
| `GET` | `/api/products` | List active products; supports `search` and `category` |
| `POST` | `/api/auth/sign-up` | Create a demo account and session |
| `POST` | `/api/auth/sign-in` | Sign in to a demo account |
| `GET` | `/api/auth/session` | Read the current demo session |
| `POST` | `/api/auth/sign-out` | End the current demo session |
| `GET`, `POST` | `/api/orders` | List the signed-in user's orders or create an order |
| `GET` | `/api/orders/[orderId]` | Read an owned order |
| `GET` | `/api/orders/track/[trackingCode]` | Public demo tracking lookup |
