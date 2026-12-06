// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { Autocomplete } from '.'
import {
    mockAutocompleteFailureResponse,
    mockAutocompleteSuccessResponse
} from './mockApi'

const mockPost = jest.fn()

global.fetch = mockPost

const getSuggestionOption = (street) =>
  screen.getByText((_, node) => {
    const text = node?.textContent?.replace(/\s+/g, ' ').trim() || ''
    const className = typeof node?.className === 'string' ? node.className : ''
    return className.includes('-option') && text.includes(street)
  })

describe('Autocomplete', () => {
  it('renders correctly', async () => {
    // Mock fetch response
    mockPost.mockReturnValue(
      Promise.resolve({
        json: () => mockAutocompleteSuccessResponse
      })
    )

    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' />
    )

    // Verify initial rendering
    expect(screen.getByText('Start typing an address...')).toBeVisible()

    // Simulate user input
    await act(async () => {
      const input = container.querySelector('input')
      await fireEvent.change(input, {
        target: { value: 'Ses' }
      })
    })

    // Verify suggestion renderings
    expect(getSuggestionOption('Sesame St')).toBeVisible()
    expect(screen.getByText(/12345.*Berlin/)).toBeVisible()

    expect(getSuggestionOption("Bowser's Castle")).toBeVisible()
    expect(getSuggestionOption("Micky's Clubhouse")).toBeVisible()

    // Simulate selection
    await act(async () => {
      const suggestion = getSuggestionOption('Sesame St')
      await fireEvent.click(suggestion)
    })

    // Verify correct suggestion is rendered
    expect(screen.getByRole('combobox')).toHaveValue(
      'Sesame St 123, 12345 Berlin'
    )
    expect(screen.queryByText("Bowser's Castle")).toBe(null)
    expect(screen.queryByText("Micky's Clubhouse")).toBe(null)
  })

  it('fires callback functions as expected', async () => {
    // Mock fetch response
    mockPost.mockReturnValue(
      Promise.resolve({
        json: () => mockAutocompleteSuccessResponse
      })
    )

    const handleSelection = jest.fn()
    const handleError = jest.fn()
    const { container } = render(
      <Autocomplete
        apiKey='abc123'
        countryCode='DE'
        onSelection={handleSelection}
        onError={handleError}
      />
    )

    // Trigger suggestion options
    await act(async () => {
      const input = container.querySelector('input')
      await fireEvent.change(input, {
        target: { value: 'Ses' }
      })
    })

    // Trigger selection
    await act(async () => {
      const suggestion = getSuggestionOption('Sesame St')
      await fireEvent.click(suggestion)
    })

    expect(handleSelection).toHaveBeenCalledTimes(1)
    expect(handleSelection).toHaveBeenCalledWith(
      expect.objectContaining({
        value: expect.objectContaining({
          Street: 'Sesame St',
          City: 'Berlin',
          Zipcode: '12345'
        })
      })
    )
  })

  it('handles errors as expected', async () => {
    // Mock fetch response
    mockPost.mockReturnValue(
      Promise.resolve({
        json: () => mockAutocompleteFailureResponse
      })
    )

    const handleError = jest.fn()
    const { container } = render(
      <Autocomplete apiKey='abc123' countryCode='DE' onError={handleError} />
    )

    await act(async () => {
      const input = container.querySelector('input')
      await fireEvent.change(input, {
        target: { value: '123' }
      })
    })

    expect(handleError).toHaveBeenCalled()
  })
})
