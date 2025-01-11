import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Labeller',
  description: 'Created by saptarshi',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
