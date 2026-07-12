'use client'

import type { ReactNode } from 'react'

import { Toaster } from '@/components/ui/sonner'

import { AuthProvider } from './auth-provider'
import { QueryProvider } from './query-provider'

interface AppProvidersProps {
  children: ReactNode
}

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Application Providers
 * -----------------------------------------------------------------------------
 *
 * Central composition root for all client-side providers.
 *
 * Provider Order
 * -----------------------------------------------------------------------------
 * QueryProvider
 *   └── AuthProvider
 *         └── Toaster
 *               └── Application
 *
 * Future Providers
 * -----------------------------------------------------------------------------
 * - ThemeProvider
 * - TooltipProvider
 * - CommandProvider
 * - AnalyticsProvider
 * -----------------------------------------------------------------------------
 */

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <AuthProvider>
        <Toaster richColors position="bottom-right" closeButton />

        {children}
      </AuthProvider>
    </QueryProvider>
  )
}
