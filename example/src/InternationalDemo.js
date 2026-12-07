// External Dependencies
import {
  CountrySelect,
  translate,
  verify
} from '@addressperfect/react-address-autocomplete'
import { useState } from 'react'

// Internal Dependencies
import VerificationResult from './VerificationResult'

const InternationalDemo = ({ apiKey, locale }) => {
  const [address, setAddress] = useState('')
  const [countryCode, setCountryCode] = useState('DE')
  const [errorMessage, setErrorMessage] = useState(null)
  const [isFocused, setIsFocused] = useState(false)
  const [verificationResult, setVerificationResult] = useState(null)

  const resetApiResult = () => {
    setVerificationResult(null)
    setErrorMessage(null)
    return Promise.resolve()
  }

  const handleSubmit = () =>
    resetApiResult()
      .then(() => verify(apiKey, countryCode, address, { locale }))
      .then((res) => setVerificationResult(res))
      .catch((err) => setErrorMessage(err.message))

  const hidePlaceholder = Boolean(address) || isFocused

  return (
    <div className='demoContainer'>
      <h2>Verification only (all countries)</h2>
      <div>
        <div>
          <label
            className={`internationalInputPlaceholder ${
              hidePlaceholder && ' hide'
            }`}
            htmlFor='intl-input'
          >
            {translate(locale, 'placeholder')}
          </label>
          <input
            className='mockReactSelectInput'
            id='intl-input'
            onBlur={() => setIsFocused(false)}
            onFocus={() => setIsFocused(true)}
            onChange={(e) => {
              resetApiResult()
              setAddress(e.target.value)
            }}
            type='text'
            value={address}
          ></input>
        </div>
        <div className='flexRow' style={{ marginTop: '0.5em' }}>
          <label className='countryLabel' htmlFor='country-select'>
            {translate(locale, 'countryLabel')}
          </label>
          <CountrySelect
            className='mockReactSelectInput'
            id='country-select'
            locale={locale}
            onChange={(e) => {
              resetApiResult()
              setCountryCode(e.target.value)
            }}
            style={{ width: 'auto' }}
            value={countryCode}
          />
          <button onClick={handleSubmit}>
            {translate(locale, 'submitButton')}
          </button>
        </div>
        <VerificationResult
          apiResponse={verificationResult}
          locale={locale}
          error={errorMessage}
        />
      </div>
    </div>
  )
}

export default InternationalDemo
