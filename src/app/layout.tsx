import type { Metadata } from 'next'
import { Space_Mono, Syne } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '700', '800'],
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'AGIvault — Autonomous Token Guardian',
  description: 'An autonomous AI agent that monitors your token investments 24/7. Vesting tracking, whale alerts, rug detection — powered by Conway.',
  openGraph: {
    title: 'AGIvault',
    description: 'Autonomous token guardian. No humans. Just AGI.',
    images: ['/og.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
