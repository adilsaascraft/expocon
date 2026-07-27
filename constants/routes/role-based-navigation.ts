import {
  Building2,
  CalendarRange,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
  FolderKanban,
} from 'lucide-react'

import { ROUTES } from '@/config/route'
import type { UserRole } from '@/features/auth/types/auth.types'

export interface NavigationItem {
  label: string
  href: string
  icon: React.ComponentType<{
    className?: string
  }>
}

export interface NavigationGroup {
  title: string
  icon: React.ComponentType<{
    className?: string
  }>
  items: NavigationItem[]
}

export const ROLE_NAVIGATION: Record<UserRole, NavigationGroup[]> = {
  staff: [
    {
      title: 'Overview',
      icon: LayoutDashboard,
      items: [
        {
          label: 'Dashboard',
          href: ROUTES.staff.dashboard,
          icon: LayoutDashboard,
        },
      ],
    },

    {
      title: 'Directory',
      icon: FolderKanban,
      items: [
        {
          label: 'Conferences',
          href: ROUTES.staff.conference,
          icon: CalendarRange,
        },
        {
          label: 'Exhibitions',
          href: ROUTES.staff.exhibition,
          icon: Building2,
        },
        {
          label: 'Venues',
          href: ROUTES.staff.venue,
          icon: Building2,
        },
        {
          label: 'Company',
          href: ROUTES.staff.company,
          icon: Users,
        },
        {
          label: 'Association',
          href: ROUTES.staff.association,
          icon: ShieldCheck,
        },
      ],
    },
  ],

  partner: [
    {
      title: 'Overview',
      icon: LayoutDashboard,
      items: [
        {
          label: 'Dashboard',
          href: ROUTES.partner.dashboard,
          icon: LayoutDashboard,
        },
        {
          label: 'Profile',
          href: ROUTES.partner.profile,
          icon: Users,
        },
      ],
    },

    {
      title: 'Events',
      icon: CalendarRange,
      items: [
        {
          label: 'Conferences',
          href: ROUTES.partner.conferences,
          icon: CalendarRange,
        },
        {
          label: 'Exhibitions',
          href: ROUTES.partner.exhibitions,
          icon: Building2,
        },
      ],
    },
  ],

  admin: [
    {
      title: 'Overview',
      icon: LayoutDashboard,
      items: [
        {
          label: 'Dashboard',
          href: ROUTES.admin.dashboard,
          icon: LayoutDashboard,
        },
      ],
    },

    {
      title: 'User Management',
      icon: Users,
      items: [
        {
          label: 'Staff',
          href: ROUTES.admin.users.staff,
          icon: Users,
        },
        {
          label: 'Partners',
          href: ROUTES.admin.users.partners,
          icon: ShieldCheck,
        },
        {
          label: 'Users',
          href: ROUTES.admin.users.users,
          icon: Users,
        },
      ],
    },

    {
      title: 'Company',
      icon: Building2,
      items: [
        {
          label: 'Company Types',
          href: ROUTES.admin.company.type,
          icon: Building2,
        },
        {
          label: 'Companies',
          href: ROUTES.admin.company.add,
          icon: Building2,
        },
      ],
    },

    {
      title: 'Association',
      icon: Building2,
      items: [
        {
          label: 'Association Types',
          href: ROUTES.admin.association.type,
          icon: Building2,
        },
        {
          label: 'Associations',
          href: ROUTES.admin.association.add,
          icon: Building2,
        },
      ],
    },

    {
      title: 'Conference',
      icon: CalendarRange,
      items: [
        {
          label: 'Conference Types',
          href: ROUTES.admin.conference.type,
          icon: CalendarRange,
        },
        {
          label: 'Conference Segments',
          href: ROUTES.admin.conference.segment,
          icon: CalendarRange,
        },
        {
          label: 'Conferences',
          href: ROUTES.admin.conference.add,
          icon: CalendarRange,
        },
      ],
    },

    {
      title: 'Exhibition',
      icon: Building2,
      items: [
        {
          label: 'Exhibition Types',
          href: ROUTES.admin.exhibition.type,
          icon: Building2,
        },
        {
          label: 'Exhibitions',
          href: ROUTES.admin.exhibition.add,
          icon: Building2,
        },
      ],
    },

    {
      title: 'Venue',
      icon: Building2,
      items: [
        {
          label: 'States',
          href: ROUTES.admin.venue.state,
          icon: Building2,
        },
        {
          label: 'Venues',
          href: ROUTES.admin.venue.add,
          icon: Building2,
        },
      ],
    },

    {
      title: 'Event',
      icon: CalendarRange,
      items: [
        {
          label: 'Event Types',
          href: ROUTES.admin.event.type,
          icon: CalendarRange,
        },
        {
          label: 'Entry Types',
          href: ROUTES.admin.event.entryType,
          icon: CalendarRange,
        },
      ],
    },

    {
      title: 'Job',
      icon: Users,
      items: [
        {
          label: 'Job Types',
          href: ROUTES.admin.job.type,
          icon: Users,
        },
        {
          label: 'Jobs',
          href: ROUTES.admin.job.add,
          icon: Users,
        },
      ],
    },

    {
      title: 'Communication',
      icon: Users,
      items: [
        {
          label: 'Communications',
          href: ROUTES.admin.communication.add,
          icon: Users,
        },
      ],
    },

    {
      title: 'Advertisement',
      icon: Building2,
      items: [
        {
          label: 'Advertisement Locations',
          href: ROUTES.admin.advertisement.location,
          icon: Building2,
        },
        {
          label: 'Advertisements',
          href: ROUTES.admin.advertisement.add,
          icon: Building2,
        },
      ],
    },

    {
      title: 'Miscellaneous',
      icon: FolderKanban,
      items: [
        {
          label: 'Interested As',
          href: ROUTES.admin.miscellaneous.interestedAs,
          icon: FolderKanban,
        },
      ],
    },

    {
      title: 'System',
      icon: Settings,
      items: [
        {
          label: 'Settings',
          href: ROUTES.admin.settings,
          icon: Settings,
        },
      ],
    },
  ],
}

