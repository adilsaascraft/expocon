import type { UserRole } from '@/features/auth/types/auth.types'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon Routes
 * -----------------------------------------------------------------------------
 *
 * Centralized application routing.
 *
 * Responsibilities:
 * - Route paths
 * - Dashboard routes
 * - Route builders
 * - Route helpers
 * - Authentication helpers
 * -----------------------------------------------------------------------------
 */

/* -------------------------------------------------------------------------- */
/* Route Definitions                                                           */
/* -------------------------------------------------------------------------- */

export const ROUTES = {
  public: {
    home: '/',

    conferences: '/conferences',

    exhibitions: '/exhibitions',

    venues: '/venues',

    organizers: '/organizers',

    suppliers: '/suppliers',
  },

  auth: {
    login: '/login',
    signup: '/signup',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    setPassword: '/set-password',
    acceptInvitation: '/accept-invitation',
  },

  dashboard: {
    user: '/',

    staff: '/staff/dashboard',

    partner: '/partner/dashboard',

    admin: '/admin/dashboard',
  },

  staff: {
    dashboard: '/staff/dashboard',

    conferences: '/staff/conferences',

    exhibitions: '/staff/exhibitions',

    venues: '/staff/venues',

    organizers: '/staff/organizers',

    suppliers: '/staff/suppliers',
  },

  partner: {
    dashboard: '/partner/dashboard',

    profile: '/partner/profile',

    conferences: '/partner/conferences',

    exhibitions: '/partner/exhibitions',
  },

  admin: {
    dashboard: '/admin/dashboard',

    staff: '/admin/staff',

    users: '/admin/users',

    partners: '/admin/partners',

    conferences: '/admin/conferences',

    exhibitions: '/admin/exhibitions',

    venues: '/admin/venues',

    organizers: '/admin/organizers',

    suppliers: '/admin/suppliers',

    settings: '/admin/settings',
  },
} as const

/* -------------------------------------------------------------------------- */
/* Protected Routes                                                            */
/* -------------------------------------------------------------------------- */

export const PROTECTED_ROUTES = [
  ROUTES.public.conferences,

  ROUTES.public.exhibitions,

  ROUTES.public.venues,

  ROUTES.public.organizers,

  ROUTES.public.suppliers,
] as const

/* -------------------------------------------------------------------------- */
/* Dynamic Route Builders                                                      */
/* -------------------------------------------------------------------------- */

export const RouteBuilder = {
  conference: (id: string) => `${ROUTES.public.conferences}/${id}`,

  exhibition: (id: string) => `${ROUTES.public.exhibitions}/${id}`,

  venue: (id: string) => `${ROUTES.public.venues}/${id}`,

  organizer: (id: string) => `${ROUTES.public.organizers}/${id}`,

  supplier: (id: string) => `${ROUTES.public.suppliers}/${id}`,

  staffConference: (id: string) => `${ROUTES.staff.conferences}/${id}`,

  partnerConference: (id: string) => `${ROUTES.partner.conferences}/${id}`,

  adminConference: (id: string) => `${ROUTES.admin.conferences}/${id}`,
} as const

/* -------------------------------------------------------------------------- */
/* Dashboard Helper                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns the default landing page for a user role.
 */
export function getDashboardRoute(role: UserRole): string {
  switch (role) {
    case 'admin':
      return ROUTES.dashboard.admin

    case 'partner':
      return ROUTES.dashboard.partner

    case 'staff':
      return ROUTES.dashboard.staff

    default:
      return ROUTES.dashboard.user
  }
}

/* -------------------------------------------------------------------------- */
/* Route Helpers                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if the route requires authentication.
 */
export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route))
}

/**
 * Returns true if the current route is the login page.
 */
export function isLoginRoute(pathname: string): boolean {
  return pathname === ROUTES.auth.login
}

/**
 * Returns true if the current route belongs to the admin area.
 */
export function isAdminRoute(pathname: string): boolean {
  return pathname.startsWith('/admin')
}

/**
 * Returns true if the current route belongs to the partner area.
 */
export function isPartnerRoute(pathname: string): boolean {
  return pathname.startsWith('/partner')
}

/**
 * Returns true if the current route belongs to the staff area.
 */
export function isStaffRoute(pathname: string): boolean {
  return pathname.startsWith('/staff')
}
