import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { personalInfo, siteUrl, socialLinks } from '@/lib/data'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title: 'Emmanuel Dorcas Temitope | Full-Stack Developer & UI/UX Designer',
  description:
    'Full-stack developer and UI/UX designer specialising in React, Next.js, Node.js, and NestJS. Based in Kaduna, Nigeria. Building beautiful, scalable digital products.',
  keywords: [
    'Full-Stack Developer',
    'Backend Developer',
    'Frontend Developer',
    'UI/UX Designer',
    'React',
    'Next.js',
    'NestJS',
    'Node.js',
    'TypeScript',
    'Emmanuel Dorcas',
    'Nigeria',
    'Open Source',
  ],
  authors: [{ name: 'Emmanuel Dorcas Temitope' }],
  creator: 'Emmanuel Dorcas Temitope',
  openGraph: {
    title: 'Emmanuel Dorcas Temitope | Full-Stack Developer & UI/UX Designer',
    description:
      'Full-stack developer and UI/UX designer specialising in React, Next.js, Node.js, and NestJS. Building beautiful, scalable digital products.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'Emmanuel Dorcas Temitope Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emmanuel Dorcas Temitope | Full-Stack Developer & UI/UX Designer',
    description:
      'Full-stack developer and UI/UX designer specialising in React, Next.js, Node.js, and NestJS.',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  jobTitle: 'Software Developer',
  url: siteUrl,
  address: { '@type': 'PostalAddress', addressLocality: 'Kaduna', addressCountry: 'NG' },
  sameAs: socialLinks.filter((l) => l.label !== 'Discord').map((l) => l.url),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
