# Hasan Sabah

Next.js storefront for Hasan Sabah. Application source is split between `app/`
for Next.js routes and layouts and `modules/` for feature code:

- `modules/site/`: public pages and site navigation
- `modules/shop/` and `modules/cart/`: catalog and browser cart
- `modules/account/`: authentication, session state, and account UI
- `modules/dashboard/`: orders, profile, and checkout preferences
- `modules/shared/`: shared UI, API configuration, and query infrastructure

Static images, fonts, and other public assets live in `public/`.

## Docker deployment

Build from the repository root with the backend URL reachable by the browser.
The build needs access to the package registry and Google Fonts.

```bash
docker build --build-arg NEXT_PUBLIC_BACKEND_URL=https://api.example.com -t hasansabah-next .
docker run -d --name hasansabah-next --restart unless-stopped -p 3000:3000 hasansabah-next
```

In Coolify, select Dockerfile, set the container port to `3000`, and set
`NEXT_PUBLIC_BACKEND_URL` as a build-time variable. Next.js embeds the value
in the browser bundle, so rebuild the image when the backend URL changes.

## Development

Run `bun install`, then `bun run dev`. The app is available at
[localhost:3000](http://localhost:3000).

For account and dashboard features, set `NEXT_PUBLIC_BACKEND_URL` in
`.env.local` to the base URL of the external backend. The storefront and cart
are available to guests without backend configuration. The cart uses
`localStorage`.

The browser sends requests directly to the configured backend in development
and production. With `NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8080`,
registration posts to `http://127.0.0.1:8080/auth/register`.

Backend routes:

| Method | Path |
| --- | --- |
| GET | `/auth/info` validates the session cookie and returns `{ uuid }` for a valid session |
| POST | `/auth/login` with `{ email, password }` |
| POST | `/api/auth/logout` |
| POST | `/auth/register` with `{ email, username, password }` |
| GET | `/api/dashboard` |
| PATCH | `/api/dashboard/profile`, `/api/dashboard/preferences` |

The frontend checks `/auth/info` when the app opens and after successful login.
The browser sends the session cookie with the request. The session UUID becomes
available through `useUser().uuid` after the backend validates the cookie.
For local development with a `SameSite=Lax` cookie and a backend at
`http://127.0.0.1:8080`, open the frontend at
[127.0.0.1:3000](http://127.0.0.1:3000) as well.
Registration can
return a successful 2xx response without a session. If it returns
`{ authenticated: true, user? }`, the frontend checks `/auth/info` before updating
the session cache.
Saving shipping and payment preferences does not place an order.
