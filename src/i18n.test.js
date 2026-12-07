// External Dependencies
import { act, fireEvent, render, screen } from '@testing-library/react'

// Internal Dependencies
import { AddressForm, AddressFormInternational } from './AddressForm'
import CountrySelect from './CountrySelect'
import {
  getCountryName,
  getFlagText,
  messages,
  resolveLocale,
  supportedLocales,
  t
} from './i18n'
import { mockAutocompleteSuccessResponse, mockResponse } from './mockApi'
import { verify } from './verify'

describe('i18n lookup', () => {
  it('lists the supported locales', () => {
    expect(supportedLocales).toEqual(['en', 'de', 'fr', 'it', 'nl', 'cs', 'sk'])
  })

  it('matches on the language subtag and falls back to en', () => {
    expect(resolveLocale('de-CH')).toBe('de')
    expect(resolveLocale('fr_BE')).toBe('fr')
    expect(resolveLocale('IT')).toBe('it')
    expect(resolveLocale('ja-JP')).toBe('en')
    expect(resolveLocale(undefined)).toBe('en')
    expect(resolveLocale(42)).toBe('en')
  })

  it('translates and interpolates', () => {
    expect(t('de', 'zipLabel')).toBe('PLZ')
    expect(t('nl', 'noOptionsShort', { min: 3 })).toContain('3')
    expect(t('xx', 'cityLabel')).toBe('City')
  })

  it('falls back to English for a missing key and to the key itself', () => {
    const original = messages.cs.cityLabel
    delete messages.cs.cityLabel
    expect(t('cs', 'cityLabel')).toBe('City')
    messages.cs.cityLabel = original
    expect(t('de', 'does.not.exist')).toBe('does.not.exist')
  })

  it('has every English key in every language', () => {
    supportedLocales.forEach((locale) => {
      expect(Object.keys(messages[locale]).sort()).toEqual(
        Object.keys(messages.en).sort()
      )
      expect(Object.keys(messages[locale].country).sort()).toEqual(
        Object.keys(messages.en.country).sort()
      )
    })
  })

  it('translates country names and flag texts', () => {
    expect(getCountryName('DE', 'fr')).toBe('Allemagne')
    expect(getCountryName('de', 'en')).toBe('Germany')
    expect(getCountryName('XX', 'de')).toBe('XX')
    expect(getFlagText(2, 'de')).toBe('Adresse gefunden, mit Korrekturen')
    expect(getFlagText(9, 'de')).toBeNull()
  })

  it('translates client-side verify errors', async () => {
    await expect(verify('key', 'DE', {}, { locale: 'de' })).rejects.toThrow(
      'leere Adresse'
    )
    await expect(verify('', 'DE', 'x', { locale: 'fr' })).rejects.toThrow(
      'Clé API manquante'
    )
  })
})

describe('components in another locale', () => {
  const mockFetch = jest.fn()
  global.fetch = mockFetch

  beforeEach(() => {
    mockFetch.mockReset()
    mockFetch.mockImplementation(() =>
      Promise.resolve(mockResponse(mockAutocompleteSuccessResponse))
    )
  })

  it('renders AddressForm labels, button and placeholder in German', () => {
    render(<AddressForm apiKey='k' countryCode='DE' locale='de-CH' />)
    expect(screen.getByLabelText('Straße')).toBeInTheDocument()
    expect(screen.getByLabelText('Hausnummer')).toBeInTheDocument()
    expect(screen.getByLabelText('PLZ')).toBeInTheDocument()
    expect(screen.getByLabelText('Ort')).toBeInTheDocument()
    expect(screen.getByText('Absenden')).toBeInTheDocument()
    expect(screen.getByText('Adresse eingeben...')).toBeInTheDocument()
  })

  it('lets explicit props win over translations', () => {
    render(
      <AddressForm
        apiKey='k'
        countryCode='DE'
        locale='de'
        placeholder='Custom'
        submitButtonLabel='Go'
      />
    )
    expect(screen.getByText('Go')).toBeInTheDocument()
    expect(screen.getByText('Custom')).toBeInTheDocument()
  })

  it('shows translated country names in AddressFormInternational', () => {
    render(<AddressFormInternational apiKey='k' locale='fr' />)
    expect(screen.getByLabelText('Pays')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Allemagne' }).value).toBe('DE')
  })

  it('shows the no-options message in the locale', async () => {
    render(<AddressForm apiKey='k' countryCode='DE' locale='nl' />)
    await act(async () => {
      fireEvent.focus(screen.getByLabelText('Straat'))
      fireEvent.keyDown(screen.getByLabelText('Straat'), { key: 'ArrowDown' })
    })
    expect(
      screen.getByText('Typ minstens 2 tekens om te zoeken')
    ).toBeInTheDocument()
  })

  it('keeps ISO codes in CountrySelect without a locale', () => {
    render(<CountrySelect />)
    expect(screen.getByRole('option', { name: 'DE' })).toBeInTheDocument()
  })
})
