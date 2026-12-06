// Flag values returned by /validateaddress
const FLAG_LABELS = {
  0: 'Address not found',
  1: 'Address found, no correction',
  2: 'Address found with corrections',
  3: 'Street not found, ZIP code and city valid'
}

const VerificationResult = ({ error, apiResponse }) => (
  <div>
    {error && (
      <div className='apiErrorText' role='alert'>
        {error}
      </div>
    )}
    {apiResponse && (
      <div
        className={`apiResultContainer ${
          apiResponse.Flag === 1 || apiResponse.Flag === 2 ? 'green' : 'red'
        }`}
      >
        <h3>Results</h3>
        <p>
          Address: {apiResponse.Street} {apiResponse.Hnr}, {apiResponse.Zipcode}{' '}
          {apiResponse.City} ({apiResponse.Country})
        </p>
        <p>
          Flag {apiResponse.Flag}:{' '}
          {FLAG_LABELS[apiResponse.Flag] || apiResponse.FlagText}
        </p>
        <p>Overall rating: {apiResponse.RatingOverall}</p>
      </div>
    )}
  </div>
)

export default VerificationResult
