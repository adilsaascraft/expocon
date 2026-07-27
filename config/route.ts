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

    company: '/staff/company/add-company',

    conference: '/staff/conference/add-conference',

    venue: '/staff/venue/add-venue',

    exhibition: '/staff/exhibition/add-exhibition',

    association: '/staff/association/add-association',
  },

  partner: {
    dashboard: '/partner/dashboard',

    profile: '/partner/profile',

    conferences: '/partner/conferences',

    exhibitions: '/partner/exhibitions',
  },

  admin: {
    dashboard: '/admin/dashboard',

    profile: '/admin/profile/myprofile',

    users: {
      staff: '/admin/users/add-staff',
      partners: '/admin/users/add-partner',
      users: '/admin/users/all-users',
    },

    company: {
      type: '/admin/company/company-type',
      add: '/admin/company/add-company',
    },

    association: {
      type: '/admin/association/association-type',
      add: '/admin/association/add-association',
    },

    conference: {
      type: '/admin/conference/conference-type',
      segment: '/admin/conference/conference-segment',
      add: '/admin/conference/add-conference',
    },

    exhibition: {
      type: '/admin/exhibition/exhibition-type',
      add: '/admin/exhibition/add-exhibition',
    },

    venue: {
      state: '/admin/venue/state',
      add: '/admin/venue/add-venue',
    },

    event: {
      type: '/admin/event/event-type',
      entryType: '/admin/event/entry-type',
    },

    job: {
      type: '/admin/job/job-type',
      add: '/admin/job/add-job',
    },

    communication: {
      add: '/admin/communication/add-communication',
    },

    advertisement: {
      location: '/admin/advertisement/advertisement-location',
      add: '/admin/advertisement/add-advertisement',
    },

    miscellaneous: {
      interestedAs: '/admin/miscellaneous/interested-as',
    },

    settings: '/admin/settings',
  },
}

/* -------------------------------------------------------------------------- */
/* Dashboard Helper                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns the default dashboard route for a user role.
 */
export function getDashboardRoute(role: UserRole): string {
  const dashboardRoutes: Record<UserRole, string> = {
    admin: ROUTES.admin.dashboard,
    staff: ROUTES.staff.dashboard,
    partner: ROUTES.partner.dashboard,
  }

  return dashboardRoutes[role]
}
