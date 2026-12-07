# AddressPerfect React Address Autocomplete

[![npm](https://img.shields.io/npm/v/@addressperfect/react-address-autocomplete.svg)](https://www.npmjs.com/package/@addressperfect/react-address-autocomplete)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

React components and helpers for autocompleting and validating European addresses with the
AddressPerfect APIs on RapidAPI. Supported countries: Austria (`AT`), Belgium (`BE`), Switzerland
(`CH`), Czech Republic (`CZ`), Germany (`DE`), France (`FR`), Netherlands (`NL`) and Slovakia (`SK`).

Each country is a separate RapidAPI API (for example `addressperfect-german-streets.p.rapidapi.com`);
the `countryCode` you pass selects the host. Your RapidAPI key needs a subscription to every
country API you use.

Requires React 18 or 19.

## Before you start: subscribe for free to an AddressPerfect API

To use this library you need a subscription to at least one of the
[AddressPerfect APIs on RapidAPI](https://rapidapi.com/search/Commerce?term=addressperfect&sortBy=ByRelevance).
Subscribe to every country you want to support; one RapidAPI key works for all of your subscriptions.

| Country | `countryCode` | RapidAPI API | Host |
|---|---|---|---|
| Austria | `AT` | [AddressPerfect Austrian Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-austrian-streets) | `addressperfect-austrian-streets.p.rapidapi.com` |
| Belgium | `BE` | [AddressPerfect Belgium Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-belgium-streets) | `addressperfect-belgium-streets.p.rapidapi.com` |
| Switzerland | `CH` | [AddressPerfect Swiss Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-swiss-streets) | `addressperfect-swiss-streets.p.rapidapi.com` |
| Czech Republic | `CZ` | [AddressPerfect Czech Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-czech-streets) | `addressperfect-czech-streets.p.rapidapi.com` |
| Germany | `DE` | [AddressPerfect German Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-german-streets) | `addressperfect-german-streets.p.rapidapi.com` |
| France | `FR` | [AddressPerfect France Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-france-streets) | `addressperfect-france-streets.p.rapidapi.com` |
| Netherlands | `NL` | [AddressPerfect Dutch Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-dutch-streets) | `addressperfect-dutch-streets.p.rapidapi.com` |
| Slovakia | `SK` | [AddressPerfect Slovak Streets](https://rapidapi.com/AndyTheFactory/api/addressperfect-slovak-streets) | `addressperfect-slovak-streets.p.rapidapi.com` |

Each of them offers city, zip code and street autocomplete and the validation and correction of existing addresses.
A ninth listing, [AddressPerfect International Zipcodes](https://rapidapi.com/AndyTheFactory/api/addressperfect-international-zipcodes),
covers postal codes and cities (no streets) for all countries; it has different endpoints and is not used by this
library.

### How to subscribe

1. Create a free account, or log in, at [rapidapi.com](https://rapidapi.com).
2. Open the API of your country (links above) and go to its **Pricing** tab.
3. Pick a plan (there is a free one) and click **Subscribe**. Every AddressPerfect API has a free plan, enough for testing and development;
   you can upgrade later.
4. Copy your key: it is the `X-RapidAPI-Key` value in the code snippets on the API's **Playground** page (also under
   **Apps → your app → Authorization** in the RapidAPI dashboard).
5. Repeat steps 2–3 for any other country you need; the key stays the same.

## Try it

The fastest way to see the components working is the [Docker quickstart](./quickstart/README.md): it runs the
Next.js example, with the key kept on the server, after you put your key in `quickstart/.env`.

The examples (`example/`, `example-nextjs/`) are meant as a starting point: you can use them directly as they are,
or copy the parts you need into your app and change them.

## Install

```bash
npm install @addressperfect/react-address-autocomplete
```

## Security: do not ship your key to the browser

RapidAPI authenticates with the `x-rapidapi-key` header. Any key you pass as `apiKey` in client-side
code ends up in the JavaScript bundle and in every request, where anyone can read it and spend your
quota. Use `apiKey` only for local experiments.

For production, run a small proxy on your server that adds the key, and give the components a
`baseUrl` (or a custom `fetcher`) instead of `apiKey`. With `baseUrl` the library requests

```
GET {baseUrl}/{rapidapi host}/{endpoint}?{params}
```

for example `/api/addressperfect/addressperfect-swiss-streets.p.rapidapi.com/autocomplete?query=Bahnhofstr`,
without any RapidAPI headers. The proxy should forward only the AddressPerfect hosts and the endpoints
`autocomplete`, `validateaddress`, `getcitylist`, `getziplist` and `getstreetlist`, add
`x-rapidapi-key` and `x-rapidapi-host`, and be protected like any other endpoint of yours.
[`example-nextjs/app/api/addressperfect/[...path]/route.js`](./example-nextjs/app/api/addressperfect/%5B...path%5D/route.js)
is a complete Next.js route handler that does this with the key from the server-only `RAPIDAPI_KEY`
environment variable.

## Usage

### Autocomplete

```jsx
import { Autocomplete } from '@addressperfect/react-address-autocomplete'

const StreetSearch = () => (
  <Autocomplete
    baseUrl='/api/addressperfect'
    countryCode='DE'
    aria-label='Address'
    delaySearch
    onSelection={(option) => console.log(option.value)}
    onError={(message) => console.error(message)}
  />
)
```

`onSelection` receives `{ label, value }`: `label` is the one-line address
(`"Elisabethstr., 80797 München"`), `value` the suggestion (an `AddressResponse`, see below; autocomplete
suggestions have no house number).

| Prop | Default | Description |
|---|---|---|
| `countryCode` | required | `AT`, `BE`, `CH`, `CZ`, `DE`, `FR`, `NL` or `SK`. Changing it clears the suggestions. |
| `apiKey` | | RapidAPI key, sent from the browser (see Security). Not needed with `baseUrl`/`fetcher`. |
| `baseUrl` | | Proxy base URL (see Security). |
| `fetcher` | `fetch` | `fetch`-compatible function, e.g. to add your own auth header. |
| `minChars` | `2` | Minimum trimmed input length before searching. Shorter input clears the suggestions. |
| `delaySearch` | `false` | Debounce requests while the user types. |
| `delayValue` | `300` | Debounce delay in milliseconds. |
| `streetOnly` | `false` | On selection put only the street name into the input (used by the forms). |
| `inputValue` | | Sets the input text from the parent (e.g. after validation); does not trigger a search. |
| `onSelection` | | `(option) => void`, called with `{ label, value }`, or `null` when cleared. |
| `onInputChange` | | `(text, actionMeta) => void`, called when the user types. |
| `onError` | | `(message) => void` with a readable error message. |
| `inputId` | | `id` of the input, for `<label htmlFor>`. |
| `locale` | `'en'` | UI language: `en`, `de`, `fr`, `it`, `nl`, `cs` or `sk` (see [Languages](#languages)). |
| `aria-label` | | Accessible name when there is no visible label. |

Any other prop is passed to [react-select](https://react-select.com/props) (`styles`, `placeholder`,
`className`, `noOptionsMessage`, ...). Out-of-order responses are discarded and superseded requests
aborted, so only the results for the latest input are shown.

### AddressForm

A street autocomplete plus house number, ZIP code and city inputs and a submit button that validates
the address with `/validateaddress` and fills in the corrected values.

```jsx
import { AddressForm } from '@addressperfect/react-address-autocomplete'

const Checkout = () => (
  <AddressForm
    baseUrl='/api/addressperfect'
    countryCode='DE'
    onSubmit={(result) => console.log(result.Flag, result)}
    onError={(message) => console.error(message)}
    submitButtonLabel='Validate'
  />
)
```

| Prop | Default | Description |
|---|---|---|
| `countryCode` | required | Country of the address. |
| `apiKey`, `baseUrl`, `fetcher` | | As for `Autocomplete`. |
| `onSubmit` | | `(result) => void` with the `AddressResponse` of `/validateaddress`. |
| `onSelection` | | `(option) => void` when a suggestion is selected. |
| `onFieldChange` | | `({ address, event }) => void` on every field change; `address` is `{ street, hnr, zip, city }`. |
| `onError` | | `(message) => void` for autocomplete and validation errors. |
| `hideSubmitButton` | `false` | Hide the submit button. |
| `submitButtonLabel` | translated `'Submit'` | Label of the submit button; wins over the translation. |
| `locale` | `'en'` | UI language: `en`, `de`, `fr`, `it`, `nl`, `cs` or `sk` (see [Languages](#languages)). |
| `styles` | `{}` | Style overrides for the keys `addressperfect_container`, `addressperfect_row`, `addressperfect_label`, `addressperfect_input`, `addressperfect_submit`: a style object merged over the default, or a function `(defaultStyle) => style`. |
| `children` | | Rendered between the inputs and the submit button. |

Other props are passed to the street `Autocomplete`.

### AddressFormInternational

Same as `AddressForm` with a country `<select>` (default `DE`) instead of the `countryCode` prop.
Accepts the same props except `countryCode` (including `locale`; country names are translated).

### CountrySelect

A plain `<select>` of the supported countries; all props except `locale` go to the `<select>`. Without `locale` the options show the ISO codes; with a `locale` they show the translated country names (the option values stay the ISO codes). The list is also
exported as `validAddressPerfectCountryCodes`.

```jsx
<CountrySelect value={country} onChange={(e) => setCountry(e.target.value)} />
```

### verify

```js
import { verify } from '@addressperfect/react-address-autocomplete'

const result = await verify('', 'CH', { street: 'Bahnhofstr', hnr: '1', zip: '8001', city: 'Zurich' }, {
  baseUrl: '/api/addressperfect'
})
// result.Street === 'Bahnhofstrasse', result.Flag === 2
```

`verify(apiKey, countryCode, address, options?)` calls `/validateaddress`. `address` is
`{ street, hnr, zip, city }` (all optional, at least one field) or a string sent as `street`.
`options` is `{ baseUrl, fetcher, signal, locale }` (`locale` translates the client-side error messages); `apiKey` may be empty when `baseUrl` or `fetcher` is set.
It resolves with an `AddressResponse` and rejects with an `Error` whose `message` is readable.
`Flag: 0` (not found) resolves normally: check `Flag`.

### API functions

Thin wrappers that return the `fetch` `Response`; pass it to `parseApiResponse` to get the JSON body or a
readable error.

| Function | Endpoint |
|---|---|
| `getAutocomplete(apiKey, countryCode, query, options?)` | `/autocomplete?query` (at least 2 characters) |
| `validateAddress(apiKey, countryCode, { street, hnr, zip, city }, options?)` | `/validateaddress` |
| `getCityList(apiKey, countryCode, city, zip?, options?)` | `/getcitylist` |
| `getZipList(apiKey, countryCode, zip, city?, options?)` | `/getziplist` |
| `getStreetList(apiKey, countryCode, street, zip?, city?, options?)` | `/getstreetlist` |

Also exported:

- `parseApiResponse(response)`: resolves with the parsed JSON; rejects with an `AddressPerfectError`
  (`message`, `status`, `body`) for non-2xx responses, error bodies and non-JSON responses (RapidAPI
  gateway pages, plain-text `429 Too Many Requests`).
- `getErrorMessage(body)`: the message of an error body: `{"detail": "..."}`, `{"detail": [{"msg": ...}]}`
  (422 validation), `{"code", "message", "description"}` (503) or RapidAPI's `{"message"}`.
- `AddressPerfectError`, `COUNTRY_BASE_URLS` (country code to RapidAPI host).

```js
import { getCityList, parseApiResponse } from '@addressperfect/react-address-autocomplete'

const cities = await getCityList('', 'DE', 'Frankf', undefined, { baseUrl: '/api/addressperfect' })
  .then(parseApiResponse)
// ["Frankfurt", "Frankfurt (Oder)", "Frankfurt am Main"]
```

## AddressResponse

Returned by `/validateaddress` and, as a list, by `/autocomplete`.

| Field | Type | Description |
|---|---|---|
| `Street` | string | Street name, short form (`Bahnhofstr.`) |
| `Street_Long` | string | Street name, long form (`Bahnhofstrasse`) |
| `Hnr` | string | House number (empty in autocomplete suggestions) |
| `Zipcode` | string | ZIP / postal code |
| `City` | string | City |
| `Country` | string | ISO country code |
| `HnrValid` | int | House number check: `1` confirmed, `0` not confirmed, `-1` not checked (only DE, CH and SK are checked) |
| `Flag` | int | Validation result, see below |
| `FlagText` | string | Text for `Flag` |
| `RatingOverall` | int | Confidence 0-100 (search score in autocomplete) |
| `RatingStr`, `RatingZIP`, `RatingCity` | int | Per-field ratings 0-100 |

| `Flag` | Meaning |
|---|---|
| `0` | Address not found |
| `1` | Found, identical (no correction) |
| `2` | Found with corrections |
| `3` | Street not found, but ZIP code and city found |

## Languages

All texts rendered by the library (field labels, placeholder, submit button, loading / no-options
messages, screen-reader texts, country names) and its client-side error messages are available in
English (`en`, default), German (`de`), French (`fr`), Italian (`it`), Dutch (`nl`), Czech (`cs`) and
Slovak (`sk`). The UI language follows the user's locale, not the address country:

```jsx
<AddressForm countryCode='CH' locale={navigator.language} />  // 'de-CH' -> German
<AddressFormInternational locale='fr' />
<CountrySelect locale='nl' />
```

- **Fallback:** only the language subtag is used (`de-CH`, `fr_BE` and `IT` work); an unsupported
  locale, or a missing string, falls back to English. Without `locale` everything is English, as before.
- **Overrides:** explicit props always win over translations: `submitButtonLabel`, `placeholder`,
  `noOptionsMessage`, `loadingMessage`, `aria-label`, ... To change a single string for all components,
  edit the exported dictionary, e.g. `messages.de.submitButton = 'Adresse prüfen'`.
- **Helpers:** `supportedLocales`, `resolveLocale(locale)`, `messages`, `translate(locale, key, vars?)`,
  `getCountryName(code, locale)` and `getFlagText(flag, locale)` (translated text for `Flag` 0-3).
- Messages from the AddressPerfect API itself (e.g. `FlagText`, API error bodies) are not translated.
- `verify(..., { locale })` and `parseApiResponse(response, { locale })` translate their own fallback
  error messages.

The examples have a language selector that defaults to the browser language.

## Running the examples

**Quickest:** run the Next.js example in Docker with one command, see
[`quickstart/README.md`](./quickstart/README.md).

Both examples use the library from the repository root (`file:..`), so build it first:

```bash
npm install
npm run build
```

**Create React App demo** (`example/`): the key is read from `REACT_APP_RAPIDAPI_KEY` and is visible
in the page, so use it only locally.

```bash
cd example
npm install
echo "REACT_APP_RAPIDAPI_KEY=your_rapidapi_key" > .env.local
npm start
```

**Next.js example with a server-side proxy** (`example-nextjs/`), the recommended setup:

```bash
cd example-nextjs
npm install
echo "RAPIDAPI_KEY=your_rapidapi_key" > .env.local
npm run dev
```

See [`example-nextjs/README.md`](./example-nextjs/README.md).

## Development

```bash
npm test        # unit tests, ESLint (incl. Prettier) and the library build
npm run start   # rebuild on change
```

### Releasing

The package is published under the [`addressperfect`](https://www.npmjs.com/org/addressperfect) npm org.

1. Bump `version` in `package.json` (`npm version patch|minor|major` also tags the commit).
2. `npm test` (also builds `dist/`)
3. `npm publish --otp=<6-digit code>`: publishing needs a code from an authenticator app registered
   as a two-factor method on the npm account (a passkey alone is not accepted by the CLI).
4. `git push --follow-tags`

## License

[MIT](./LICENSE). Based on Lob's MIT-licensed `react-address-autocomplete`; see the LICENSE file for both copyright notices.
