import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif'
})

const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'Giulia & Edoardo | 14 Agosto 2026',
  description: 'Vi invitiamo a celebrare con noi il giorno più importante della nostra vita. Villa Acquamarina, Portofino.',
  generator: 'v0.app',
  openGraph: {
    title: 'Giulia & Edoardo | 14 Agosto 2026',
    description: 'Vi invitiamo a celebrare con noi il giorno più importante della nostra vita.',
    images: ['/images/hero.png'],
    url: 'https://giulia-edoardo.vercel.app',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Giulia & Edoardo | 14 Agosto 2026',
    description: 'Vi invitiamo a celebrare con noi il giorno più importante della nostra vita.',
    images: ['/images/hero.png'],
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className="bg-background">
      <body className={`${cormorant.variable} ${montserrat.variable} font-serif antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
