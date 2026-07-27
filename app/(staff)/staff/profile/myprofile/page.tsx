'use client'

import { motion } from 'framer-motion'

import { AccountInformationCard } from '@/features/profile/components/account-information-card'

import { ChangePasswordCard } from '@/features/profile/components/change-password-card'

import { PersonalInformationCard } from '@/features/profile/components/personal-information-card'

import { ProfileImageCard } from '@/features/profile/components/profile-image-card'

import { useAuthStore } from '@/features/auth/store/auth.store'

import { fadeUp } from '@/styles/animations'

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user)
  if (!user) {
    return null
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="w-full space-y-3"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Header                                                             */}
      {/* ------------------------------------------------------------------ */}

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>

        <p className="mt-2 text-muted-foreground">
          Manage your personal information, profile photo and account security.
        </p>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Top Section                                                        */}
      {/* ------------------------------------------------------------------ */}

      <div className="w-full">
        <ProfileImageCard />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Bottom Section                                                     */}
      {/* ------------------------------------------------------------------ */}

      <div className="grid gap-3 xl:grid-cols-3">
        <PersonalInformationCard />
        <AccountInformationCard profile={user} />

        <ChangePasswordCard />
      </div>
    </motion.div>
  )
}
