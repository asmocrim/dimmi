import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', weight: ['600', '700', '800'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://rondina.jimp.ai'),
  title: 'Rondina: der Website-Chat, der deine Kunden kennt',
  description:
    'Rondina beantwortet Fragen auf deiner Website rund um die Uhr, mit deinen eigenen Infos, und schickt dir jede Anfrage per E-Mail. Für Schweizer KMU.',
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F2E2A' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}
