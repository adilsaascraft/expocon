import { api, ApiSuccessResponse } from '@/lib/api'
import type { AuthSession, LoginRequest, LogoutResponse, VerifyEmailResponse } from '../types/auth.types'
import type { ApiResponse } from '@/types/api.types'
import type { ForgotPasswordRequest, ForgotPasswordResponse} from '../types/auth.types'
import type {ResetPasswordRequest} from '../types/auth.types'
import type { RegisterRequest, RegisterResponse } from '../types/auth.types'
/**
 * -----------------------------------------------------------------------------
 * ExpoCon Authentication Service
 * -----------------------------------------------------------------------------
 *
 * Responsible only for communicating with the backend.
 *
 * Responsibilities:
 * - Call authentication endpoints
 * - Return typed API responses
 *
 * Does NOT:
 * - Store tokens
 * - Update Zustand
 * - Navigate
 * - Show notifications
 * -----------------------------------------------------------------------------
 */

export const authService = {
  /* ------------------------------------------------------------------------ */
  /* Session                                                                   */
  /* ------------------------------------------------------------------------ */

  /**
   * Login
   */
  async login(payload: LoginRequest): Promise<ApiResponse<AuthSession>> {
    const response = await api.post<ApiResponse<AuthSession>>(
      '/api/auth/login',
      payload,
      {
        credentials: 'include',
        skipAuth: true,
      },
    )

    return response.data
  },

  /**
   * Refresh Authentication Session
   */
  async refreshToken(): Promise<ApiResponse<AuthSession>> {
    const response = await api.post<ApiResponse<AuthSession>>(
      '/api/auth/refresh-token',
      undefined,
      {
        credentials: 'include',
        skipAuth: true,
      },
    )

    return response.data
  },

  

  /* ------------------------------------------------------------------------ */
  /* Password                                                                  */
  /* ------------------------------------------------------------------------ */

  /**
   * Forgot Password
   */
  async forgotPassword(
    payload: ForgotPasswordRequest,
  ): Promise<ApiSuccessResponse<ForgotPasswordResponse>> {
    return api.post<ForgotPasswordResponse>(
      '/api/auth/forgot-password',
      payload,
      {
        skipAuth: true,
      },
    )
  },

  /**
   * Reset Password
   */
  async resetPassword(
    token: string,
    payload: ResetPasswordRequest,
  ): Promise<ApiResponse<null>> {
    const response = await api.post<ApiResponse<null>>(
      `/api/auth/reset-password/${token}`,
      payload,
      {
        skipAuth: true,
      },
    )

    return response.data
  },
  /* ------------------------------------------------------------------------ */
  /* Email                                                                     */
  /* ------------------------------------------------------------------------ */

  /**
   * Resend Verification Email
   */
  async resendVerificationEmail(email: string): Promise<ApiResponse<null>> {
    const response = await api.post<ApiResponse<null>>(
      '/api/auth/resend-verification-email',
      { email },
      {
        skipAuth: true,
      },
    )

    return response.data
  },

  /**
   * -----------------------------------------------------------------------------
   * Register User
   * -----------------------------------------------------------------------------
   */

  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    const response = await api.post<RegisterResponse>(
      '/api/auth/register/user',
      payload,
      {
        skipAuth: true,
      },
    )

    return response.data
  },

  /**
   * -----------------------------------------------------------------------------
   * Verify Email
   * -----------------------------------------------------------------------------
   */

  async verifyEmail(token: string): Promise<VerifyEmailResponse> {
    const response = await api.get<VerifyEmailResponse>(
      `/api/auth/verify-email/${token}`,
      {
        skipAuth: true,
      },
    )

    return response.data
  },

  /**
   * -----------------------------------------------------------------------------
   * Logout
   * -----------------------------------------------------------------------------
   */

  async logout(): Promise<LogoutResponse> {
  const response = await api.post<LogoutResponse>(
    '/api/auth/logout',
    undefined,
    {
      skipTokenRefresh: true,
    },
  )

  return response.data
},


  /**
 * Verify a staff invitation token.
 */
acceptInvitation(token: string) {
  return api.get<void>(`/api/auth/accept-invitation/${token}`);
},

/**
 * Set password after accepting a staff invitation.
 */
setPassword(token: string, password: string) {
  return api.post<void>(`/api/auth/set-password/${token}`, {
    password,
  });
}
}






