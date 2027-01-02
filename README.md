# Everyday Fashion

A modern, responsive full-stack e-commerce storefront built with React, TypeScript, Vite, Tailwind CSS, a Node.js API, and SQLite.

![Project status](https://img.shields.io/badge/status-active-success)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61DAFB)
![Backend](https://img.shields.io/badge/backend-Node.js-339933)
![Database](https://img.shields.io/badge/database-SQLite-003B57)

## Overview

Everyday Fashion is a fashion storefront for exploring products, filtering the catalog, saving pieces to a wishlist, managing a shopping bag, creating an account, submitting reviews, placing demo orders, joining the newsletter, and sending contact messages.

The frontend and backend run together during development. Vite serves the React application, while a small Node.js API provides persistent data through SQLite.

## Features

### Storefront

- Responsive home page with a seasonal product hero
- Searchable and category-filtered product catalog
- Product detail pages with related products
- Shopping bag with quantity and removal support
- Persistent wishlist
- Account registration and sign-in
- Customer product reviews and star ratings
- Newsletter subscription form
- Contact form
- Demo checkout and order history
- Responsive navigation and polished mobile layouts

### Full-Stack Data

The following data is stored in SQLite:

- Products and product categories
- Product reviews
- Customer accounts
- Browser shopping sessions
- Shopping bag items
- Wishlist items
- Demo orders and order items
- Newsletter subscribers
- Contact messages

Temporary UI state, such as open menus, selected filters, page navigation, and carousel position, remains in React memory.

## Technology Stack

| Layer               | Technology             |
| ------------------- | ---------------------- |
| Frontend            | React 19, TypeScript   |
| Styling             | Tailwind CSS 4         |
| Build tool          | Vite 8                 |
| Backend             | Node.js HTTP server    |
| Database            | SQLite                 |
| SQLite access       | Built-in `node:sqlite` |
| Notifications       | React Hot Toast        |
| Development runtime | Node.js 22.13+         |

## Project Structure

```text
everyday-fashion/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Icon.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductPage.tsx
│   ├── data/
│   │   ├── products.ts
│   │   └── products.json
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── dev.mjs
├── server.mjs
├── vite.config.ts
├── package.json
└── everyday-fashion.sqlite
```

## Getting Started

### Requirements

- Node.js 22.13 or newer
- npm

### Installation

```bash
npm install
```

### Run the Full-Stack App

```bash
npm run dev
```

This starts:

- Vite at `http://localhost:5173`
- The SQLite API at `http://127.0.0.1:3001`

Vite proxies requests beginning with `/api` to the Node.js API server.

## SQLite Database

I use SQLite as the database for this project. SQLite is a relational database that stores data in a file instead of requiring a separate database server.

The database file is:

```text
everyday-fashion.sqlite
```

On first launch, the API creates the database file, initializes the tables, and seeds the product catalog.

### Database Tables

- `products` — catalog information
- `reviews` — submitted product reviews
- `users` — account email and salted password hashes
- `sessions` — browser shopping sessions
- `cart_items` — persistent bag items and quantities
- `wishlist_items` — persistent saved products
- `orders` — demo checkout records
- `order_items` — products and quantities attached to orders
- `newsletter_subscribers` — newsletter email addresses
- `contact_messages` — submitted contact form messages

Passwords are stored using salted scrypt hashes. Plain-text passwords are never written to the database.

Cart and wishlist data is tied to an HTTP session cookie. Signed-in order history is also associated with the account.

Set `DATABASE_PATH` to use a custom SQLite file location:

```bash
DATABASE_PATH=/path/to/storefront.sqlite npm run dev:api
```

For hosted deployments, SQLite requires persistent disk storage. The database file must not be placed on storage that is erased during restarts or redeployments.

##

Choose Connection pooling: ON for DATABASE_URL.

For your two environment variables:

DATABASE_URL → Pooling ON

DATABASE_URL_UNPOOLED → Pooling OFF

##

## API Reference

### General

| Method | Route           | Purpose                             |
| ------ | --------------- | ----------------------------------- |
| `GET`  | `/api/health`   | Confirm the API and database status |
| `GET`  | `/api/products` | Retrieve the product catalog        |

### Reviews

| Method | Route                       | Purpose                        |
| ------ | --------------------------- | ------------------------------ |
| `GET`  | `/api/products/:id/reviews` | Retrieve reviews for a product |
| `POST` | `/api/products/:id/reviews` | Submit a product review        |

### Session and Accounts

| Method | Route                | Purpose                                                   |
| ------ | -------------------- | --------------------------------------------------------- |
| `GET`  | `/api/session`       | Retrieve the current session, account, cart, and wishlist |
| `POST` | `/api/auth/register` | Create an account                                         |
| `POST` | `/api/auth/login`    | Sign in                                                   |
| `POST` | `/api/auth/logout`   | Remove account authentication from the session            |

### Cart and Wishlist

| Method | Route           | Purpose                 |
| ------ | --------------- | ----------------------- |
| `GET`  | `/api/cart`     | Retrieve bag items      |
| `PUT`  | `/api/cart`     | Replace bag items       |
| `GET`  | `/api/wishlist` | Retrieve saved products |
| `PUT`  | `/api/wishlist` | Replace saved products  |

### Orders and Forms

| Method | Route             | Purpose                                   |
| ------ | ----------------- | ----------------------------------------- |
| `GET`  | `/api/orders`     | Retrieve account or session order history |
| `POST` | `/api/orders`     | Create a demo order                       |
| `POST` | `/api/newsletter` | Store a newsletter subscription           |
| `POST` | `/api/contact`    | Store a contact message                   |

## Checkout Behavior

Checkout currently creates a SQLite demo order. The app does not process payments or collect card details.

A completed demo checkout:

1. Stores the shipping details
2. Stores the purchased product snapshots
3. Calculates and stores the order total
4. Clears the shopping bag
5. Displays the order in account order history

Real payment providers and card processing would require a separate provider integration.

## Available Scripts

| Command           | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start Vite and the SQLite API together     |
| `npm run dev:api` | Start only the Node.js API                 |
| `npm run build`   | Type-check and create the production build |
| `npm run lint`    | Run Oxlint                                 |
| `npm run preview` | Preview the production frontend build      |

## Production Build

```bash
npm run build
```

For local production-preview testing, use two terminals.

Terminal 1:

```bash
npm run dev:api
```

Terminal 2:

```bash
npm run preview
```

Before deploying, set `NODE_ENV=production` for secure session cookies and provide persistent storage for the SQLite database.

## Health Check

After starting the app, verify the API at:

```text
http://localhost:5173/api/health
```

A working response is:

```json
{
  "status": "ok",
  "database": "sqlite"
}
```

## Deployment Considerations

- Host the API and frontend under the same origin or configure CORS and API URLs correctly.
- Use persistent storage for `everyday-fashion.sqlite`.
- Set `NODE_ENV=production` for secure cookies.
- Use HTTPS for account sessions and form submissions.
- Replace demo checkout with a real payment provider before accepting payments.
- Keep environment-specific configuration in environment variables.

## Security Notes

- Passwords use salted scrypt hashes.
- API review and account input is validated server-side.
- Session IDs are stored in HttpOnly cookies.
- Checkout is clearly identified as a demo and does not process payment.
- Production authentication should use stronger session secrets, HTTPS, rate limiting, and additional security controls before public deployment.

## Repository

[https://github.com/rumachoudhury/everyday-fashion](https://github.com/rumachoudhury/everyday-fashion)
