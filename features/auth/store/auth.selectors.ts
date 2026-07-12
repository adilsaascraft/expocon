import { useAuthStore } from './auth.store'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Authentication Selectors
 * -----------------------------------------------------------------------------
 */

/**
 * Current authenticated user.
 */
export const useAuthUser = () => useAuthStore((state) => state.user)

/**
 * Current authenticated backend session.
 */
export const useAuthSession = () => useAuthStore((state) => state.session)

/**
 * Whether the user is authenticated.
 */
export const useIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated)

/**
 * Whether authentication is being restored.
 */
export const useIsInitializing = () =>
  useAuthStore((state) => state.isInitializing)

/**
 * Whether authentication has finished initializing.
 */
export const useIsAuthReady = () => useAuthStore((state) => !state.isInitializing)

/**
 * Authentication loading state.
 */
export const useIsAuthLoading = () => useAuthStore((state) => state.isLoading)

/**
 * Current user role.
 */
export const useUserRole = () => useAuthStore((state) => state.user?.role)

/**
 * Current session expiration.
 */
export const useSessionExpiry = () =>
  useAuthStore((state) => state.session?.expiresAt)
