import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Navigation from '@/components/Navigation'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ActionReady Professional - Fractional Employment Architecture',
  description: 'Professional fractional employment architecture platform connecting skilled professionals with organizations needing flexible talent solutions.',
  keywords: ['fractional employment', 'professional services', 'talent architecture', 'flexible work'],
  authors: [{ name: 'ActionReady Professional' }],
  openGraph: {
    title: 'ActionReady Professional - Fractional Employment Architecture',
    description: 'Professional fractional employment architecture platform',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
