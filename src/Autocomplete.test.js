// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { Autocomplete } from '.'
import {
  mockAutocompleteFailureResponse,
  mockAutocompleteSuccessResponse,
  mockResponse
} from './mockApi'

const mockFetch = jest.fn()

global.fetch = mockFetch

beforeEach(() => {
  mockFetch.mockReset()
  mockFetch.mockImplementation(() =>
    Promise.resolve(mockResponse(mockAutocompleteSuccessResponse))
  )
})

const getSuggestionOption = (street) =>
  screen.getByText((_, node) => {
    const text = node?.textContent?.replace(/\s+/g, ' ').trim() || ''
    const className = typeof node?.className === 'string' ? node.className : ''
    return className.includes('-option') && text.includes(street)
  })

const typeInto = async (container, value) => {
  await act(async () => {
    fireEvent.change(container.querySelector('input'), { target: { value } })
  })
}

const deferred = () => {
  let resolve
  const promise = new Promise((r) => {
    resolve = r
  })
  return { promise, resolve }
}

describe('Autocomplete', () => {
  it('renders suggestions and applies a selection', async () => {
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' />
    )

    expect(screen.getByText('Start typing an address...')).toBeVisible()

    await typeInto(container, 'Ses')

    expect(getSuggestionOption('Sesame St')).toBeVisible()
    expect(screen.getByText(/12345.*Berlin/)).toBeVisible()
    expect(getSuggestionOption("Bowser's Castle")).toBeVisible()
    expect(getSuggestionOption("Micky's Clubhouse")).toBeVisible()

    const [url, init] = mockFetch.mock.calls[0]
    expect(url).toBe(
      'https://addressperfect-german-streets.p.rapidapi.com/autocomplete?query=Ses'
    )
    expect(init.headers).toEqual({
      'x-rapidapi-key': 'abc123',
      'x-rapidapi-host': 'addressperfect-german-streets.p.rapidapi.com'
    })

    await act(async () => {
      fireEvent.click(getSuggestionOption('Sesame St'))
    })

    expect(screen.getByRole('combobox')).toHaveValue('Sesame St, 12345 Berlin')
    expect(screen.queryByText("Bowser's Castle")).toBe(null)
    // Setting the input from the selection does not search again
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('bolds the case-insensitive matches of the query tokens', async () => {
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' />
    )

    await typeInto(container, 'same berl')

    const bold = Array.from(container.querySelectorAll('strong')).map(
      (node) => node.textContent
    )
    expect(bold).toContain('same')
    expect(bold).toContain('Berl')
    // No accidental char-by-char matches in other suggestions
    expect(bold).not.toContain('S')
  })

  it('fires onSelection with the address', async () => {
    const handleSelection = jest.fn()
    const { container } = render(
      <Autocomplete
        apiKey='abc123'
        countryCode='DE'
        onSelection={handleSelection}
      />
    )

    await typeInto(container, 'Ses')
    await act(async () => {
      fireEvent.click(getSuggestionOption('Sesame St'))
    })

    expect(handleSelection).toHaveBeenCalledTimes(1)
    expect(handleSelection).toHaveBeenCalledWith(
      expect.objectContaining({
        label: 'Sesame St, 12345 Berlin',
        value: expect.objectContaining({
          Street: 'Sesame St',
          City: 'Berlin',
          Zipcode: '12345'
        })
      })
    )
  })

  it('reports normalized API errors', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(
        mockResponse(mockAutocompleteFailureResponse, { status: 422 })
      )
    )
    const handleError = jest.fn()
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' onError={handleError} />
    )

    await typeInto(container, '123')

    expect(handleError).toHaveBeenCalledWith(
      'String should have at least 2 characters'
    )
  })

  it('reports non-JSON gateway errors', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(
        mockResponse('<html>Bad Gateway</html>', {
          status: 502,
          statusText: 'Bad Gateway'
        })
      )
    )
    const handleError = jest.fn()
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' onError={handleError} />
    )

    await typeInto(container, 'Ses')

    expect(handleError).toHaveBeenCalledWith(
      'Request failed with status 502 Bad Gateway'
    )
  })

  it('does not search below minChars and clears results on empty input', async () => {
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' minChars={3} />
    )

    await typeInto(container, 'Se')
    expect(mockFetch).not.toHaveBeenCalled()
    expect(
      screen.getByText('Type at least 3 characters to search')
    ).toBeVisible()

    await typeInto(container, 'Ses')
    expect(getSuggestionOption('Sesame St')).toBeVisible()

    await typeInto(container, '')
    expect(screen.queryByText('Sesame St')).toBe(null)
  })

  it('drops stale responses', async () => {
    const slow = deferred()
    mockFetch
      .mockImplementationOnce(() => slow.promise)
      .mockImplementationOnce(() =>
        Promise.resolve(mockResponse([mockAutocompleteSuccessResponse[1]]))
      )
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' />
    )

    await typeInto(container, 'Se')
    await typeInto(container, 'Bow')
    await act(async () => {
      slow.resolve(mockResponse([mockAutocompleteSuccessResponse[0]]))
    })

    expect(getSuggestionOption("Bowser's Castle")).toBeVisible()
    expect(screen.queryByText('Sesame St')).toBe(null)
    expect(mockFetch.mock.calls[0][1].signal.aborted).toBe(true)
  })

  it('uses the latest props after a country switch', async () => {
    const { container, rerender } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' delaySearch />
    )
    rerender(<Autocomplete apiKey='def456' countryCode='CH' delaySearch />)

    jest.useFakeTimers()
    try {
      await typeInto(container, 'Bahnhof')
      await typeInto(container, 'Bahnhofstr')
      expect(mockFetch).not.toHaveBeenCalled()
      await act(async () => {
        jest.advanceTimersByTime(300)
      })
    } finally {
      jest.useRealTimers()
    }

    expect(mockFetch).toHaveBeenCalledTimes(1)
    const [url, init] = mockFetch.mock.calls[0]
    expect(url).toBe(
      'https://addressperfect-swiss-streets.p.rapidapi.com/autocomplete?query=Bahnhofstr'
    )
    expect(init.headers['x-rapidapi-key']).toBe('def456')
  })

  it('routes requests through baseUrl without sending a key', async () => {
    const { container } = render(
      <Autocomplete countryCode='CH' baseUrl='/api/addressperfect/' />
    )

    await typeInto(container, 'Zürich')

    const [url, init] = mockFetch.mock.calls[0]
    expect(url).toBe(
      '/api/addressperfect/addressperfect-swiss-streets.p.rapidapi.com/autocomplete?query=Z%C3%BCrich'
    )
    expect(init.headers).toEqual({})
  })

  it('passes inputId and aria-label to the input', () => {
    render(
      <Autocomplete
        apiKey='abc123'
        countryCode='DE'
        inputId='address'
        aria-label='Address search'
      />
    )

    const input = screen.getByRole('combobox')
    expect(input).toHaveAttribute('id', 'address')
    expect(input).toHaveAttribute('aria-label', 'Address search')
  })
})
