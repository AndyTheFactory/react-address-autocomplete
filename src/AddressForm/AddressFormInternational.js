/* eslint-disable camelcase */

// External Dependencies
import { useState } from 'react'

// Internal Dependencies
import Autocomplete from '../Autocomplete'
import CountrySelect from '../CountrySelect'
import { verify } from '../verify'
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
 * @param {string} apiKey - Your RapidAPI key.
 * @param {Array?} children - Elements rendered between the form inputs and submit button.
 * @param {boolean} hideSubmitButton - Hides the submit button.
 * @param {Function?} onFieldChange - Callback when any input changes.
 * @param {Function?} onSubmit - Callback after submit, receives the validation result.
 * @param {Object} styles - Style overrides. Keys: addressperfect_container, addressperfect_input,
 *  addressperfect_label, addressperfect_row, addressperfect_submit
 * @param {string} submitButtonLabel - Label for the submit button.
 */
const AddressFormInternational = ({
  apiKey,
  children,
  hideSubmitButton = false,
  onFieldChange = () => {},
  onSubmit = () => {},
  styles = {},
  submitButtonLabel = 'Submit'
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
    const { Street, Hnr, Zipcode, City } = option.value
    setForm({
      ...form,
      street: Street || '',
      hnr: Hnr || '',
      zip: Zipcode || '',
      city: City || ''
    })
  }

  const handleSubmit = () => {
    if (!apiKey) {
      console.error(
        '[@addressperfect/react-address-autocomplete] ' +
          'AddressFormInternational requires the apiKey prop'
      )
      return
    }

    verify(apiKey, country, form).then((verificationResult) => {
      const { Street, Hnr, Zipcode, City } = verificationResult
      setForm({
        ...form,
        street: Street || '',
        hnr: Hnr || '',
        zip: Zipcode || '',
        city: City || ''
      })
      onSubmit(verificationResult)
    })
  }

  const mergedStyles = useMergedStyles(styles, true /* isInternational */)

  return (
    <div
      data-testid='intl_container'
      style={mergedStyles.addressperfect_container}
    >
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='street'>
          Street
        </label>
        <Autocomplete
          apiKey={apiKey}
          countryCode={country}
          inputId='street'
          inputValue={street}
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
          ZIP / Postal Code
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
          style={mergedStyles.addressperfect_input}
          id='city'
          onChange={handleChange}
          value={city}
        />
      </div>
      <div style={mergedStyles.addressperfect_row}>
        <label style={mergedStyles.addressperfect_label} htmlFor='country'>
          Country
        </label>
        <CountrySelect
          id='country'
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
          {submitButtonLabel}
        </button>
      )}
    </div>
  )
}

export default AddressFormInternational
