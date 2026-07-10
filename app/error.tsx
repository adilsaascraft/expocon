'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'

import { ErrorState } from '@/components/common/error-state'

interface ErrorPageProps {
  error: Error & {
    digest?: string
  }

  reset: () => void
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <motion.main
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.25,
      }}
    >
      <ErrorState
        error={error}
        retry={reset}
        title="Oops! Something went wrong"
        description="We couldn't complete your request. Please try again."
      />
    </motion.main>
  )
}
