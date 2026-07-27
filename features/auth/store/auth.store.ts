import { create } from 'zustand'

import type { AuthSession, AuthState, AuthUser } from '../types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Authentication Store
 * -----------------------------------------------------------------------------
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * - Store authenticated user
 * - Store current backend session
 * - Store authentication state
 * - Store UI loading state
 *
 * Does NOT store
 * -----------------------------------------------------------------------------
 * - Access Token
 * - Refresh Token
 *
 * Tokens are managed exclusively by the API Client.
 * -----------------------------------------------------------------------------
 */

interface AuthStore extends AuthState {
  /**
   * Login using a newly created session.
   */
  login(session: AuthSession): void

  /**
   * Restore an existing authenticated session.
   *
   * Used during:
   * - Application startup
   * - Silent refresh
   */
  restore(session: AuthSession): void

  /**
   * Update authenticated user.
   *
   * Used when:
   * - Profile updated
   * - Profile image uploaded
   * - Profile image removed
   */
  updateUser(user: AuthUser): void

  /**
   * Logout current user.
   */
  logout(): void

  /**
   * Update initialization state.
   */
  setInitializing(isInitializing: boolean): void

  /**
   * Update loading state.
   */
  setLoading(isLoading: boolean): void

  /**
   * Reset the authentication store.
   */
  reset(): void
}

const initialState: AuthState = {
  user: null,

  session: null,

  isAuthenticated: false,

  isInitializing: true,

  isLoading: false,
}

export const useAuthStore = create<AuthStore>((set) => ({
  ...initialState,

  login: (authSession) =>
    set({
      user: authSession.user,
      session: authSession.session,
      isAuthenticated: true,
      isLoading: false,
    }),

  restore: (authSession) =>
    set({
      user: authSession.user,
      session: authSession.session,
      isAuthenticated: true,
      isInitializing: false,
    }),

  /**
   * ---------------------------------------------------------------------------
   * Update Authenticated User
   * ---------------------------------------------------------------------------
   */
  updateUser: (user) =>
    set((state) => ({
      user,
      session: state.session,
    })),

  logout: () =>
    set({
      ...initialState,
      isInitializing: false,
    }),

  setInitializing: (isInitializing) =>
    set({
      isInitializing,
    }),

  setLoading: (isLoading) =>
    set({
      isLoading,
    }),

  reset: () =>
    set({
      ...initialState,
    }),
}))
