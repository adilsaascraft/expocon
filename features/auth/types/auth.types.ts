/**
 * -----------------------------------------------------------------------------
 * ExpoCon Authentication Types
 * -----------------------------------------------------------------------------
 *
 * Shared authentication contracts used across the authentication feature.
 * -----------------------------------------------------------------------------
 */

/* -------------------------------------------------------------------------- */
/* User Roles                                                                  */
/* -------------------------------------------------------------------------- */

export const UserRole = {
  USER: 'user',
  PARTNER: 'partner',
  STAFF: 'staff',
  ADMIN: 'admin',
} as const

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

/* -------------------------------------------------------------------------- */
/* User Status                                                                 */
/* -------------------------------------------------------------------------- */

export const UserStatus = {
  ACTIVE: 'active',
  PENDING: 'pending',
  BLOCKED: 'blocked',
} as const

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus]




/* -------------------------------------------------------------------------- */
/* Login Request                                                               */
/* -------------------------------------------------------------------------- */

export interface LoginRequest {
  email: string
  password: string
}

/* -------------------------------------------------------------------------- */
/* Authenticated User                                                          */
/* -------------------------------------------------------------------------- */

export interface AuthUser {
  _id: string
  id: string

  fullName: string
  username: string | null

  email: string
  mobile: string | null

  profileImage: string | null

  role: UserRole
  status: UserStatus

  language: string
  timezone: string

  isEmailVerified: boolean
  isTwoFactorEnabled: boolean

  failedLoginAttempts: number
  loginCount: number

  isLocked: boolean
  lockUntil: string | null

  lastLoginAt: string | null
  passwordChangedAt: string | null

  createdBy: string | null
  updatedBy: string | null

  isDeleted: boolean
  deletedAt: string | null

  createdAt: string
  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* User Session                                                                */
/* -------------------------------------------------------------------------- */

export interface UserSession {
  _id: string

  sessionId: string

  user: string

  deviceId: string | null
  deviceName: string | null

  browser: string | null
  operatingSystem: string | null
  platform: string | null

  appVersion: string | null

  ipAddress: string | null
  location: string | null

  isActive: boolean

  expiresAt: string
  loggedOutAt: string | null

  lastActivityAt: string

  createdAt: string
  updatedAt: string
}

/* -------------------------------------------------------------------------- */
/* Auth Session                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Returned by:
 *
 * POST /api/auth/login
 * POST /api/auth/refresh-token
 */
export interface AuthSession {
  accessToken: string

  user: AuthUser

  session: UserSession
}

/* -------------------------------------------------------------------------- */
/* Authentication State                                                        */
/* -------------------------------------------------------------------------- */

export interface AuthState {
  /**
   * Currently authenticated user.
   */
  user: AuthUser | null

  /**
   * Current active backend session.
   */
  session: UserSession | null

  /**
   * Whether the user is authenticated.
   */
  isAuthenticated: boolean

  /**
   * True while restoring authentication
   * during application startup.
   */
  isInitializing: boolean

  /**
   * UI loading state for authentication actions.
   */
  isLoading: boolean
}




export interface ForgotPasswordRequest {
  email: string
}

export interface ForgotPasswordResponse {
  success: boolean
  message: string
  data: null
}


export interface ResetPasswordRequest {
  password: string
}

export interface ResetPasswordFormValues {
  password: string
  confirmPassword: string
}

export interface ResetPasswordResponse {
  success: boolean
  message: string
  data: null
}




/**
 * -----------------------------------------------------------------------------
 * Register User
 * -----------------------------------------------------------------------------
 */

export interface RegisterRequest {
  fullName: string
  email: string
  password: string
}

export interface RegisterFormValues {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

export interface RegisteredUser {
  id: string
  fullName: string
  email: string
  role: 'user'
  status: 'pending'
}

export interface RegisterResponse {
  success: boolean
  message: string
  data: RegisteredUser
}


/**
 * -----------------------------------------------------------------------------
 * Verify Email
 * -----------------------------------------------------------------------------
 */

export interface VerifyEmailResponse {
  success: boolean
  message: string
  data: null
}



/**
 * -----------------------------------------------------------------------------
 * Logout
 * -----------------------------------------------------------------------------
 */

export interface LogoutResponse {
  success: boolean
  message: string
  data: null
}


