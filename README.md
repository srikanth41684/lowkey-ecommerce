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

The catalog and order APIs use local seed data. Accounts, sessions, and orders
are held in server memory and are cleared when the server restarts. The bag is
saved in the current browser's local storage. This implementation is for local
demonstration only; use a persistent database, production authentication, and a
payment provider before deploying a real store.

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
