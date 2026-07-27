import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './global.css'
import { AppProviders } from '@/components/providers/app-providers'
import { TooltipProvider } from '@/components/ui/tooltip'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: `ExpoCon - India's Largest Directory of Exhibitions & Conferences`,
  description: 'A directory app for the Exhibitions and Conferences',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-primary-dark">
        <TooltipProvider>
          <AppProviders>
            <main className="flex-1">{children}</main>
          </AppProviders>
        </TooltipProvider>
      </body>
    </html>
  )
}
