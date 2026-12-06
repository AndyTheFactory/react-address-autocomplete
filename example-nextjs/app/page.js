'use client'

import {
  Autocomplete,
  verify
} from '@addressperfect/react-address-autocomplete'
import { useMemo, useState } from 'react'

const COUNTRY_CODE = 'CH'

// Requests go through app/api/addressperfect/[...path]/route.js, which adds the RapidAPI key
// server-side (RAPIDAPI_KEY), so no key is shipped to the browser.
const BASE_URL = '/api/addressperfect'

const EMPTY_FORM = {
  street: '',
  hnr: '',
  zip: '',
  city: ''
}

export default function Page() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [validationResult, setValidationResult] = useState(null)
  const [error, setError] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  const canSubmit = useMemo(() => {
    return form.street && form.zip && form.city
  }, [form])

  const handleSelect = (option) => {
    const value = option?.value || {}

    setSelectedAddress(value)
    setForm({
      street: value.Street || '',
      hnr: value.Hnr || '',
      zip: value.Zipcode || '',
      city: value.City || ''
    })
    setError('')
  }

  const handleStreetInput = (newInputValue, meta) => {
    if (meta?.action !== 'input-change') return
    setForm((prev) => ({ ...prev, street: newInputValue }))
  }

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setValidationResult(null)
    setError('')

    try {
      setIsVerifying(true)
      const result = await verify('', COUNTRY_CODE, form, {
        baseUrl: BASE_URL
      })
      setValidationResult(result)
      setForm({
        street: result.Street || form.street,
        hnr: result.Hnr || form.hnr,
        zip: result.Zipcode || form.zip,
        city: result.City || form.city
      })
    } catch (err) {
      setError(err?.message || 'Address validation failed')
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <main className='page'>
      <section className='card'>
        <h1>Switzerland Address Entry</h1>
        <p className='subtitle'>
          Country is fixed to Switzerland (CH). Start with street autocomplete,
          then complete house number, ZIP and city.
        </p>

        <form onSubmit={handleVerify} className='form'>
          <div className='row'>
            <label htmlFor='street'>Street</label>
            <Autocomplete
              baseUrl={BASE_URL}
              countryCode={COUNTRY_CODE}
              inputId='street'
              inputValue={form.street}
              onInputChange={handleStreetInput}
              onSelection={handleSelect}
              onError={setError}
              streetOnly
              styles={{
                container: (provided) => ({
                  ...provided,
                  width: '100%'
                })
              }}
            />
          </div>

          <div className='row'>
            <label htmlFor='hnr'>House No.</label>
            <input
              id='hnr'
              name='hnr'
              value={form.hnr}
              onChange={handleFieldChange}
              placeholder='e.g. 12A'
            />
          </div>

          <div className='split'>
            <div className='row'>
              <label htmlFor='zip'>ZIP</label>
              <input
                id='zip'
                name='zip'
                value={form.zip}
                onChange={handleFieldChange}
                placeholder='e.g. 8001'
              />
            </div>
            <div className='row'>
              <label htmlFor='city'>City</label>
              <input
                id='city'
                name='city'
                value={form.city}
                onChange={handleFieldChange}
                placeholder='e.g. Zurich'
              />
            </div>
          </div>

          <div className='row'>
            <label htmlFor='country'>Country</label>
            <input id='country' value='Switzerland (CH)' disabled readOnly />
          </div>

          <button type='submit' disabled={!canSubmit || isVerifying}>
            {isVerifying ? 'Validating...' : 'Validate Address'}
          </button>
        </form>

        {error ? <p className='error'>{error}</p> : null}

        <div className='results'>
          <h2>Selected Suggestion</h2>
          <pre>{JSON.stringify(selectedAddress, null, 2)}</pre>

          <h2>Validation Result</h2>
          <pre>{JSON.stringify(validationResult, null, 2)}</pre>
        </div>
      </section>
    </main>
  )
}
