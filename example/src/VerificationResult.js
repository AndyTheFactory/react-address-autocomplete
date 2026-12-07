// External Dependencies
import {
  getFlagText,
  translate
} from '@addressperfect/react-address-autocomplete'

const VerificationResult = ({ error, apiResponse, locale }) => (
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
        <h3>{translate(locale, 'resultTitle')}</h3>
        <p>
          {translate(locale, 'resultAddress')}: {apiResponse.Street}{' '}
          {apiResponse.Hnr}, {apiResponse.Zipcode} {apiResponse.City} (
          {apiResponse.Country})
        </p>
        <p>
          {translate(locale, 'resultFlag')} {apiResponse.Flag}:{' '}
          {getFlagText(apiResponse.Flag, locale) || apiResponse.FlagText}
        </p>
        <p>
          {translate(locale, 'resultRating')}: {apiResponse.RatingOverall}
        </p>
      </div>
    )}
  </div>
)

export default VerificationResult
