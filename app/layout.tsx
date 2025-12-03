import type { Metadata } from 'next'
import { Inter, Outfit, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Yang (Chris) Yang | German BD @ Shokz',
  description: 'Driving Sports Growth in Germany Through Partnerships & Creativity. Business Development Specialist building Germany\'s Running & Endurance Ecosystem.',
  keywords: ['Business Development', 'Shokz', 'Berlin Marathon', 'Running', 'Endurance Sports', 'Partnership Management', 'Digital Marketing'],
  authors: [{ name: 'Yang (Chris) Yang' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Yang (Chris) Yang | German BD @ Shokz',
    description: 'Driving Sports Growth in Germany Through Partnerships & Creativity',
    siteName: 'Chris Yang Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yang (Chris) Yang | German BD @ Shokz',
    description: 'Driving Sports Growth in Germany Through Partnerships & Creativity',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

