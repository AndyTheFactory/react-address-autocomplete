// Internal Dependencies
import AddressFormDemo from './AddressFormDemo'
import DomesticDemo from './DomesticDemo'
import InternationalDemo from './InternationalDemo'

// Read at build time from .env.local (REACT_APP_RAPIDAPI_KEY=...). Anything prefixed with
// REACT_APP_ is inlined into the bundle, so this key is visible to anyone who loads the page.
const API_KEY = process.env.REACT_APP_RAPIDAPI_KEY || ''

const App = () => (
  <div className='appContainer'>
    <h1>AddressPerfect React Address Autocomplete Demo</h1>
    <p className='keyNote' role='note'>
      {API_KEY
        ? 'Demo mode: the RapidAPI key from REACT_APP_RAPIDAPI_KEY is embedded in this page ' +
          'and visible to anyone who opens it. Use it only locally; in production route ' +
          'requests through a server-side proxy (see the baseUrl prop and the Next.js example).'
        : 'No API key configured: create example/.env.local with ' +
          'REACT_APP_RAPIDAPI_KEY=your_key and restart npm start.'}
    </p>
    <DomesticDemo apiKey={API_KEY} />
    <InternationalDemo apiKey={API_KEY} />
    <AddressFormDemo apiKey={API_KEY} />
  </div>
)

export default App
