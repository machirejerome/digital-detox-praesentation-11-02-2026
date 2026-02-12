import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono, Michroma } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })
const michroma = Michroma({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-michroma',
})

export const metadata: Metadata = {
  title: 'Project Focus & Impact – Executive One-Pager',
  description: 'Digitale Disziplin trifft soziale Wirkung. Ihre Vision, unser Masterplan.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#050508',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <body className={`font-sans antialiased ${michroma.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
