# Next.js Example: Switzerland Autocomplete Form

A Next.js (App Router) app that uses the local package `@addressperfect/react-address-autocomplete`
through a server-side proxy, so the RapidAPI key never reaches the browser.

- `app/page.js`: Switzerland-only (CH) form with street autocomplete, house number, ZIP and city,
  validated with `verify('', 'CH', form, { baseUrl: '/api/addressperfect' })`.
- `app/api/addressperfect/[...path]/route.js`: route handler that forwards
  `/api/addressperfect/<rapidapi host>/<endpoint>?...` to RapidAPI and adds the key from
  `RAPIDAPI_KEY`. It only forwards the eight AddressPerfect hosts and the endpoints `autocomplete`,
  `validateaddress`, `getcitylist`, `getziplist` and `getstreetlist`.

## Prerequisites

- Node.js 20+
- A RapidAPI key subscribed to the AddressPerfect Swiss Streets API

## 1. Build the library (repository root)

The example depends on `file:..` and imports the built `dist/` files:

```bash
cd ..
npm install
npm run build
```

## 2. Install the example

```bash
cd example-nextjs
npm install
```

## 3. Configure the key (server-side only)

Create `.env.local` in `example-nextjs`:

```bash
RAPIDAPI_KEY=your_rapidapi_key_here
```

Do not use a `NEXT_PUBLIC_` variable: those are inlined into the client bundle.

## 4. Run

```bash
npm run dev
```

Open `http://localhost:3000`. Without `RAPIDAPI_KEY` the proxy answers
`500 {"detail": "RAPIDAPI_KEY is not configured on the server"}` and the page shows that message.

In production, also protect the proxy route (authentication, rate limiting), since anyone who can
reach it spends your RapidAPI quota.
