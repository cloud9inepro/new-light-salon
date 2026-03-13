import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'New Light Hair Salon | Brooklyn, NY',
  description: 'Premier hair salon in Bay Ridge, Brooklyn. Expert color, balayage, cuts & styling. 4.6 stars with 550+ reviews.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}