// External Dependencies
import React from 'react'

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
 */
const CountrySelect = ({ ...props }) => (
  <select {...props}>
    {validAddressPerfectCountryCodes.map((code) => (
      <option key={code} value={code}>
        {code}
      </option>
    ))}
  </select>
)

export default CountrySelect
