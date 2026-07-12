import { VerifyEmailPage } from '@/features/auth/components/verify-email-page'

interface VerifyEmailProps {
  params: Promise<{
    token: string
  }>
}

export default async function Page({ params }: VerifyEmailProps) {
  const { token } = await params

  return <VerifyEmailPage token={token} />
}
