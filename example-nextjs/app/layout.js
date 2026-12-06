import './globals.css'

export const metadata = {
  title: 'AddressPerfect Next.js Example',
  description: 'Switzerland address entry with autocomplete'
}

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}
