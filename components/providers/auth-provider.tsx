'use client'

import { useEffect, useRef } from 'react'

import { AppLoader } from '@/components/common/app-loader'

import { api } from '@/lib/api'

import { useIsAuthReady } from '@/features/auth/store/auth.selectors'
import { useAuthStore } from '@/features/auth/store/auth.store'

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const initialized = useRef(false)

  const restore = useAuthStore((state) => state.restore)
  const logout = useAuthStore((state) => state.logout)
  const setInitializing = useAuthStore((state) => state.setInitializing)

  const isAuthReady = useIsAuthReady()

  useEffect(() => {
    if (initialized.current) {
      return
    }

    initialized.current = true

    api.setLogoutHandler(logout)

    const bootstrap = async () => {
      try {
        const session = await api.initialize()

        if (session) {
          restore(session)
        }
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error(
            '[AuthProvider] Failed to initialize authentication.',
            error,
          )
        }
      } finally {
        setInitializing(false)
      }
    }

    void bootstrap()
  }, [logout, restore, setInitializing])

  if (!isAuthReady) {
    return <AppLoader />
  }

  return <>{children}</>
}
