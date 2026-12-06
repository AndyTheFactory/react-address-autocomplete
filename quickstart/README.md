# Docker quickstart

Runs the Next.js example (`example-nextjs/`) with the library built from this repository. The
browser calls the server-side proxy route `/api/addressperfect/...`, which adds your RapidAPI key
at runtime. The key is not baked into the image or into the client bundle.

## Run it in 3 steps

1. Get a RapidAPI key and subscribe to the AddressPerfect API for each country you want to use (the
   example page uses Switzerland: *AddressPerfect Swiss Streets*). One key works for all your
   subscriptions.
2. Create the env file and set the key:

   ```bash
   cd quickstart
   cp .env.example .env    # then edit .env: RAPIDAPI_KEY=your_key
   ```

3. Build and start:

   ```bash
   docker compose up -d --build
   ```

Open **http://localhost:3000**. Stop with `docker compose down`.

## What to try

In the page (country fixed to Switzerland), type in the Street field and pick a suggestion, add a
house number, then press **Validate Address**:

- `Bahnhofstrasse Zürich`
- `Marktgasse Bern`

The proxy serves every country the library supports; each country is its own RapidAPI host. Call it
directly (you need a subscription for that country):

```bash
# Germany
curl 'http://localhost:3000/api/addressperfect/addressperfect-german-streets.p.rapidapi.com/autocomplete?query=Unter%20den%20Linden%20Berlin'
# Austria
curl 'http://localhost:3000/api/addressperfect/addressperfect-austrian-streets.p.rapidapi.com/autocomplete?query=Mariahilfer%20Strasse%20Wien'
# Netherlands
curl 'http://localhost:3000/api/addressperfect/addressperfect-dutch-streets.p.rapidapi.com/autocomplete?query=Damrak%20Amsterdam'
# France
curl 'http://localhost:3000/api/addressperfect/addressperfect-france-streets.p.rapidapi.com/autocomplete?query=Rue%20de%20Rivoli%20Paris'
```

To use another country in the page, change `COUNTRY_CODE` in `example-nextjs/app/page.js` (`AT`,
`BE`, `CH`, `CZ`, `DE`, `FR`, `NL`, `SK`) and rebuild.

## Troubleshooting

- `{"detail":"RAPIDAPI_KEY is not configured on the server"}` (500): `.env` is missing or empty.
  Fix it and run `docker compose up -d` again (no rebuild needed).
- `{"detail":"Not found"}` (404): the host or endpoint is not one of the AddressPerfect ones.
- 403 from RapidAPI: your key is not subscribed to that country's API.
