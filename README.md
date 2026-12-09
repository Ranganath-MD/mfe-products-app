# Micro Frontend E-commerce Application

A pnpm monorepo containing a React host application and independently deployable products and cart micro frontends.

## Architecture

| App | Technology | Role |
| --- | --- | --- |
| `apps/host` | React Router, Vite | Host shell, navigation, routing, and remote integration |
| `apps/products` | React, Vite | Products page and add-to-cart events |
| `apps/cart` | React, Vite | Cart page, quantities, totals, and local storage |
| `packages/shared` | TypeScript | Shared API client |

The host loads the products and cart applications at runtime using Module Federation:

- Products remote: `products/App`
- Cart remote: `cart/App`
- Shared dependencies: `react` and `react-dom`

The cart is synchronized through the browser `localStorage` key `mfe-cart-items`. Products dispatch an `add-to-cart` event, and the cart persists the resulting item list.

## Routes

| Route | Micro frontend |
| --- | --- |
| `/` | Host home route |
| `/products` | Products remote |
| `/cart` | Cart remote |

## Local Development

Requirements:

- Node.js 24 or newer
- pnpm 11 or newer

Install dependencies:

```bash
pnpm install
```

Start all applications:

```bash
pnpm dev
```

Local ports:

- Host: `http://localhost:3000`
- Products remote: `http://localhost:3001`
- Cart remote: `http://localhost:3002`

To run an individual app:

```bash
pnpm --filter host dev
pnpm --filter products dev
pnpm --filter cart dev
```

## Production Build

Build the complete workspace:

```bash
pnpm build
```

The host's combined Vercel build also stages both remotes:

```bash
pnpm run vercel:build
```

This creates:

- Products bundle in `apps/products/dist`
- Cart bundle in `apps/cart/dist`
- Host SPA in `apps/host/build/client`
- Remote entries staged under `apps/host/build/client/remotes`

## Vercel Deployment

The repository is configured for a single Vercel project using [vercel.json](./vercel.json).

The host, products, and cart are built together and deployed as one host output:

- Host: `/`
- Products remote: `/remotes/products/remoteEntry.js`
- Cart remote: `/remotes/cart/remoteEntry.js`

Deploy from the repository root:

```bash
vercel deploy --yes --prod
```

The production URLs can be overridden with environment variables:

```bash
VITE_PRODUCTS_REMOTE_URL=/remotes/products/remoteEntry.js
VITE_CART_REMOTE_URL=/remotes/cart/remoteEntry.js
```

Copy `.env.example` for local production-style configuration:

```bash
cp .env.example .env.local
```

## Production URL

https://mfe-ecommerce-app.vercel.app