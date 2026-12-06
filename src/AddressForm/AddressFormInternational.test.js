// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { AddressFormInternational } from '.'
import { mockAutocompleteSuccessResponse, mockResponse } from '../mockApi'

const mockFetch = jest.fn()

global.fetch = mockFetch

beforeEach(() => {
  mockFetch.mockReset()
  mockFetch.mockImplementation(() =>
    Promise.resolve(mockResponse(mockAutocompleteSuccessResponse))
  )
})

describe('AddressFormInternational', () => {
  it('renders correctly', async () => {
    render(<AddressFormInternational apiKey='abc123' />)

    expect(screen.getByText('Street')).toBeVisible()
    expect(screen.getByText('House No.')).toBeVisible()
    expect(screen.getByText('ZIP / Postal Code')).toBeVisible()
    expect(screen.getByText('City')).toBeVisible()
    expect(screen.getByText('Country')).toBeVisible()

    await act(async () => {
      fireEvent.change(screen.getByLabelText('ZIP / Postal Code'), {
        target: { value: '80797' }
      })
    })

    expect(screen.getByLabelText('ZIP / Postal Code')).toHaveValue('80797')
  })

  it('searches the newly selected country', async () => {
    render(<AddressFormInternational apiKey='abc123' />)

    await act(async () => {
      fireEvent.change(screen.getByLabelText('Country'), {
        target: { value: 'CH' }
      })
    })
    await act(async () => {
      fireEvent.change(screen.getByLabelText('Street'), {
        target: { value: 'Bahnhofstr' }
      })
    })

    expect(mockFetch).toHaveBeenCalledTimes(1)
    expect(mockFetch.mock.calls[0][0]).toBe(
      'https://addressperfect-swiss-streets.p.rapidapi.com/autocomplete?query=Bahnhofstr'
    )
  })
})
