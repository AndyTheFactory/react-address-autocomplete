import { getHighlightSegments } from './highlight'

describe('getHighlightSegments', () => {
  it('marks every case-insensitive token match', () => {
    expect(getHighlightSegments('Bahnhofstrasse', 'STRASSE bahn')).toEqual([
      { text: 'Bahn', match: true },
      { text: 'hof', match: false },
      { text: 'strasse', match: true }
    ])
  })

  it('does not match scattered characters', () => {
    expect(getHighlightSegments('Sesame St', 'sst')).toEqual([
      { text: 'Sesame St', match: false }
    ])
  })

  it('handles empty input', () => {
    expect(getHighlightSegments('', 'abc')).toEqual([])
    expect(getHighlightSegments('Hauptstr.', '  ')).toEqual([
      { text: 'Hauptstr.', match: false }
    ])
  })
})
