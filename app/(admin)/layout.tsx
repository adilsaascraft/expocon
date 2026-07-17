import { AuthenticatedHeader } from '@/components/layout/header/authenticated-header'
import AdminSidebar  from '@/components/layout/sidebar/admin-sidebar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-primary-dark text-background">
      <AuthenticatedHeader />

      <div className="flex">
        <AdminSidebar />

        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  )
}
