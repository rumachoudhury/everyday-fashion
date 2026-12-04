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

Open `http://localhost:5173` in the browser. The dev command starts both Vite and the API server. Products, reviews, account credentials, sessions, cart, wishlist, orders, newsletter subscriptions, and contact messages are stored in SQLite. Cart and wishlist data is associated with the browser session, while signed-in order history is associated with the account.

Accounts use email and password; passwords are stored as salted scrypt hashes. Checkout creates a demo order record only. It does not collect card details or process payment.

## What SQLite Means Here

I use SQLite as the database for this project. SQLite is a relational database that stores data in a file, so I do not need to run a separate database server. My database file is `everyday-fashion.sqlite`, where I store products, reviews, accounts, carts, and orders in related tables. The Node.js API reads and writes this data, and it remains available after the app restarts as long as I keep the database file.

I chose SQLite because it is simple to run during development and works well for this project. When I deploy the app, I need to keep the database file on persistent storage so it is not deleted when the host restarts or redeploys the app.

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
```

For local production-preview testing, run the API and preview server in separate terminals:

Terminal 1:

```bash
npm run dev:api
```

Terminal 2:

```bash
npm run preview
```

A deployed app should host the API behind the same origin, set `NODE_ENV=production` for secure session cookies, and use persistent disk storage for SQLite. Set `DATABASE_PATH` to choose the database file location.

## Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Node.js HTTP server and SQLite

## Repository

https://github.com/rumachoudhury/everyday-fashion
