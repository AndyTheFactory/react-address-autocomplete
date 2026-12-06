// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { AddressForm } from '.'
import {
  mockAutocompleteSuccessResponse,
  mockResponse,
  mockVerifyFailureResponse,
  mockVerifyWithCorrectionResponse
} from '../mockApi'

const mockFetch = jest.fn()

global.fetch = mockFetch

beforeEach(() => mockFetch.mockReset())

const getSuggestionOption = (street) =>
  screen.getByText((_, node) => {
    const text = node?.textContent?.replace(/\s+/g, ' ').trim() || ''
    const className = typeof node?.className === 'string' ? node.className : ''
    return className.includes('-option') && text.includes(street)
  })

describe('AddressForm', () => {
  it('splits a selected suggestion into the fields', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse(mockAutocompleteSuccessResponse))
    )

    const { container } = render(
      <AddressForm apiKey='abc123' countryCode='DE' />
    )

    expect(screen.getByText('Start typing an address...')).toBeVisible()

    await act(async () => {
      fireEvent.change(container.querySelector('input'), {
        target: { value: 'Ses' }
      })
    })

    expect(getSuggestionOption('Sesame St')).toBeVisible()

    await act(async () => {
      fireEvent.click(getSuggestionOption('Sesame St'))
    })

    expect(screen.getByLabelText('Street')).toHaveValue('Sesame St')
    expect(screen.getByLabelText('House No.')).toHaveValue('')
    expect(screen.getByLabelText('ZIP Code')).toHaveValue('12345')
    expect(screen.getByLabelText('City')).toHaveValue('Berlin')
  })

  it('applies the validation result on submit', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse(mockVerifyWithCorrectionResponse))
    )
    const handleSubmit = jest.fn()

    render(
      <AddressForm countryCode='DE' baseUrl='/proxy' onSubmit={handleSubmit} />
    )

    await act(async () => {
      fireEvent.change(screen.getByLabelText('City'), {
        target: { value: 'Munich' }
      })
    })
    await act(async () => {
      fireEvent.click(screen.getByText('Submit'))
    })

    expect(mockFetch.mock.calls[0][0]).toBe(
      '/proxy/addressperfect-german-streets.p.rapidapi.com/validateaddress?city=Munich'
    )
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ Flag: 2 })
    )
    expect(screen.getByLabelText('Street')).toHaveValue('Elisabethstr.')
    expect(screen.getByLabelText('City')).toHaveValue('München')
  })

  it('reports validation errors through onError', async () => {
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse(mockVerifyFailureResponse, { status: 422 }))
    )
    const handleError = jest.fn()

    render(
      <AddressForm apiKey='abc123' countryCode='DE' onError={handleError} />
    )

    await act(async () => {
      fireEvent.change(screen.getByLabelText('City'), {
        target: { value: 'Munich' }
      })
    })
    await act(async () => {
      fireEvent.click(screen.getByText('Submit'))
    })

    expect(handleError).toHaveBeenCalledWith('street is required')
  })
})
