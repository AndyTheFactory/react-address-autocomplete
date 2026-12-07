/* eslint-disable camelcase */

// External Dependencies
import React, { useState } from 'react'

// Internal Dependencies
import Autocomplete from '../Autocomplete'
import CountrySelect from '../CountrySelect'
import { verify } from '../verify'
import { t } from '../i18n'
import useMergedStyles from './useMergedStyles'

const defaultForm = {
  street: '',
  hnr: '',
  zip: '',
  city: '',
  country: 'DE'
}

const customStyles = {
  container: (provided) => ({ ...provided, width: '100%' })
}

/**
 * Address form with country selector and autocomplete, powered by AddressPerfect.
 * Includes a dropdown for selecting from all AddressPerfect-supported countries.
 *
 * @param {string} apiKey - Your RapidAPI key (optional with baseUrl/fetcher).
 * @param {string?} baseUrl - Route requests through your own proxy (see README).
 * @param {Function?} fetcher - fetch-compatible function used instead of fetch.
 * @param {Array?} children - Elements rendered between the form inputs and submit button.
 * @param {boolean} hideSubmitButton - Hides the submit button.
 * @param {Function?} onError - Callback with an error message (autocomplete or validation).
 * @param {Function?} onFieldChange - Callback when any input changes.
 * @param {Function?} onSelection - Callback when an autocomplete suggestion is selected.
 * @param {Function?} onSubmit - Callback after submit, receives the validation result.
 * @param {Object} styles - Style overrides. Keys: addressperfect_container, addressperfect_input,
 *  addressperfect_label, addressperfect_row, addressperfect_submit
 * @param {string?} locale - UI language: en (default), de, fr, it, nl, cs or sk. Falls back to en.
 * @param {string} submitButtonLabel - Label for the submit button (overrides the translation).
 * Other props are passed to the street Autocomplete.
 */
const AddressFormInternational = ({
  apiKey,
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
  const { street, hnr, zip, city, country } = form

  const handleChange = (e) => {
    const newForm = { ...form, [e.target.id]: e.target.value }
    setForm(newForm)
    onFieldChange({ address: newForm, event: e })
  }

  const handleChangeStreet = (newInputValue, { action }) => {
    if (action === 'input-change') {
      const newForm = { ...form, street: newInputValue }
      setForm(newForm)
      onFieldChange({
        address: newForm,
        event: { target: { id: 'street', value: newInputValue } }
      })
    }
  }

  const handleSelect = (option) => {
    if (!option) return
    const { Street, Hnr, Zipcode, City } = option.value
    setForm({
      ...form,
      street: Street || '',
      hnr: Hnr || '',
      zip: Zipcode || '',
      city: City || ''
    })
    onSelection(option)
  }

  const handleSubmit = () => {
    const { country: _country, ...address } = form
    return verify(apiKey, country, address, { baseUrl, fetcher, locale })
      .then((verificationResult) => {
        const { Street, Hnr, Zipcode, City } = verificationResult
        // Flag 0 (not found) returns empty fields: keep what the user typed.
        if (verificationResult.Flag !== 0) {
          setForm({
            ...form,
            street: Street || form.street,
            hnr: Hnr || form.hnr,
            zip: Zipcode || form.zip,
            city: City || form.city
          })
        }
        onSubmit(verificationResult)
      })
      .catch((err) => onError(err.message))
  }

  const mergedStyles = useMergedStyles(styles, true /* isInternational */)

  return (
    <div
      data-testid='intl_container'
      style={mergedStyles.addressperfect_container}
    >
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='street'>
          {t(locale, 'streetLabel')}
        </label>
        <Autocomplete
          apiKey={apiKey}
          baseUrl={baseUrl}
          countryCode={country}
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
          {t(locale, 'zipLabelIntl')}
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
          style={mergedStyles.addressperfect_input}
          id='city'
          onChange={handleChange}
          value={city}
        />
      </div>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='country'>
          {t(locale, 'countryLabel')}
        </label>
        <CountrySelect
          id='country'
          locale={locale}
          onChange={handleChange}
          style={{ ...mergedStyles.addressperfect_input, marginBottom: 'auto' }}
          value={country}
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

export default AddressFormInternational
