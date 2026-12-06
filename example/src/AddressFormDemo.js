// External Dependencies
import { AddressForm } from '@addressperfect/react-address-autocomplete'
import { useState } from 'react'

// Internal Dependencies
import VerificationResult from './VerificationResult'

const AddressFormDemo = ({ apiKey }) => {
  const [selectedResult, setSelectedResult] = useState({})
  const [verificationResult, setVerificationResult] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const resetApiResult = () => {
    setVerificationResult(null)
    setErrorMessage(null)
    return Promise.resolve()
  }

  const handleSelect = (selected) => {
    setSelectedResult(selected)
  }

  const handleChange = ({ address }) => {
    setSelectedResult({ ...selectedResult, value: address })
    resetApiResult()
  }

  const handleSubmit = (verificationResult) =>
    resetApiResult()
      .then(() => setVerificationResult(verificationResult))
      .catch((err) => setErrorMessage(err.message))

  return (
    <div className='demoContainer'>
      <h2>Address Form</h2>
      <AddressForm
        apiKey={apiKey}
        countryCode='DE'
        onError={setErrorMessage}
        onFieldChange={handleChange}
        onSelection={handleSelect}
        onSubmit={handleSubmit}
        submitButtonLabel='Verify'
        styles={{
          addressperfect_submit: { width: '100%' }
        }}
      />
      <VerificationResult
        apiResponse={verificationResult}
        error={errorMessage}
      />
    </div>
  )
}

export default AddressFormDemo
