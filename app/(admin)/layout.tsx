import { AppHeader } from '@/components/layout/header/app-header'
import AdminSidebar from '@/components/layout/sidebar/admin-sidebar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-primary-dark text-background">
      {/* Header */}
      <div className="sticky top-0 z-50">
        <AppHeader />
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside
          className="fixed left-0 top-14 z-30 hidden border-r bg-primary-dark lg:block"
          style={{
            width: 256,
            height: 'calc(100vh - 56px)',
          }}
        >
          <AdminSidebar/>
        </aside>

        {/* Page Content */}
        <main className="min-w-0 flex-1 overflow-x-hidden lg:ml-[256px]">
          <div className="p-4">{children}</div>
        </main>
      </div>
    </div>
  )
}
