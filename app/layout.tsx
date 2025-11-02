import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AegisPay - Smart Payment Gateway',
  description: 'Multi-merchant payment gateway with intelligent routing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
