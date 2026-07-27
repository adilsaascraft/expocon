import { Users, LucideIcon, LayoutDashboard } from 'lucide-react'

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
    baseUrl: 'staff/dashboard',
    subtabs: [],
  },

  {
    name: 'Company',
    icon: Users,
    baseUrl: 'staff/company',
    subtabs: [{ name: 'Add Company', icon: Users }],
  },
  {
    name: 'Conference',
    icon: Users,
    baseUrl: 'staff/conference',
    subtabs: [{ name: 'Add Conference', icon: Users }],
  },
  {
    name: 'Venue',
    icon: Users,
    baseUrl: 'staff/venue',
    subtabs: [{ name: 'Add Venue', icon: Users }],
  },
  {
    name: 'Exhibition',
    icon: Users,
    baseUrl: 'staff/exhibition',
    subtabs: [{ name: 'Add Exhibition', icon: Users }],
  },
  {
    name: 'Association',
    icon: Users,
    baseUrl: 'staff/association',
    subtabs: [{ name: 'Add Association', icon: Users }],
  },
]

export default sideTabs