import type { Metadata, Viewport } from 'next'
import { Baloo_2, Mukta, Yatra_One } from 'next/font/google'
import { invite } from '@/lib/invite'
import './globals.css'

/* Baloo 2 stands in for the card's heavy headings, Mukta for its text and
   Yatra One for the brush-drawn names. All three carry Devanagari. */
const baloo = Baloo_2({
  subsets: ['devanagari', 'latin'],
  weight: ['600', '700', '800'],
  variable: '--font-baloo',
})

const mukta = Mukta({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500'],
  variable: '--font-mukta',
})

const yatra = Yatra_One({
  subsets: ['devanagari', 'latin'],
  weight: '400',
  variable: '--font-yatra',
})

export const metadata: Metadata = {
  title: invite.title,
  description: invite.description,
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: '#0b1c46',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="hi" className={`gate-lock ${baloo.variable} ${mukta.variable} ${yatra.variable}`}>
      <body>
        {children}
        <noscript>
          <style>{`html.gate-lock{overflow:auto}.gate{display:none}.reveal{opacity:1;transform:none}`}</style>
        </noscript>
      </body>
    </html>
  )
}
