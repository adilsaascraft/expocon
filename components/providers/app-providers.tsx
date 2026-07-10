'use client'

import type { ReactNode } from 'react'
import { AuthProvider } from './auth-provider'
import { Toaster } from '../ui/sonner'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AuthProvider>
      {/* <QueryProvider> */}
      {/* <ThemeProvider> */}
      {/* <TooltipProvider> */}
      <Toaster richColors position="bottom-right" closeButton />
      {children}
      {/* </TooltipProvider> */}
      {/* </ThemeProvider> */}
      {/* </QueryProvider> */}
    </AuthProvider>
  )
}
