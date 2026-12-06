// Server-side proxy for the AddressPerfect RapidAPI APIs.
//
// The browser calls /api/addressperfect/<rapidapi host>/<endpoint>?..., (the URL the library
// builds when given baseUrl='/api/addressperfect'), and this handler adds the RapidAPI key from
// the RAPIDAPI_KEY environment variable, so the key never reaches the client bundle.
// Only the known AddressPerfect hosts and the five public endpoints are forwarded.

const ALLOWED_HOSTS = new Set([
  'addressperfect-austrian-streets.p.rapidapi.com',
  'addressperfect-belgium-streets.p.rapidapi.com',
  'addressperfect-czech-streets.p.rapidapi.com',
  'addressperfect-dutch-streets.p.rapidapi.com',
  'addressperfect-france-streets.p.rapidapi.com',
  'addressperfect-german-streets.p.rapidapi.com',
  'addressperfect-slovak-streets.p.rapidapi.com',
  'addressperfect-swiss-streets.p.rapidapi.com'
])

const ALLOWED_ENDPOINTS = new Set([
  'autocomplete',
  'validateaddress',
  'getcitylist',
  'getziplist',
  'getstreetlist'
])

export const dynamic = 'force-dynamic'

export async function GET(request, context) {
  // params is a plain object in Next 14 and a Promise in Next 15; await works for both.
  const params = await context.params
  const path = (params && params.path) || []
  const [host, endpoint] = path

  if (
    path.length !== 2 ||
    !ALLOWED_HOSTS.has(host) ||
    !ALLOWED_ENDPOINTS.has(endpoint)
  ) {
    return Response.json({ detail: 'Not found' }, { status: 404 })
  }

  const apiKey = process.env.RAPIDAPI_KEY
  if (!apiKey) {
    return Response.json(
      { detail: 'RAPIDAPI_KEY is not configured on the server' },
      { status: 500 }
    )
  }

  const { search } = new URL(request.url)
  let upstream
  try {
    upstream = await fetch(`https://${host}/${endpoint}${search}`, {
      headers: { 'x-rapidapi-key': apiKey, 'x-rapidapi-host': host },
      cache: 'no-store'
    })
  } catch (err) {
    return Response.json({ detail: 'Address API unreachable' }, { status: 502 })
  }

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: {
      'content-type': upstream.headers.get('content-type') || 'application/json'
    }
  })
}
