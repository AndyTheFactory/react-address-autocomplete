// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { AddressForm } from '.'
import { mockAutocompleteSuccessResponse } from '../mockApi'

const mockPost = jest.fn()

global.fetch = mockPost

const getSuggestionOption = (street) =>
  screen.getByText((_, node) => {
    const text = node?.textContent?.replace(/\s+/g, ' ').trim() || ''
    const className = typeof node?.className === 'string' ? node.className : ''
    return className.includes('-option') && text.includes(street)
  })

describe('AddressForm', () => {
  it('renders correctly', async () => {
    // Mock fetch response
    mockPost.mockReturnValue(
      Promise.resolve({
        json: () => mockAutocompleteSuccessResponse
      })
    )

    const { container } = render(
      <AddressForm apiKey='abc123' countryCode='DE' />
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

    // Simulate selection
    await act(async () => {
      const suggestion = getSuggestionOption('Sesame St')
      await fireEvent.click(suggestion)
    })

    // Verify applied suggestion was broken up into parts
    expect(screen.getByLabelText('Street')).toHaveValue('Sesame St')
    expect(screen.getByLabelText('House No.')).toHaveValue('123')
    expect(screen.getByLabelText('ZIP Code')).toHaveValue('12345')
    expect(screen.getByLabelText('City')).toHaveValue('Berlin')
  })
})
