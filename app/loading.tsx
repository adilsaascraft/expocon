'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export default function GlobalLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center">
        {/* Logo */}

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
        >
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Image
              src="/logo.png"
              alt="ExpoCon"
              width={180}
              height={60}
              priority
              className="h-auto w-auto"
            />
          </motion.div>
        </motion.div>

        {/* Spinner */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.25,
          }}
          className="mt-10"
        >
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
        </motion.div>

        {/* Loading Text */}

        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
            duration: 0.4,
          }}
          className="mt-6 text-center"
        >
          <h2 className="text-lg font-semibold">Loading ExpoCon</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Preparing your experience...
          </p>
        </motion.div>
      </div>
    </main>
  )
}
