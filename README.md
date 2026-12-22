# CommerceOS storefront

CommerceOS is a portfolio commerce demo with a responsive storefront, live product catalogue, customer checkout simulator, and a separate studio dashboard preview. It sells fictional electronics and everyday accessories. No real payment data is collected.

## Features

- Responsive storefront with product search, category filtering, sorting, wishlist toggles, product detail dialogs, and a client-side shopping bag.
- Product listing backed by the CommerceOS API, with explicit loading, error, and retry states if the API is unavailable.
- Checkout supports success, failure, and cancellation simulations. Successful checkouts use the API, database prices, and transaction-backed inventory handling after customer demo sign-in.
- `/admin` opens an illustrative dashboard preview. Its figures are explicitly labeled as demo data.
- Netlify SPA routing configuration and a GitHub Actions production build check.

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

The app requests `/api` in every environment. Vite proxies that path to `http://localhost:4100` in development. Netlify proxies it to the deployed Render service in production, keeping authentication cookies same-origin.

Build with `npm run build`; serve the result locally with `npm run preview`.

## Environment

| Variable | Purpose | Local default |
| --- | --- | --- |
| `VITE_API_URL` | CommerceOS API base URL | `/api` |

The API uses an HttpOnly cookie for its short-lived access token. The frontend does not store long-lived credentials in local storage.

## Hosting

Deploy the `MyPath-web` directory to Netlify as the base directory. `netlify.toml` sets the build command, `dist` publish directory, API proxy, and SPA fallback. Set the Netlify build environment variable `VITE_API_URL=/api`. The proxy forwards `/api/*` to Render while the browser stays on the Netlify origin. In Render, set `CORS_ORIGINS` to exact allowed origins; include `https://commerceos-vikram.netlify.app` and `http://localhost:5173` separated by a comma.

## Current scope

The Studio dashboard is a visual portfolio preview and its figures are illustrative. Product inventory and checkout are API-backed; the broader requested modules (coupons, returns, reviews, reporting, and complete admin CRUD) are not implemented yet.
