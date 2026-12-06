import React from 'react'

/**
 * Splits `text` into segments, marking the parts that case-insensitively match any
 * whitespace/comma separated token of `query`.
 * @param {string} text
 * @param {string} query
 * @returns {Array<{text: string, match: boolean}>}
 */
export const getHighlightSegments = (text, query) => {
  const value = text == null ? '' : String(text)
  const tokens = String(query || '')
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean)
  const lower = value.toLowerCase()

  // Lowercasing can change the length of a few characters; skip highlighting then.
  if (!value || !tokens.length || lower.length !== value.length) {
    return value ? [{ text: value, match: false }] : []
  }

  const matched = new Array(value.length).fill(false)
  tokens.forEach((token) => {
    let index = lower.indexOf(token)
    while (index !== -1) {
      matched.fill(true, index, index + token.length)
      index = lower.indexOf(token, index + token.length)
    }
  })

  const segments = []
  matched.forEach((isMatch, i) => {
    const last = segments[segments.length - 1]
    if (last && last.match === isMatch) {
      last.text += value[i]
    } else {
      segments.push({ text: value[i], match: isMatch })
    }
  })
  return segments
}

/**
 * Renders `text` with the substrings matching `query` in <strong>.
 */
export const Highlight = ({ text, query }) =>
  getHighlightSegments(text, query).map((segment, i) =>
    segment.match ? <strong key={i}>{segment.text}</strong> : segment.text
  )
