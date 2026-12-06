export const mockAutocompleteSuccessResponse = [
  {
    Street: 'Sesame St',
    Street_Long: 'Sesame Street',
    Hnr: '123',
    Zipcode: '12345',
    City: 'Berlin',
    Country: 'DE',
    HnrValid: 1,
    Flag: 1,
    FlagText: 'Address found, no correction applied',
    RatingOverall: 95,
    RatingStr: 100,
    RatingZIP: 100,
    RatingCity: 85
  },
  {
    Street: "Bowser's Castle",
    Street_Long: "Bowser's Castle",
    Hnr: '123',
    Zipcode: '12345',
    City: 'München',
    Country: 'DE',
    HnrValid: 0,
    Flag: 1,
    FlagText: 'Address found, no correction applied',
    RatingOverall: 80,
    RatingStr: 100,
    RatingZIP: 90,
    RatingCity: 50
  },
  {
    Street: "Micky's Clubhouse",
    Street_Long: "Micky's Clubhouse",
    Hnr: '123',
    Zipcode: '12345',
    City: 'Hamburg',
    Country: 'DE',
    HnrValid: 0,
    Flag: 1,
    FlagText: 'Address found, no correction applied',
    RatingOverall: 75,
    RatingStr: 95,
    RatingZIP: 90,
    RatingCity: 40
  }
]

export const mockAutocompleteFailureResponse = {
  detail: [
    {
      type: 'missing',
      loc: ['query'],
      msg: 'Your API key is not valid. Please sign up on RapidAPI to get a valid api key.',
      input: null
    }
  ]
}

export const mockVerifySuccessResponse = [
  {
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
]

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

export const mockVerifyWithCorrectionResponse = [
  {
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
]
