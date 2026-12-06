// Internal Dependencies
import { verify } from '.'
import {
  mockResponse,
  mockServiceUnavailableResponse,
  mockStringDetailResponse,
  mockVerifyFailureResponse,
  mockVerifySuccessResponse
} from './mockApi'

const mockFetch = jest.fn()

global.fetch = mockFetch

beforeEach(() => mockFetch.mockReset())

describe('verify', () => {
  it('returns the API response', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse(mockVerifySuccessResponse))
    )

    const result = await verify('fakeApiKey', 'DE', 'Elisabethstr. 52, München')
    expect(result.Street).toEqual('Elisabethstr.')
    expect(result.Flag).toEqual(1)

    const result2 = await verify('fakeApiKey', 'DE', {
      street: 'Elisabethstr.',
      hnr: '52',
      zip: '80797',
      city: 'München'
    })
    expect(result2.Zipcode).toEqual('80797')
    expect(mockFetch.mock.calls[1][0]).toBe(
      'https://addressperfect-german-streets.p.rapidapi.com/validateaddress' +
        '?street=Elisabethstr.&hnr=52&zip=80797&city=M%C3%BCnchen'
    )
  })

  it('accepts a legacy list response', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse([mockVerifySuccessResponse]))
    )
    const result = await verify('fakeApiKey', 'DE', { street: 'Elisabethstr.' })
    expect(result.Street).toEqual('Elisabethstr.')
  })

  it.each([
    [mockVerifyFailureResponse, 422, 'street is required'],
    [mockStringDetailResponse, 422, 'Country xx not supported'],
    [
      mockServiceUnavailableResponse,
      503,
      'Search unavailable: OpenSearch unreachable'
    ],
    [
      { message: 'You are not subscribed to this API.' },
      403,
      'You are not subscribed to this API.'
    ],
    ['Too many requests', 429, 'Too many requests'],
    ['', 429, 'Too many requests: rate limit exceeded'],
    ['<html>oops</html>', 500, 'Request failed with status 500']
  ])('rejects with a readable message (%#)', async (body, status, message) => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse(body, { status }))
    )
    await expect(
      verify('fakeApiKey', 'DE', { street: 'Elisabethstr.' })
    ).rejects.toMatchObject({ message, status })
  })

  it('rejects a non-JSON success response', async () => {
    mockFetch.mockImplementation(() => Promise.resolve(mockResponse('pong')))
    await expect(
      verify('fakeApiKey', 'DE', { street: 'Elisabethstr.' })
    ).rejects.toThrow('Unexpected non-JSON response from the address API')
  })

  it('works through a proxy without an API key', async () => {
    const fetcher = jest.fn(() =>
      Promise.resolve(mockResponse(mockVerifySuccessResponse))
    )
    const result = await verify(
      '',
      'CH',
      { street: 'Bahnhofstr' },
      { baseUrl: 'https://example.com/proxy', fetcher }
    )
    expect(result.Street).toEqual('Elisabethstr.')
    expect(fetcher.mock.calls[0][0]).toBe(
      'https://example.com/proxy/addressperfect-swiss-streets.p.rapidapi.com' +
        '/validateaddress?street=Bahnhofstr'
    )
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('rejects invalid arguments', async () => {
    await expect(verify('fakeApiKey', 'DE')).rejects.toThrow(
      'Empty address was passed to verify function'
    )
    await expect(verify('fakekey', 'DE', {})).rejects.toThrow(
      'Empty address was passed to verify function'
    )
    await expect(verify('', 'DE', { street: 'Teststr.' })).rejects.toThrow(
      'Missing API key'
    )
    await expect(
      verify('fakeApiKey', '', { street: 'Teststr.' })
    ).rejects.toThrow('Missing or invalid country code')
    await expect(
      verify('fakeApiKey', 'US', { street: 'Teststr.' })
    ).rejects.toThrow('Unsupported country code: US')
    expect(mockFetch).not.toHaveBeenCalled()
  })
})
