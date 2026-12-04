# Everyday Fashion

A modern, responsive fashion storefront built with React, TypeScript, Vite, Tailwind CSS, and a SQLite-backed Node API.

## Pages

- **Home**: seasonal hero and featured collection
- **Shop**: searchable, filterable product catalog
- **Product**: responsive product detail view
- **Journal**: brand story page
- **Cart**: item management and order summary
- **Checkout**: demo shipping and payment form
- **About**: brand story, design values, and responsible production principles
- **Contact**: studio information and a contact form

## Development

Requires Node.js 22.13 or newer. The first launch creates `everyday-fashion.sqlite` and seeds the product catalog.

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in the browser. The dev command starts both Vite and the API server. Products, reviews, account credentials, sessions, cart, wishlist, orders, newsletter subscriptions, and contact messages are stored in SQLite.

Accounts use email and password; passwords are stored as salted scrypt hashes. Checkout creates a demo order record only. It does not collect card details or process payment.

## What SQLite Means Here

SQLite is a relational database that stores its data in a file instead of requiring a separate database server. This project’s database file is `everyday-fashion.sqlite`. Inside it, related data is organized into tables, such as products, reviews, accounts, carts, and orders. The Node.js API reads and writes those tables, and the data remains available after the app is restarted as long as the database file is kept.

This makes SQLite convenient for local development and small deployments. For a hosted deployment, the database file needs persistent disk storage; if the host deletes local files when restarting or redeploying, the database should instead live on a persistent volume or use a hosted database service.

API routes:

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id/reviews`
- `POST /api/products/:id/reviews`
- `GET /api/session`
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`
- `GET /api/cart`, `PUT /api/cart`
- `GET /api/wishlist`, `PUT /api/wishlist`
- `GET /api/orders`, `POST /api/orders`
- `POST /api/newsletter`, `POST /api/contact`

## Production

```bash
npm run build
npm run dev:api
npm run preview
```

For local production-preview testing, start `npm run dev:api` in one terminal and `npm run preview` in another. A deployed app should host the API behind the same origin, set `NODE_ENV=production` for secure session cookies, and use persistent disk storage for SQLite. Set `DATABASE_PATH` to choose the database file location.

## Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Node.js HTTP server and SQLite

## Repository

https://github.com/rumachoudhury/everyday-fashion
