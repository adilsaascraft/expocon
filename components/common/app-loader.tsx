'use client'
import { Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

import { colors } from '@/styles/colors'

/**
 * -----------------------------------------------------------------------------
 * ExpoCon App Loader
 * -----------------------------------------------------------------------------
 *
 * Used while the application is bootstrapping.
 *
 * Examples:
 * - Authentication initialization
 * - Remote configuration
 * - Feature flags
 * -----------------------------------------------------------------------------
 */

interface AppLoaderProps {
  title?: string
  description?: string
}

export function AppLoader({
  title = 'Loading...',
  description = 'Preparing your workspace...',
}: AppLoaderProps) {

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        backgroundColor: colors.background.dark,
      }}
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.4,
          }}
        >
        </motion.div>

        <motion.div
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <Loader2
            className="animate-spin"
            size={28}
            color={colors.text.primary}
          />
        </motion.div>

        <div className="space-y-2 text-center">
          <h2
            className="text-lg font-semibold"
            style={{ color: colors.text.inverse }}
          >
            {title}
          </h2>

          <p className="text-sm" style={{ color: colors.text.muted }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
