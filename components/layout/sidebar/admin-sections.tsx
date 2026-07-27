import {
  Users,
  LayoutDashboard,
  LucideIcon,
  Building,
} from 'lucide-react'

export interface SideTab {
  name: string
  icon: LucideIcon
  baseUrl: string
  subtabs: { name: string; icon: LucideIcon }[]
}

const sideTabs: SideTab[] = [
  {
    name: 'Dashboard',
    icon: LayoutDashboard,
    baseUrl: 'admin/dashboard',
    subtabs: [],
  },

  {
    name: 'Users',
    icon: Users,
    baseUrl: 'admin/users',
    subtabs: [
      { name: 'Add Staff', icon: Users },
      { name: 'Add Partner', icon: Users },
      { name: 'All Users', icon: Users },
    ],
  },

  {
    name: 'Company',
    icon: Building,
    baseUrl: 'admin/company',
    subtabs: [
      { name: 'Company Type', icon: Users },
      { name: 'Add Company', icon: Users },
    ],
  },
  {
    name: 'Association',
    icon: Building,
    baseUrl: 'admin/association',
    subtabs: [
      { name: 'Association Type', icon: Users },
      { name: 'Add Association', icon: Users },
    ],
  },
  {
    name: 'Exhibition',
    icon: Building,
    baseUrl: 'admin/exhibition',
    subtabs: [
      { name: 'Exhibition Type', icon: Users },
      { name: 'Add Exhibition', icon: Users },
    ],
  },
  {
    name: 'Conference',
    icon: Building,
    baseUrl: 'admin/conference',
    subtabs: [
      { name: 'Conference Type', icon: Users },
      { name: 'Conference Segment', icon: Users },
      { name: 'Add Conference', icon: Users },
    ],
  },
  {
    name: 'Venue',
    icon: Building,
    baseUrl: 'admin/venue',
    subtabs: [
      { name: 'State', icon: Users },
      { name: 'Add Venue', icon: Users },
    ],
  },
  {
    name: 'Event',
    icon: Building,
    baseUrl: 'admin/event',
    subtabs: [
      { name: 'Event Type', icon: Users },
      { name: 'Entry Type', icon: Users },
    ],
  },
  {
    name: 'Job',
    icon: Building,
    baseUrl: 'admin/job',
    subtabs: [
      { name: 'Job Type', icon: Users },
      { name: 'Add Job', icon: Users },
    ],
  },
  {
    name: 'Communication',
    icon: Building,
    baseUrl: 'admin/communication',
    subtabs: [{ name: 'Add Key Contact', icon: Users }],
  },
  {
    name: 'Advertisement',
    icon: Building,
    baseUrl: 'admin/advertisement',
    subtabs: [
      { name: 'Advertisement Location', icon: Users },
      { name: 'Add Advertisement', icon: Users },
    ],
  },
  {
    name: 'Miscellaneous',
    icon: Building,
    baseUrl: 'admin/miscellaneous',
    subtabs: [{ name: 'Interested As', icon: Users }],
  },
]

export default sideTabs
