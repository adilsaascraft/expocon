'use client'

import { Loader2, LogOut } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { useLogout } from '@/features/auth/hooks/use-logout'
import { useAuthStore } from '@/features/auth/store/auth.store'

import { Logo } from './logo'
import { ProfileAvatar } from './profile-avatar'

export function AuthenticatedHeader() {
  const { user } = useAuthStore()

  const { mutate: logout, isPending } = useLogout()

  return (
    <header className="sticky top-0 z-50 bg-secondary-dark">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}

        <Logo />

        {/* Right */}

        <div className="flex items-center gap-4">
          {user && (
            <>
              <div className="hidden text-right sm:block">
                <p className="font-medium leading-none text-background">
                  {user.fullName}
                </p>

                <p className="text-sm text-background">
                  {user.email}
                </p>
              </div>

              <ProfileAvatar src={user.profileImage} fullName={user.fullName} />
            </>
          )}

          <Button
            onClick={() => logout()}
            disabled={isPending}
            className="h-10 bg-accent-purple text-white hover:bg-accent-purple-hover"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging out...
              </>
            ) : (
              <>
                <LogOut className="h-4 w-4" />
                Logout
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
