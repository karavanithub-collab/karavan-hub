import type { Metadata } from 'next'
import { Space_Grotesk, DM_Sans, JetBrains_Mono, Playfair_Display, Newsreader, Caveat } from 'next/font/google'
import './globals.css'
import SiteChrome from '@/components/layout/SiteChrome'
import { Analytics } from '@vercel/analytics/next'
import { SITE_DESCRIPTION } from '@/content/site'
import { JsonLd, businessLd } from '@/components/site/JsonLd'

// Light Warm design (design/design-handoff.md): Newsreader for display, Caveat for handwriting
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  style: ['normal', 'italic'],
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-headline',
  display: 'swap',
  preload: false, // only the old, unused components use it
  weight: ['400', '500', '600', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  preload: false, // only the old, unused components use it
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.karavanhub.com'),
  title: {
    default: 'Karavan IT Hub | Websites, Automation and Custom Software for Small Businesses',
    template: '%s | Karavan IT Hub',
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: 'Karavan IT Hub' }],
  creator: 'Karavan IT Hub',
  publisher: 'Karavan IT Hub',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // No canonical here on purpose: a canonical in the layout tells Google every page is a copy of the homepage.
  // Each page sets its own (alternates.canonical) next to its title.
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    siteName: 'Karavan IT Hub',
  },
  twitter: {
    card: 'summary_large_image',
  },
  other: {
    'geo.region': 'CA-ON',
    'geo.placename': 'Pelham, Ontario',
    'geo.position': '43.0444;-79.2822',
    ICBM: '43.0444, -79.2822',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} ${newsreader.variable} ${caveat.variable}`}
    >
      <head>
        <meta name="theme-color" content="#0F4C52" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="font-body antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteChrome>{children}</SiteChrome>
        <JsonLd data={businessLd} />
        <Analytics />
      </body>
    </html>
  )
}
