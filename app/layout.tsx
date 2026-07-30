import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Montserrat, Playfair_Display } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Brenda Inara | Personal Trainer & Consultoria Online',
  description:
    'Transforme seu corpo e sua vida com a consultoria personalizada da personal trainer Brenda Inara. Resultados estéticos comprovados, treino online e presencial em Poá - SP.',
  generator: 'v0.app',
  keywords: [
    'personal trainer',
    'consultoria online',
    'Brenda Inara',
    'emagrecimento',
    'musculação',
    'Poá SP',
  ],
  openGraph: {
    title: 'Brenda Inara | Personal Trainer & Consultoria Online',
    description:
      'Transforme seu corpo e sua vida com a consultoria personalizada da personal trainer Brenda Inara.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${montserrat.variable} ${playfair.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
