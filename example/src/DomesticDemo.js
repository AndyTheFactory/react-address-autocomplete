// External Dependencies
import {
  Autocomplete,
  translate,
  verify
} from '@addressperfect/react-address-autocomplete'
import { useState } from 'react'

// Internal Dependencies
import VerificationResult from './VerificationResult'

const customSelectStyles = {
  container: (provided) => ({
    ...provided,
    flexGrow: '1'
  })
}

const DomesticDemo = ({ apiKey, locale }) => {
  // Address sent to verify: { street, hnr, zip, city }, or the typed text as street
  const [address, setAddress] = useState(null)
  const [verificationResult, setVerificationResult] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const resetApiResult = () => {
    setVerificationResult(null)
    setErrorMessage(null)
  }

  const handleInputChange = (value) => {
    resetApiResult()
    setAddress(value ? { street: value } : null)
  }

  const handleSelect = (selected) => {
    resetApiResult()
    if (!selected) return setAddress(null)
    const { Street, Hnr, Zipcode, City } = selected.value
    setAddress({ street: Street, hnr: Hnr, zip: Zipcode, city: City })
  }

  const handleSubmit = () => {
    resetApiResult()
    return verify(apiKey, 'DE', address, { locale })
      .then((res) => setVerificationResult(res))
      .catch((err) => setErrorMessage(err.message))
  }

  return (
    <div className='demoContainer'>
      <h2>Autocomplete (Germany)</h2>
      <div className='flexRow'>
        <Autocomplete
          apiKey={apiKey}
          countryCode='DE'
          locale={locale}
          delaySearch
          styles={customSelectStyles}
          onInputChange={handleInputChange}
          onSelection={handleSelect}
          onError={(err) => setErrorMessage(err)}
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
  )
}

export default DomesticDemo
