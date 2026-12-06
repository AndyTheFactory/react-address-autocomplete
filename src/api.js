/**
 * Maps ISO 3166 country codes to their corresponding AddressPerfect RapidAPI host names.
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

const getApiConfig = (countryCode) => {
  const host = COUNTRY_BASE_URLS[countryCode]
  if (!host) throw new Error(`Unsupported country code: ${countryCode}`)
  return { host, baseUrl: `https://${host}` }
}

const getRapidApiHeaders = (apiKey, host) => ({
  'x-rapidapi-key': apiKey,
  'x-rapidapi-host': host,
  'Content-Type': 'application/json'
})

/**
 * Full-text address autocomplete search.
 * @param {string} apiKey - Your RapidAPI key
 * @param {string} countryCode - Supported country code (AT, BE, CH, CZ, DE, FR, NL, SK)
 * @param {string} query - Address search query (min 4 characters)
 * @returns {Promise<Response>}
 */
export const getAutocomplete = (apiKey, countryCode, query) => {
  const { host, baseUrl } = getApiConfig(countryCode)
  const url = new URL(`${baseUrl}/autocomplete`)
  url.searchParams.append('query', query)
  return fetch(url.toString(), {
    method: 'GET',
    headers: getRapidApiHeaders(apiKey, host)
  })
}

/**
 * Get a list of ZIP codes matching the given prefix.
 * @param {string} apiKey - Your RapidAPI key
 * @param {string} countryCode - Supported country code
 * @param {string} zip - ZIP code prefix (min 2 chars without city, full code with city)
 * @param {string?} city - Optional full city name to restrict results
 * @returns {Promise<Response>}
 */
export const getZipList = (apiKey, countryCode, zip, city) => {
  const { host, baseUrl } = getApiConfig(countryCode)
  const url = new URL(`${baseUrl}/getziplist`)
  url.searchParams.append('zip', zip)
  if (city) url.searchParams.append('city', city)
  return fetch(url.toString(), {
    method: 'GET',
    headers: getRapidApiHeaders(apiKey, host)
  })
}

/**
 * Get a list of cities matching the given prefix.
 * @param {string} apiKey - Your RapidAPI key
 * @param {string} countryCode - Supported country code
 * @param {string} city - City name prefix (min 2 chars without zip)
 * @param {string?} zip - Optional full ZIP code to restrict results
 * @returns {Promise<Response>}
 */
export const getCityList = (apiKey, countryCode, city, zip) => {
  const { host, baseUrl } = getApiConfig(countryCode)
  const url = new URL(`${baseUrl}/getcitylist`)
  url.searchParams.append('city', city)
  if (zip) url.searchParams.append('zip', zip)
  return fetch(url.toString(), {
    method: 'GET',
    headers: getRapidApiHeaders(apiKey, host)
  })
}

/**
 * Get a list of street names matching the given prefix.
 * @param {string} apiKey - Your RapidAPI key
 * @param {string} countryCode - Supported country code
 * @param {string} street - Street name prefix (min 2 chars)
 * @param {string?} zip - Optional ZIP code to restrict results
 * @param {string?} city - Optional city name to restrict results
 * @returns {Promise<Response>}
 */
export const getStreetList = (apiKey, countryCode, street, zip, city) => {
  const { host, baseUrl } = getApiConfig(countryCode)
  const url = new URL(`${baseUrl}/getstreetlist`)
  url.searchParams.append('street', street)
  if (zip) url.searchParams.append('zip', zip)
  if (city) url.searchParams.append('city', city)
  return fetch(url.toString(), {
    method: 'GET',
    headers: getRapidApiHeaders(apiKey, host)
  })
}

/**
 * Validate and correct a full address.
 * @param {string} apiKey - Your RapidAPI key
 * @param {string} countryCode - Supported country code
 * @param {Object} address - Address components to validate
 * @param {string?} address.street - Street name
 * @param {string?} address.hnr - House number
 * @param {string?} address.zip - ZIP/postal code
 * @param {string?} address.city - City name
 * @returns {Promise<Response>}
 */
export const validateAddress = (
  apiKey,
  countryCode,
  { street, hnr, zip, city } = {}
) => {
  const { host, baseUrl } = getApiConfig(countryCode)
  const url = new URL(`${baseUrl}/validateaddress`)
  if (street) url.searchParams.append('street', street)
  if (hnr) url.searchParams.append('hnr', hnr)
  if (zip) url.searchParams.append('zip', zip)
  if (city) url.searchParams.append('city', city)
  return fetch(url.toString(), {
    method: 'GET',
    headers: getRapidApiHeaders(apiKey, host)
  })
}
