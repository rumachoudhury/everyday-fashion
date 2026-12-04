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

Open `http://localhost:5173` in your browser. The dev command starts both Vite and the API server. Product catalog and reviews are stored in SQLite; reviews persist across restarts.

API routes:

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id/reviews`
- `POST /api/products/:id/reviews`

## Production

```bash
npm run build
npm run dev:api
npm run preview
```

For local production-preview testing, start `npm run dev:api` in one terminal and `npm run preview` in another. A deployed app should host the API behind the same origin and use persistent disk storage for the SQLite database.

## Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Node.js HTTP server and SQLite

## Repository

https://github.com/rumachoudhury/everyday-fashion
