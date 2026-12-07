// Internal Dependencies
import { parseApiResponse, validateAddress } from './api'
import { t } from './i18n'

/**
 * An address object accepted by the verify function.
 * @typedef AddressInput
 * @param {string?} street - Street name
 * @param {string?} hnr - House number
 * @param {string?} zip - ZIP / postal code
 * @param {string?} city - City name
 */

const validateArguments = (apiKey, countryCode, address, options) => {
  const { locale } = options
  if (!Object.keys(address || {}).length) {
    return new Error(t(locale, 'errorEmptyAddress'))
  }

  if (!apiKey && !options.baseUrl && !options.fetcher) {
    return new Error(t(locale, 'errorMissingApiKey'))
  }

  if (!countryCode || typeof countryCode !== 'string') {
    return new Error(t(locale, 'errorInvalidCountryCode'))
  }

  return null
}

/**
 * Validates and corrects an address with /validateaddress.
 *
 * Resolves with an AddressResponse: Street, Street_Long, Hnr, Zipcode, City, Country, HnrValid,
 * Flag (0 not found, 1 identical, 2 corrected, 3 street not found but zip + city ok), FlagText,
 * RatingOverall, RatingStr, RatingZIP, RatingCity. Flag 0 is a normal result, not a rejection.
 * Rejects with an Error (AddressPerfectError for API errors) whose message is readable.
 *
 * @param {string} apiKey - Your RapidAPI key (may be empty when options.baseUrl/fetcher is set)
 * @param {string} countryCode - AT, BE, CH, CZ, DE, FR, NL or SK
 * @param {string | AddressInput} address - The address; a string is sent as the street
 * @param {import('./api').RequestOptions?} options - baseUrl / fetcher / signal / locale
 * @returns {Promise<Object>}
 */
export const verify = (apiKey, countryCode, address, options = {}) => {
  const { locale } = options
  const normalizedAddress =
    typeof address === 'string' ? { street: address } : address || {}

  const error = validateArguments(
    apiKey,
    countryCode,
    normalizedAddress,
    options
  )
  if (error) return Promise.reject(error)

  return validateAddress(apiKey, countryCode, normalizedAddress, options)
    .then((response) => parseApiResponse(response, options))
    .then((data) => {
      if (Array.isArray(data)) {
        if (!data.length) throw new Error(t(locale, 'errorNoAddressFound'))
        return data[0]
      }
      return data
    })
}
