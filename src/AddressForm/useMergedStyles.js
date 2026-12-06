const baseStyles = {
  addressperfect_container: {
    display: 'flex',
    flexDirection: 'column'
  },
  /* Mimics UI of react-select for consistency */
  addressperfect_input: {
    backgroundColor: 'hsl(0, 0%, 100%)',
    border: 'solid 1px hsl(0, 0%, 80%)',
    borderRadius: '4px',
    boxSizing: 'border-box',
    minHeight: '38px',
    outline: 0,
    padding: '0px 8px',
    width: '100%'
  },
  addressperfect_label: {
    alignSelf: 'center',
    minWidth: '5em',
    marginRight: '1em',
    textAlign: 'end'
  },
  addressperfect_row: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: '1em'
  },
  addressperfect_submit: {}
}
/**
 * Merges user style overrides into the default form styles. Each override is either a style
 * object (merged over the default) or a function receiving the default style and returning a
 * new one, like react-select's styles.
 */
const useMergedStyles = (userStyles = {}, isInternational = false) => {
  const defaults = isInternational
    ? {
        ...baseStyles,
        addressperfect_label: {
          ...baseStyles.addressperfect_label,
          minWidth: '8em'
        }
      }
    : baseStyles

  const mergedStyles = {}
  Object.keys(defaults).forEach((key) => {
    const override = userStyles[key]
    mergedStyles[key] =
      typeof override === 'function'
        ? override(defaults[key])
        : { ...defaults[key], ...override }
  })
  return mergedStyles
}

export default useMergedStyles
