import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Designer Glass Melbourne — Custom Decorative Glass Art',
  description: 'Bespoke handcrafted glass art by Melbourne artists Alethea and Amethyst. Custom stained glass for homes, businesses, and places of worship. Free estimates.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
