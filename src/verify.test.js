// Internal Dependencies
import { verify } from '.'
import { mockVerifyFailureResponse, mockVerifySuccessResponse } from './mockApi'

const mockPost = jest.fn()

global.fetch = mockPost

describe('verify', () => {
  it('returns API response successfully', async () => {
    // Mock fetch response
    mockPost.mockReturnValue(
      Promise.resolve({
        json: () => Promise.resolve(mockVerifySuccessResponse)
      })
    )

    const result = await verify('fakeApiKey', 'DE', 'Elisabethstr. 52, München')

    // Confirm API response
    expect(result.Street).toEqual('Elisabethstr.')
    expect(result.Flag).toEqual(1)

    // Repeat with address as object
    const result2 = await verify('fakeApiKey', 'DE', {
      street: 'Elisabethstr.',
      hnr: '52',
      zip: '80797',
      city: 'München'
    })

    expect(result2.Street).toEqual('Elisabethstr.')
    expect(result2.Zipcode).toEqual('80797')
  })

  it('propagates error from API response', async () => {
    // Mock fetch response
    mockPost.mockReturnValueOnce(
      Promise.resolve({
        json: () => Promise.resolve(mockVerifyFailureResponse)
      })
    )

    try {
      await verify('fakeApiKey', 'DE', { street: 'Elisabethstr.' })
    } catch (e) {
      expect(e.message).toEqual('street is required')
    }
  })

  it('throws error when missing address', async () => {
    const expectedErrorMessage = 'Empty address was passed to verify function'
    try {
      await verify('fakeApiKey', 'DE')
    } catch (e) {
      expect(e.message).toEqual(expectedErrorMessage)
    }
  })

  it('throws error when API key is missing', async () => {
    const expectedErrorMessage = 'Missing API key'
    try {
      await verify('', 'DE', { street: 'Teststr.' })
    } catch (e) {
      expect(e.message).toEqual(expectedErrorMessage)
    }
  })

  it('throws error when address is empty object', async () => {
    const expectedErrorMessage = 'Empty address was passed to verify function'
    try {
      await verify('fakekey', 'DE', {})
    } catch (e) {
      expect(e.message).toEqual(expectedErrorMessage)
    }
  })

  it('throws error when country code is missing', async () => {
    const expectedErrorMessage = 'Missing or invalid country code'
    try {
      await verify('fakeApiKey', '', { street: 'Teststr.' })
    } catch (e) {
      expect(e.message).toEqual(expectedErrorMessage)
    }
  })
})
