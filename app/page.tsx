import { AppHeader } from '@/components/layout/header/app-header'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <AppHeader />
      <main className="bg-primary-dark text-foreground">
        <section className="page-container flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
          <div className="surface surface-elevated card-hover w-full max-w-4xl p-10">
            <div className="flex flex-col items-center gap-10 text-center">
              <Image
                src="/next.svg"
                alt="Next.js Logo"
                width={140}
                height={32}
                priority
                className="dark:invert"
              />

              <div className="space-y-4">
                <span className="inline-flex rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                  Expocon Design System
                </span>

                <h1 className="text-balance text-5xl font-bold">
                  Enterprise Design System is Working 🎉
                </h1>

                <p className="text-pretty mx-auto max-w-2xl text-lg text-muted-foreground">
                  This page is using the custom design tokens built for Expocon
                  with Tailwind CSS v4 and shadcn/ui.
                </p>
              </div>

              <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-lg bg-primary p-4 text-primary-foreground shadow-card">
                  Primary
                </div>

                <div className="rounded-lg bg-success p-4 text-success-foreground">
                  Success
                </div>

                <div className="rounded-lg bg-warning p-4 text-warning-foreground">
                  Warning
                </div>

                <div className="rounded-lg bg-destructive p-4 text-destructive-foreground">
                  Danger
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <span className="rounded-full bg-status-approved px-4 py-2 text-sm text-white">
                  Approved
                </span>

                <span className="rounded-full bg-status-pending px-4 py-2 text-sm">
                  Pending
                </span>

                <span className="rounded-full bg-status-review px-4 py-2 text-sm text-white">
                  Review
                </span>

                <span className="rounded-full bg-status-rejected px-4 py-2 text-sm text-white">
                  Rejected
                </span>
              </div>

              <div className="flex gap-4">
                <button className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-default">
                  Primary Button
                </button>

                <button className="rounded-lg border border-border bg-card px-6 py-3 font-medium transition-default hover:bg-muted">
                  Secondary Button
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
