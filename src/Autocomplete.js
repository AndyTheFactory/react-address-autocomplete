// External Dependencies
import React, { useEffect, useRef, useState } from 'react'
import Select, { components } from 'react-select'

// Internal Dependencies
import { getAutocomplete, parseApiResponse } from './api'
import { Highlight } from './highlight'
import { t } from './i18n'

const subtleText = {
  color: '#888'
}

/**
 * @typedef AddressObject - AddressPerfect address suggestion (AddressResponse)
 * @param {string} Street - Street name (short form)
 * @param {string} Street_Long - Street name (long form)
 * @param {string?} Hnr - House number (empty in autocomplete suggestions)
 * @param {string} Zipcode - ZIP / postal code
 * @param {string} City - City name
 * @param {string} Country - Country ISO code
 */

/**
 * @typedef SelectionObject
 * @param {string} label - The address formatted as a single line.
 * @param {AddressObject} value - The address in its individual components.
 */

export const formatAddress = ({ Street, Hnr, Zipcode, City } = {}) => {
  const streetPart = [Street, Hnr].filter(Boolean).join(' ')
  const placePart = [Zipcode, City].filter(Boolean).join(' ')
  return [streetPart, placePart].filter(Boolean).join(', ')
}

const formatOptionLabel = ({ value }, { inputValue }) => {
  const { Street, Hnr, Zipcode, City } = value
  return (
    <span>
      <span>
        <Highlight text={Street} query={inputValue} />{' '}
      </span>
      <span style={subtleText}>
        {Hnr ? `${Hnr}, ` : ''}
        <Highlight text={Zipcode} query={inputValue} />
        &nbsp;
        <Highlight text={City} query={inputValue} />
      </span>
    </span>
  )
}

// Results come from the API already filtered; show them all.
const filterOption = () => true

// Override react-select's input so the typed (or selected) text stays editable.
const Input = (props) => <components.Input {...props} isHidden={false} />

/**
 * Address autocomplete component powered by AddressPerfect.
 *
 * @param {string} apiKey - RapidAPI key. Optional with baseUrl/fetcher (proxy).
 * @param {string} countryCode - AT, BE, CH, CZ, DE, FR, NL or SK.
 * @param {string?} baseUrl - Route requests through your own proxy (see README).
 * @param {Function?} fetcher - fetch-compatible function used instead of fetch.
 * @param {boolean?} delaySearch - Debounce API calls while the user types. Default: false
 * @param {number?} delayValue - Debounce delay in milliseconds. Default: 300
 * @param {number?} minChars - Minimum (trimmed) input length before searching. Default: 2
 * @param {string?} inputValue - Controls the input text (e.g. from a parent form).
 * @param {Function?} onSelection - Called with the selected SelectionObject.
 * @param {Function?} onInputChange - Called with (newValue, actionMeta) when the user types.
 * @param {Function?} onError - Called with an error message string.
 * @param {boolean?} streetOnly - Put only the street name into the input on selection.
 * @param {string?} locale - UI language: en (default), de, fr, it, nl, cs or sk. Falls back to en.
 * @param {string?} inputId - id of the <input>, for <label htmlFor>.
 * @param {string?} aria-label - Accessible name when there is no visible label.
 * Any other prop is passed to react-select.
 */
