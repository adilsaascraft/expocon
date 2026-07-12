import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './global.css'

import Footer from '@/components/common/footer'
import { AppProviders } from '@/components/providers/app-providers'
import { colors } from '@/styles/colors'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Expocon Directory App',
  description: 'A directory app for the Exhibitions and Conferences',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-screen flex flex-col"
        style={{
          backgroundColor: colors.background.dark,
          color: colors.text.inverse,
        }}
      >
        <AppProviders>
          <main className="flex-1">{children}</main>

          <Footer />
        </AppProviders>
      </body>
    </html>
  )
}
