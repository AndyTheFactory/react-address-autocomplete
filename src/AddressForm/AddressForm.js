/* eslint-disable camelcase */

// External Dependencies
import React, { useState } from 'react'

// Internal Dependencies
import Autocomplete from '../Autocomplete'
import { verify } from '../verify'
import { t } from '../i18n'
import useMergedStyles from './useMergedStyles'

const defaultForm = {
  street: '',
  hnr: '',
  zip: '',
  city: ''
}

const customStyles = {
  container: (provided) => ({ ...provided, width: '100%' })
}

/**
 * Address form with autocomplete for European addresses, powered by AddressPerfect.
 *
 * @param {string} apiKey - Your RapidAPI key (optional with baseUrl/fetcher).
 * @param {string} countryCode - Supported country code (AT, BE, CH, CZ, DE, FR, NL, SK).
 * @param {string?} baseUrl - Route requests through your own proxy (see README).
 * @param {Function?} fetcher - fetch-compatible function used instead of fetch.
 * @param {Array?} children - Elements rendered between the form inputs and submit button.
 * @param {boolean} hideSubmitButton - Hides the submit button.
 * @param {Function} onError - Callback with an error message (autocomplete or validation).
 * @param {Function} onFieldChange - Callback when any input changes. Receives { address, event }.
 * @param {Function} onSelection - Callback when an autocomplete suggestion is selected.
 * @param {Function} onSubmit - Callback after submit, receives the validation result from AddressPerfect.
 * @param {Object} styles - Style overrides using the same pattern as react-select styles.
 *  Keys: addressperfect_container, addressperfect_input, addressperfect_label,
 *        addressperfect_row, addressperfect_submit
 * @param {string?} locale - UI language: en (default), de, fr, it, nl, cs or sk. Falls back to en.
 * @param {string} submitButtonLabel - Label for the submit button (overrides the translation).
 * Other props are passed to the street Autocomplete.
 */
const AddressForm = ({
  apiKey,
  countryCode,
  baseUrl,
  fetcher,
  children,
  hideSubmitButton = false,
  onError = () => {},
  onFieldChange = () => {},
  onSelection = () => {},
  onSubmit = () => {},
  locale,
  styles = {},
  submitButtonLabel,
  ...additionalProps
}) => {
  const [form, setForm] = useState(defaultForm)
  const { street, hnr, zip, city } = form

  const handleChange = (e) => {
    const newForm = { ...form, [e.target.id]: e.target.value }
    setForm(newForm)
    onFieldChange({
      address: newForm,
      event: e
    })
  }

  const handleChangeStreet = (newInputValue, { action }) => {
    if (action === 'input-change') {
      const newForm = { ...form, street: newInputValue }
      setForm(newForm)
      onFieldChange({
        address: newForm,
        event: {
          target: {
            id: 'street',
            value: newInputValue
          }
        }
      })
    }
  }

  const handleSelect = (option) => {
    if (!option) return
    const { Street, Hnr, Zipcode, City } = option.value
    const newForm = {
      street: Street || '',
      hnr: Hnr || '',
      zip: Zipcode || '',
      city: City || ''
    }
    setForm(newForm)
    onSelection(option)
  }

  const handleSubmit = () =>
    verify(apiKey, countryCode, form, { baseUrl, fetcher, locale })
      .then((verificationResult) => {
        const { Street, Hnr, Zipcode, City } = verificationResult
        // Flag 0 (not found) returns empty fields: keep what the user typed.
        if (verificationResult.Flag !== 0) {
          setForm({
            street: Street || form.street,
            hnr: Hnr || form.hnr,
            zip: Zipcode || form.zip,
            city: City || form.city
          })
        }
        onSubmit(verificationResult)
      })
      .catch((err) => onError(err.message))

  const mergedStyles = useMergedStyles(styles, false /* isInternational */)

  return (
    <div style={mergedStyles.addressperfect_container}>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='street'>
          {t(locale, 'streetLabel')}
        </label>
        <Autocomplete
          apiKey={apiKey}
          baseUrl={baseUrl}
          countryCode={countryCode}
          fetcher={fetcher}
          inputId='street'
          locale={locale}
          inputValue={street}
          onError={onError}
          {...additionalProps}
          onInputChange={handleChangeStreet}
          onSelection={handleSelect}
          streetOnly
          styles={customStyles}
        />
      </div>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='hnr'>
          {t(locale, 'hnrLabel')}
        </label>
        <input
          style={mergedStyles.addressperfect_input}
          id='hnr'
          onChange={handleChange}
          value={hnr}
        />
      </div>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='zip'>
          {t(locale, 'zipLabel')}
        </label>
        <input
          style={mergedStyles.addressperfect_input}
          id='zip'
          onChange={handleChange}
          value={zip}
        />
      </div>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='city'>
          {t(locale, 'cityLabel')}
        </label>
        <input
          style={{ ...mergedStyles.addressperfect_input, marginBottom: 'auto' }}
          id='city'
          onChange={handleChange}
          value={city}
        />
      </div>
      {children}
      {!hideSubmitButton && (
        <button
          onClick={handleSubmit}
          style={mergedStyles.addressperfect_submit}
        >
          {submitButtonLabel !== undefined
            ? submitButtonLabel
            : t(locale, 'submitButton')}
        </button>
      )}
    </div>
  )
}

export default AddressForm
