'use client'

import Link from 'next/link'
import { colors } from '@/styles/colors'

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: colors.background.dark,
        borderTop: `1px solid ${colors.border.DEFAULT}`,
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 md:flex-row">
        <p className="text-sm" style={{ color: colors.neutral[400] }}>
          © 2024–{new Date().getFullYear()} ExpoCon. All rights reserved.
        </p>

        <nav className="flex items-center gap-6">
          <Link
            href="/policy"
            className="text-sm transition-colors duration-200"
            style={{ color: colors.neutral[400] }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = colors.accent.purple)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = colors.neutral[400])
            }
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="text-sm transition-colors duration-200"
            style={{ color: colors.neutral[400] }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = colors.accent.purple)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = colors.neutral[400])
            }
          >
            Terms of Service
          </Link>

          <Link
            href="/cookies"
            className="text-sm transition-colors duration-200"
            style={{ color: colors.neutral[400] }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = colors.accent.purple)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = colors.neutral[400])
            }
          >
            Cookie Policy
          </Link>
        </nav>
      </div>
    </footer>
  )
}
