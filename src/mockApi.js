/**
 * Builds a minimal fetch Response stand-in. Objects are JSON-encoded; strings are sent as-is.
 */
export const mockResponse = (body, { status = 200, statusText = '' } = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  statusText,
  text: () =>
    Promise.resolve(typeof body === 'string' ? body : JSON.stringify(body))
})

export const mockAutocompleteSuccessResponse = [
  {
    Street: 'Sesame St',
    Street_Long: 'Sesame Street',
    Hnr: '',
    Zipcode: '12345',
    City: 'Berlin',
    Country: 'DE',
    HnrValid: 0,
    Flag: 1,
    FlagText: null,
    RatingOverall: 95,
    RatingStr: 100,
    RatingZIP: 100,
    RatingCity: 85
  },
  {
    Street: "Bowser's Castle",
    Street_Long: "Bowser's Castle",
    Hnr: '',
    Zipcode: '12345',
    City: 'München',
    Country: 'DE',
    HnrValid: 0,
    Flag: 1,
    FlagText: null,
    RatingOverall: 80,
    RatingStr: 100,
    RatingZIP: 90,
    RatingCity: 50
  },
  {
    Street: "Micky's Clubhouse",
    Street_Long: "Micky's Clubhouse",
    Hnr: '',
    Zipcode: '12345',
    City: 'Hamburg',
    Country: 'DE',
    HnrValid: 0,
    Flag: 1,
    FlagText: null,
    RatingOverall: 75,
    RatingStr: 95,
    RatingZIP: 90,
    RatingCity: 40
  }
]

export const mockAutocompleteFailureResponse = {
  detail: [
    {
      type: 'string_too_short',
      loc: ['query', 'query'],
      msg: 'String should have at least 2 characters',
      input: null
    }
  ]
}

export const mockVerifySuccessResponse = {
  Street: 'Elisabethstr.',
  Street_Long: 'Elisabethstr.',
  Hnr: '52',
  Zipcode: '80797',
  City: 'München',
  Country: 'DE',
  HnrValid: 1,
  Flag: 1,
  FlagText: 'Address found, no correction applied',
  RatingOverall: 95,
  RatingStr: 100,
  RatingZIP: 100,
  RatingCity: 85
}

export const mockVerifyFailureResponse = {
  detail: [
    {
      type: 'missing',
      loc: ['query'],
      msg: 'street is required',
      input: null
    }
  ]
}

export const mockVerifyWithCorrectionResponse = {
  Street: 'Elisabethstr.',
  Street_Long: 'Elisabethstr.',
  Hnr: '52',
  Zipcode: '80797',
  City: 'München',
  Country: 'DE',
  HnrValid: 0,
  Flag: 2,
  FlagText: 'Address found with corrections',
  RatingOverall: 58,
  RatingStr: 100,
  RatingZIP: 75,
  RatingCity: 0
}

export const mockStringDetailResponse = { detail: 'Country xx not supported' }

export const mockServiceUnavailableResponse = {
  code: 'search_unavailable',
  message: 'Search unavailable',
  description: 'OpenSearch unreachable'
}
