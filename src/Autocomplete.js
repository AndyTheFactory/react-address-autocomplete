// External Dependencies
import throttle from 'lodash.throttle'
import { useEffect, useRef, useState } from 'react'
import Select, { components } from 'react-select'

// Internal Dependencies
import { getAutocomplete } from './api'

const subtleText = {
  color: '#888'
}

/**
 * @typedef AddressObject - AddressPerfect address suggestion
 * @param {string} Street - Street name (shortened)
 * @param {string} Street_Long - Street name (long version)
 * @param {string?} Hnr - House number
 * @param {string} Zipcode - ZIP / postal code
 * @param {string} City - City name
 * @param {string} Country - Country ISO code
 */

/**
 * @typedef SelectionObject
 * @param {string} label - The address formatted as a single line.
 * @param {AddressObject} value - The address in its individual components.
 */

/**
 * The equivalent to react-select's onChange
 * @callback onSelection
 * @param {SelectionObject} option - The selected value from AddressPerfect's autocomplete
 */

/**
 * @callback onInputChange
 * @param {string} newValue - The value of the input component
 * @param {Object} actionMeta - Describes the event that occured to the input. See
 *  https://react-select.com/props for more details
 */

/**
 * @callback onError
 * @param {string} errorMessage
 */

// Highlight the user's input in the street name by comparing char by char.
const getOptionElement = (suggestion, inputValue) => {
  const { Street, Hnr, Zipcode, City } = suggestion

  let boldStopIndex = 0
  inputValue.split('').forEach((inputChar) => {
    if (
      inputChar.toLowerCase() === Street.charAt(boldStopIndex).toLowerCase()
    ) {
      boldStopIndex += 1
    }
  })

  const streetElement =
    boldStopIndex === 0 ? (
      <span>{Street} </span>
    ) : boldStopIndex === Street.length ? (
      <span>
        <strong>{Street} </strong>
      </span>
    ) : (
      <span>
        <strong>{Street.substring(0, boldStopIndex)}</strong>
        {Street.substring(boldStopIndex)}{' '}
      </span>
    )

  const hnrPart = Hnr ? `${Hnr}, ` : ''

  return (
    <span>
      {streetElement}
      <span style={subtleText}>
        {hnrPart}
        {Zipcode}&nbsp;{City}
      </span>
    </span>
  )
}

// We override react-select's default input component in order to let users edit their input value
// and any selected values
const Input = (props) => <components.Input {...props} isHidden={false} />

/**
 * Address autocomplete component powered by AddressPerfect.
 *
 * @param {string} apiKey - Your RapidAPI key.
 * @param {string} countryCode - Supported country code (AT, BE, CH, CZ, DE, FR, NL, SK).
 * @param {boolean?} delaySearch - Delay calls to the API instead of calling on every keystroke. Default: false
 * @param {number?} delayValue - The time in milliseconds to wait between each API call. Default: 800
 * @param {string?} inputValue - Allows you to control the value of the input element.
 * @param {onSelection?} onSelection - Callback function when the select component changes.
 * @param {onInputChange?} onInputChange - Callback function when the input value changes.
 * @param {onError?} onError - Callback function when we receive an API error.
 * @param {boolean} streetOnly - When true, applying a suggestion updates the input with only the street name.
 */
const Autocomplete = ({
  apiKey,
  countryCode,
  delaySearch = false,
  delayValue = 800,
  onSelection = () => {},
  onError = () => {},
  onInputChange = () => {},
  inputValue: defaultInputValue = '',
  streetOnly = false,
  ...reactSelectProps
}) => {
  const [inputValue, setInputValue] = useState(defaultInputValue)
  const [selectValue, setSelectValue] = useState(null)
  const [autocompleteResults, setAutocompleteResults] = useState([])

  const fetchData = (query) =>
    getAutocomplete(apiKey, countryCode, query)
      .then((result) => result.json())
      .then((data) => {
        if (!Array.isArray(data)) {
          const msg =
            data.detail?.[0]?.msg || data.detail || 'Autocomplete error'
          onError(msg)
          return
        }

        const newSuggestions = data.map((x) => ({
          value: x,
          label: getOptionElement(x, query)
        }))

        setAutocompleteResults(newSuggestions)
      })
      .catch((err) => {
        console.error(err.message)
        onError(err.message)
      })

  const throttledFetchData = useRef(throttle(fetchData, delayValue)).current

  useEffect(() => {
    if (inputValue) {
      if (delaySearch) {
        throttledFetchData(inputValue)
      } else {
        fetchData(inputValue)
      }
    }
    // eslint-disable-next-line
  }, [inputValue, delaySearch])

  /** Event handlers */
  const updateInputValueFromOption = (option) => {
    if (!option) {
      setInputValue('')
      return
    }

    const { Street, Hnr, Zipcode, City } = option.value

    if (streetOnly) {
      setInputValue(Street)
    } else {
      const hnrPart = Hnr ? ` ${Hnr}` : ''
      setInputValue(`${Street}${hnrPart}, ${Zipcode} ${City}`)
    }
  }

  // Fire when the user types into the input
  const handleInputChange = (newInputValue, { action }) => {
    if (action === 'input-blur') {
      return
    } else if (action === 'input-change') {
      setInputValue(newInputValue)
      onInputChange(newInputValue, { action })
    }
  }

  // Fires when the select component has changed (as opposed to the input inside the select)
  const handleChange = (option) => {
    // User has pasted an address directly into input, let's call the API
    if (typeof option === 'string') {
      setInputValue(option)
      setSelectValue(option)
      onSelection(option)
      return
    }

    updateInputValueFromOption(option)
    onSelection(option)
  }

  const handleSelect = (option) => {
    updateInputValueFromOption(option)
    onSelection(option)
  }

  const customFilter = (candidate) => {
    return candidate
  }

  const customStyles = {
    ...reactSelectProps.styles
  }

  return (
    <Select
      components={{ Input }}
      inputValue={inputValue}
      options={autocompleteResults}
      controlShouldRenderValue={false}
      noOptionsMessage={() => <div></div>}
      placeholder='Start typing an address...'
      value={selectValue}
      {...reactSelectProps}
      filterOption={customFilter}
      onChange={handleChange}
      onInputChange={handleInputChange}
      onSelect={handleSelect}
      styles={customStyles}
    />
  )
}
export default Autocomplete
