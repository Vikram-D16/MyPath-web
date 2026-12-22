# CommerceOS storefront

CommerceOS is a portfolio commerce demo with a responsive storefront, live product catalogue, customer checkout simulator, and a separate studio dashboard preview. It sells fictional electronics and everyday accessories. No real payment data is collected.

## Features

- Responsive storefront with product search, category filtering, sorting, wishlist toggles, product detail dialogs, and a client-side shopping bag.
- API-backed product listing when the CommerceOS API is available, with a clearly labeled local catalogue fallback.
- Checkout supports success, failure, and cancellation simulations. Successful checkouts use the API, database prices, and transaction-backed inventory handling after customer demo sign-in.
- `/admin` opens an illustrative dashboard preview. Its figures are explicitly labeled as demo data.
- Netlify SPA routing configuration and a GitHub Actions production build check.

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

The API defaults to `http://localhost:4100/api`. Start the backend and seed its database to use the live catalogue and checkout. If the API is unavailable, the storefront still runs with its local demo data.

Build with `npm run build`; serve the result locally with `npm run preview`.

## Environment

| Variable | Purpose | Local default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | CommerceOS API base URL | `http://localhost:4100/api` |

The API uses an HttpOnly cookie for its short-lived access token. The frontend does not store long-lived credentials in local storage.

## Hosting

Deploy this repository to Netlify with its repository root as the base directory. `netlify.toml` sets the build and SPA fallback. Set `VITE_API_BASE_URL` to the deployed API URL with `/api` appended. Configure the backend `FRONTEND_ORIGIN` to the exact deployed site origin.

## Current scope

The Studio dashboard is a visual portfolio preview and its figures are illustrative. Product inventory and checkout are API-backed; the broader requested modules (coupons, returns, reviews, reporting, and complete admin CRUD) are not implemented yet.
