// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { AddressFormInternational } from '.'

const mockPost = jest.fn()

global.fetch = mockPost

describe('AddressFormInternational', () => {
  it('renders correctly', async () => {
    render(<AddressFormInternational apiKey='abc123' />)

    // Verify initial rendering
    expect(screen.getByText('Street')).toBeVisible()
    expect(screen.getByText('House No.')).toBeVisible()
    expect(screen.getByText('ZIP / Postal Code')).toBeVisible()
    expect(screen.getByText('City')).toBeVisible()
    expect(screen.getByText('Country')).toBeVisible()

    // Simulate user input
    await act(async () => {
      const input = screen.getByLabelText('ZIP / Postal Code')
      await fireEvent.change(input, {
        target: { value: '80797' }
      })
    })

    expect(screen.getByLabelText('ZIP / Postal Code').value).toBe('80797')
  })
})
