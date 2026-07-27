'use client'

import Link from 'next/link'

import { ROUTES } from '@/config/route'
import { Button } from '@/components/ui/button'

import { Logo } from './logo'

export function HomeNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-secondary-dark">
      <div className="container flex h-16 items-center justify-between">
        <Logo />

        <Link href={ROUTES.auth.login}>
          <Button className="h-10 bg-accent-purple text-white hover:bg-accent-purple-hover">
            Sign In
          </Button>
        </Link>
      </div>
    </header>
  )
}