const Autocomplete = ({
  apiKey,
  countryCode,
  baseUrl,
  fetcher,
  delaySearch = false,
  delayValue = 300,
  minChars = 2,
  onSelection = () => {},
  onError = () => {},
  onInputChange = () => {},
  inputValue: inputValueProp,
  streetOnly = false,
  inputId,
  locale,
  'aria-label': ariaLabel,
  ...reactSelectProps
}) => {
  const [inputValue, setInputValue] = useState(inputValueProp || '')
  const [autocompleteResults, setAutocompleteResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  // Always read the latest props from async callbacks (debounce timer, fetch).
  const latest = useRef({})
  latest.current = {
    apiKey,
    countryCode,
    baseUrl,
    fetcher,
    onError,
    inputValue,
    locale
  }

  const requestId = useRef(0)
  const abortController = useRef(null)
  const timer = useRef(null)

  const cancelPending = () => {
    clearTimeout(timer.current)
    requestId.current += 1
    if (abortController.current) abortController.current.abort()
    abortController.current = null
    setIsLoading(false)
  }

  const runSearch = (query) => {
    cancelPending()
    const id = requestId.current
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null
    abortController.current = controller
    const { apiKey, countryCode, baseUrl, fetcher, locale } = latest.current
    setIsLoading(true)

    getAutocomplete(apiKey, countryCode, query, {
      baseUrl,
      fetcher,
      locale,
      signal: controller ? controller.signal : undefined
    })
      .then((response) => parseApiResponse(response, { locale }))
      .then((data) => {
        if (id !== requestId.current) return
        if (!Array.isArray(data)) {
          throw new Error(t(locale, 'errorUnexpectedAutocomplete'))
        }
        setAutocompleteResults(
          data.map((address) => ({
            value: address,
            label: formatAddress(address)
          }))
        )
      })
      .catch((err) => {
        if (id !== requestId.current || (err && err.name === 'AbortError')) {
          return
        }
        setAutocompleteResults([])
        latest.current.onError(
          (err && err.message) || t(locale, 'errorAutocomplete')
        )
      })
      .finally(() => {
        if (id === requestId.current) setIsLoading(false)
      })
  }

  const scheduleSearch = (value) => {
    const query = value.trim()
    if (query.length < minChars) {
      cancelPending()
      setAutocompleteResults([])
      return
    }
    if (delaySearch) {
      clearTimeout(timer.current)
      timer.current = setTimeout(() => runSearch(query), delayValue)
    } else {
      runSearch(query)
    }
  }

  // Unmount: drop pending timers and requests.
  useEffect(
    () => () => {
      clearTimeout(timer.current)
      requestId.current += 1
      if (abortController.current) abortController.current.abort()
    },
    []
  )

  // Suggestions of another country (or proxy) are no longer valid.
  const isFirstRender = useRef(true)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    cancelPending()
    setAutocompleteResults([])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryCode, baseUrl])

  // A parent changing inputValue (e.g. after validation) updates the text without searching.
  useEffect(() => {
    if (
      inputValueProp !== undefined &&
      inputValueProp !== latest.current.inputValue
    ) {
      cancelPending()
      setInputValue(inputValueProp || '')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValueProp])

  const handleInputChange = (newInputValue, actionMeta) => {
    if (actionMeta.action !== 'input-change') return
    setInputValue(newInputValue)
    scheduleSearch(newInputValue)
    onInputChange(newInputValue, actionMeta)
  }

  // Fires when an option is chosen (or the value cleared).
  const handleChange = (option) => {
    cancelPending()
    if (!option) {
      setInputValue('')
      setAutocompleteResults([])
      onSelection(null)
      return
    }
    const { Street } = option.value
    setInputValue(streetOnly ? Street || '' : option.label)
    onSelection(option)
  }

  const ariaLiveMessages = {
    guidance: () => t(locale, 'ariaGuidance'),
    onChange: ({ action, label }) =>
      action === 'select-option' ? t(locale, 'ariaSelected', { label }) : '',
    onFilter: ({ resultsMessage }) => resultsMessage,
    onFocus: ({ focusedOption, options, label }) =>
      focusedOption
        ? t(locale, 'ariaFocus', {
            label,
            index: options.indexOf(focusedOption) + 1,
            count: options.length
          })
        : ''
  }

  const noOptionsMessage = ({ inputValue: text }) =>
    text.trim().length < minChars
      ? t(locale, 'noOptionsShort', { min: minChars })
      : t(locale, 'noOptions')

  return (
    <Select
      components={{ Input }}
      controlShouldRenderValue={false}
      loadingMessage={() => t(locale, 'loading')}
      noOptionsMessage={noOptionsMessage}
      placeholder={t(locale, 'placeholder')}
      screenReaderStatus={({ count }) =>
        t(locale, 'screenReaderStatus', { count })
      }
      ariaLiveMessages={ariaLiveMessages}
      {...reactSelectProps}
      aria-label={
        ariaLabel || (inputId ? undefined : t(locale, 'autocompleteAriaLabel'))
      }
      inputId={inputId}
      inputValue={inputValue}
      isLoading={isLoading}
      options={autocompleteResults}
      value={null}
      filterOption={filterOption}
      formatOptionLabel={formatOptionLabel}
      onChange={handleChange}
      onInputChange={handleInputChange}
    />
  )
}

export default Autocomplete
