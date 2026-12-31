# LOWKEY ecommerce demo

## Demo authentication and orders

The browser pages store demo accounts, sign-in state, and orders in the
current browser's local storage. This data does not sync to other browsers or
devices and can be changed or cleared by the user. Do not use a real password
or treat this as production authentication.

The existing auth and order API routes are intentionally retained, but the
browser pages no longer call them. Direct use of those server routes still
requires PostgreSQL: apply `database/migrations/0001_create_demo_auth.sql` and
set `DATABASE_URL`.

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
shown in the order details to try the tracking page. Account and order data
remain available only in the same browser where they were created.

The catalog API uses local seed data. The bag is also saved in the current
browser's local storage.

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
