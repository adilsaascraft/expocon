import {
  Home,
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
    name: 'Home',
    icon: Home,
    baseUrl: '',
    subtabs: [],
  },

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
      { name: 'All Users', icon: Users },
    ],
  },

  {
    name: 'Types',
    icon: Building,
    baseUrl: 'admin/types',
    subtabs: [
      { name: 'Company Type', icon: Users },
      { name: 'Association Type', icon: Users },
    ],
  },
]

export default sideTabs
