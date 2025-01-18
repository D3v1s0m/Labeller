import type { Metadata } from 'next'
import './globals.css'
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { NextAuthProvider } from './providers';

export const metadata: Metadata = {
  title: 'Labeller',
  description: 'Created by saptarshi',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        <NextAuthProvider session={session}>
          {children}
        </NextAuthProvider >
      </body>
    </html>
  )
}
