import { t } from './i18n'

/**
 * Maps ISO 3166 country codes to their AddressPerfect RapidAPI host names.
 */
export const COUNTRY_BASE_URLS = {
  AT: 'addressperfect-austrian-streets.p.rapidapi.com',
  BE: 'addressperfect-belgium-streets.p.rapidapi.com',
  CH: 'addressperfect-swiss-streets.p.rapidapi.com',
  CZ: 'addressperfect-czech-streets.p.rapidapi.com',
  DE: 'addressperfect-german-streets.p.rapidapi.com',
  FR: 'addressperfect-france-streets.p.rapidapi.com',
  NL: 'addressperfect-dutch-streets.p.rapidapi.com',
  SK: 'addressperfect-slovak-streets.p.rapidapi.com'
}

/**
 * @typedef RequestOptions
 * @property {string?} baseUrl - Send requests to `${baseUrl}/<rapidapi host>/<endpoint>` instead of
 *  RapidAPI directly, e.g. a proxy of your own that adds the key server-side. No
 *  x-rapidapi-host header is sent in this mode, and x-rapidapi-key only when apiKey is set.
 * @property {Function?} fetcher - fetch-compatible function used instead of the global fetch.
 * @property {AbortSignal?} signal - Aborts the request.
 * @property {string?} locale - Language of client-side error messages (default 'en').
 */

/**
 * Error thrown by parseApiResponse. `status` is the HTTP status, `body` the parsed body (or raw
 * text when it is not JSON).
 */
export class AddressPerfectError extends Error {
  constructor(message, status, body) {
    super(message)
    this.name = 'AddressPerfectError'
    this.status = status
    this.body = body
  }
}

const request = (endpoint, apiKey, countryCode, params, options = {}) => {
  const { baseUrl, fetcher, signal } = options
  const host = COUNTRY_BASE_URLS[String(countryCode || '').toUpperCase()]
  if (!host) {
    return Promise.reject(
      new Error(
        t(options.locale, 'errorUnsupportedCountry', { code: countryCode })
      )
    )
  }

  const query = new URLSearchParams()
  Object.entries(params).forEach(([name, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(name, value)
    }
  })

  const base = baseUrl
    ? `${baseUrl.replace(/\/+$/, '')}/${host}`
    : `https://${host}`
  const headers = {}
  if (apiKey) headers['x-rapidapi-key'] = apiKey
  if (!baseUrl) headers['x-rapidapi-host'] = host

  const doFetch = fetcher || fetch
  return doFetch(`${base}/${endpoint}?${query.toString()}`, {
    method: 'GET',
    headers,
    signal
  })
}

/**
 * Extracts a human-readable message from an AddressPerfect / RapidAPI error body:
 * `{detail: "..."}`, `{detail: [{msg}]}` (422), `{code, message, description}` (503) or
 * RapidAPI's own `{message}`. Returns null when nothing usable is found.
 * @param {any} body
 * @returns {string|null}
 */
export const getErrorMessage = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null

  if (typeof body.message === 'string' && body.message) {
    return body.description
      ? `${body.message}: ${body.description}`
      : body.message
  }

  const { detail } = body
  if (typeof detail === 'string' && detail) return detail
  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => (typeof item === 'string' ? item : item && item.msg))
      .filter(Boolean)
    if (messages.length) return messages.join('; ')
  }
  return null
}

const looksLikeErrorBody = (body) =>
  Boolean(
    body &&
      typeof body === 'object' &&
      !Array.isArray(body) &&
      (body.detail !== undefined ||
        (body.message !== undefined && body.Street === undefined))
  )

/**
 * Reads a fetch Response from any of the api functions. Resolves with the parsed JSON body;
 * rejects with an AddressPerfectError for non-2xx statuses, non-JSON bodies (e.g. a gateway
 * HTML page or a plain-text 429) and error-shaped bodies.
 * @param {Response} response
 * @param {{locale?: string}?} options - locale for client-side fallback messages
 * @returns {Promise<any>}
 */
export const parseApiResponse = async (response, options = {}) => {
  const { locale } = options || {}
  let text = ''
  try {
    text = await response.text()
  } catch (e) {
    text = ''
  }

  let body = null
  let isJson = false
  if (text) {
    try {
      body = JSON.parse(text)
      isJson = true
    } catch (e) {
      body = text
    }
  }

  const { status } = response
  if (!response.ok || looksLikeErrorBody(body)) {
    let message = getErrorMessage(body)
    if (!message && !isJson && text && text.length <= 200 && !/</.test(text)) {
      message = text.trim()
    }
    if (!message && status === 429) {
      message = t(locale, 'errorRateLimit')
    }
    if (!message) {
      message = `${t(locale, 'errorRequestFailed', { status })}${
        response.statusText ? ` ${response.statusText}` : ''
      }`
    }
    throw new AddressPerfectError(message, status, body)
  }

  if (!isJson) {
    throw new AddressPerfectError(t(locale, 'errorNonJson'), status, body)
  }
  return body
}

/**
 * Full-text address autocomplete (street, zip code and city tokens).
 * @param {string} apiKey - Your RapidAPI key (may be empty when using a proxy via options)
 * @param {string} countryCode - AT, BE, CH, CZ, DE, FR, NL or SK
 * @param {string} query - Search text, at least 2 characters
 * @param {RequestOptions?} options
 * @returns {Promise<Response>}
 */
export const getAutocomplete = (apiKey, countryCode, query, options) =>
  request('autocomplete', apiKey, countryCode, { query }, options)

/**
 * Zip codes matching a prefix.
 * @param {string} apiKey
 * @param {string} countryCode
 * @param {string} zip - Zip code prefix (at least 2 characters without city)
 * @param {string?} city - City name prefix
 * @param {RequestOptions?} options
 * @returns {Promise<Response>}
 */
export const getZipList = (apiKey, countryCode, zip, city, options) =>
  request('getziplist', apiKey, countryCode, { zip, city }, options)

/**
 * City names matching a prefix.
 * @param {string} apiKey
 * @param {string} countryCode
 * @param {string} city - City name prefix (at least 2 characters without zip)
 * @param {string?} zip - Zip code prefix
 * @param {RequestOptions?} options
 * @returns {Promise<Response>}
 */
export const getCityList = (apiKey, countryCode, city, zip, options) =>
  request('getcitylist', apiKey, countryCode, { city, zip }, options)

/**
 * Street names matching a prefix.
 * @param {string} apiKey
 * @param {string} countryCode
 * @param {string} street - Street prefix (at least 2 characters; 4 without zip and city)
 * @param {string?} zip - Exact zip code
 * @param {string?} city - Exact city name
 * @param {RequestOptions?} options
 * @returns {Promise<Response>}
 */
export const getStreetList = (
  apiKey,
  countryCode,
  street,
  zip,
  city,
  options
) =>
  request('getstreetlist', apiKey, countryCode, { street, zip, city }, options)

/**
 * Validates and corrects a full address.
 * @param {string} apiKey
 * @param {string} countryCode
 * @param {{street?: string, hnr?: string, zip?: string, city?: string}} address
 * @param {RequestOptions?} options
 * @returns {Promise<Response>}
 */
export const validateAddress = (
  apiKey,
  countryCode,
  { street, hnr, zip, city } = {},
  options
) =>
  request(
    'validateaddress',
    apiKey,
    countryCode,
    { street, hnr, zip, city },
    options
  )
