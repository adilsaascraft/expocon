import { HomeNavbar } from '@/components/layout/header/home-navbar'

export default function Home() {
  return (
    <>
      <HomeNavbar />

      <main className="bg-primary-dark text-foreground">
        <section className="page-container flex min-h-[calc(100vh-4rem)] items-center justify-center">
          <div className="max-w-2xl text-center">
            <span className="mb-4 inline-flex rounded-full px-4 py-1 text-sm font-medium text-background">
              Expocon Portal
            </span>

            <h1 className="text-background mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Welcome to Expocon
            </h1>

            <p className="mx-auto max-w-xl text-lg text-muted-foreground">
              A secure portal for administrators and staff to manage conferences,
              exhibitors, companies, and platform operations.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}
