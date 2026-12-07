// External Dependencies
import React from 'react'

// Internal Dependencies
import { getCountryName } from './i18n'

/**
 * ISO 3166 country codes supported by AddressPerfect.
 * Each code maps to a country-specific RapidAPI endpoint.
 */
export const validAddressPerfectCountryCodes = [
  'AT', // Austria
  'BE', // Belgium
  'CH', // Switzerland
  'CZ', // Czech Republic
  'DE', // Germany
  'FR', // France
  'NL', // Netherlands
  'SK' // Slovakia
]

/**
 * Select component listing all countries supported by AddressPerfect.
 * Without `locale` the options show the ISO codes; with a `locale` (e.g. 'de', 'fr-BE')
 * they show the translated country names. The option values are always the ISO codes.
 *
 * @param {string?} locale - UI language: en, de, fr, it, nl, cs or sk (others fall back to en).
 */
const CountrySelect = ({ locale, ...props }) => (
  <select {...props}>
    {validAddressPerfectCountryCodes.map((code) => (
      <option key={code} value={code}>
        {locale === undefined ? code : getCountryName(code, locale)}
      </option>
    ))}
  </select>
)

export default CountrySelect
