// Internal Dependencies
import { validateAddress } from './api'

// Helper function to convert any API error into a JS Error object.
const processApiResponse = (apiResponse) =>
  apiResponse.json().then((data) => {
    if (Array.isArray(data)) {
      if (data.length === 0)
        return Promise.reject(new Error('No address found'))
      return data[0]
    }
    if (data.detail) {
      const msg = Array.isArray(data.detail)
        ? data.detail[0]?.msg || 'API error'
        : String(data.detail)
      return Promise.reject(new Error(msg))
    }
    return data
  })

/**
 * An address object accepted by the verify function.
 * @typedef AddressObject
 * @param {string?} street - Street name
 * @param {string?} hnr - House number
 * @param {string?} zip - ZIP / postal code
 * @param {string?} city - City name
 */

const validateArguments = (apiKey, countryCode, address) => {
  if (!Object.keys(address || {}).length) {
    return new Error('Empty address was passed to verify function')
  }

  if (!apiKey || !apiKey.length) {
    return new Error('Missing API key')
  }

  if (!countryCode || typeof countryCode !== 'string') {
    return new Error('Missing or invalid country code')
  }

  return null
}

/**
 * Validates and corrects an address using the AddressPerfect API.
 *
 * The response includes:
 * - Street, Street_Long, Hnr, Zipcode, City, Country
 * - Flag (0=invalid, 1=found no correction, 2=found with correction, 3=zip+city valid)
 * - FlagText, HnrValid, RatingOverall, RatingStr, RatingZIP, RatingCity
 *
 * @param {string} apiKey - Your RapidAPI key
 * @param {string} countryCode - Supported country code (AT, BE, CH, CZ, DE, FR, NL, SK)
 * @param {string | AddressObject} address - The address to verify
 * @returns {Promise<Object>} - The validation result from AddressPerfect
 */
export const verify = (apiKey, countryCode, address) => {
  const normalizedAddress =
    typeof address === 'string' ? { street: address } : address || {}

  const error = validateArguments(apiKey, countryCode, normalizedAddress)
  if (error) return Promise.reject(error)

  return validateAddress(apiKey, countryCode, normalizedAddress).then(
    processApiResponse
  )
}
