/* eslint-disable camelcase */

// External Dependencies
import { useState } from 'react'

// Internal Dependencies
import Autocomplete from '../Autocomplete'
import { verify } from '../verify'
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
 * @param {string} apiKey - Your RapidAPI key.
 * @param {string} countryCode - Supported country code (AT, BE, CH, CZ, DE, FR, NL, SK).
 * @param {Array?} children - Elements rendered between the form inputs and submit button.
 * @param {boolean} hideSubmitButton - Hides the submit button.
 * @param {Function} onFieldChange - Callback when any input changes. Receives { address, event }.
 * @param {Function} onSelection - Callback when an autocomplete suggestion is selected.
 * @param {Function} onSubmit - Callback after submit, receives the validation result from AddressPerfect.
 * @param {Object} styles - Style overrides using the same pattern as react-select styles.
 *  Keys: addressperfect_container, addressperfect_input, addressperfect_label,
 *        addressperfect_row, addressperfect_submit
 * @param {string} submitButtonLabel - Label for the submit button.
 */
const AddressForm = ({
  apiKey,
  countryCode,
  children,
  hideSubmitButton = false,
  onFieldChange = () => {},
  onSelection = () => {},
  onSubmit = () => {},
  styles = {},
  submitButtonLabel = 'Submit',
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
    verify(apiKey, countryCode, form).then((verificationResult) => {
      const { Street, Hnr, Zipcode, City } = verificationResult
      setForm({
        street: Street || '',
        hnr: Hnr || '',
        zip: Zipcode || '',
        city: City || ''
      })
      onSubmit(verificationResult)
    })

  const mergedStyles = useMergedStyles(styles, false /* isInternational */)

  return (
    <div style={mergedStyles.addressperfect_container}>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='street'>
          Street
        </label>
        <Autocomplete
          apiKey={apiKey}
          countryCode={countryCode}
          inputId='street'
          inputValue={street}
          {...additionalProps}
          onInputChange={handleChangeStreet}
          onSelection={handleSelect}
          streetOnly
          styles={customStyles}
        />
      </div>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='hnr'>
          House No.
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
          ZIP Code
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
          City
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
          {submitButtonLabel}
        </button>
      )}
    </div>
  )
}

export default AddressForm
