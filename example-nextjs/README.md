# Next.js Example: Switzerland Autocomplete Form

This folder contains a Next.js example app that consumes the local package:
`@addressperfect/react-address-autocomplete`.

The page provides a Switzerland-only (CH) data-entry form with:
- Street autocomplete
- House number, ZIP, and city fields
- Address validation via `verify(apiKey, 'CH', form)`

## Prerequisites

- Node.js 20+
- npm 11+
- A RapidAPI key for AddressPerfect endpoints

## 1. Build the local package (parent project)

From the repository root:

```bash
cd ..
npm install
npm run build
```

## 2. Install example dependencies

From this folder (`example-nextjs`):

```bash
npm install
```

## 3. Configure your API key

Create `.env.local` in `example-nextjs`:

```bash
NEXT_PUBLIC_RAPIDAPI_KEY=your_rapidapi_key_here
```

## 4. Run the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Notes

- Country is fixed to Switzerland (`CH`) in the UI.
- If the API key is missing, the page shows a helpful error.
- The package is referenced as a local dependency: `file:..`.
