/**
 * ============================================================================
 * ExpoCon Design System
 * Motion Tokens
 * ============================================================================
 *
 * Shared Framer Motion animation tokens.
 *
 * Usage:
 *
 * <motion.div
 *   variants={fadeIn}
 *   initial="hidden"
 *   animate="visible"
 * />
 */

import type { Transition, Variants } from 'framer-motion'

/* ============================================================================
 * Duration Tokens
 * ========================================================================== */

export const duration = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
} as const

/* ============================================================================
 * Easing Tokens
 * ========================================================================== */

export const easing = {
  default: [0.4, 0, 0.2, 1],
  smooth: [0.25, 0.1, 0.25, 1],
  sharp: [0.4, 0, 0.6, 1],
  bounce: [0.34, 1.56, 0.64, 1],
} as const

/* ============================================================================
 * Transition Presets
 * ========================================================================== */

export const transitions = {
  default: {
    duration: duration.normal,
    ease: easing.default,
  } satisfies Transition,

  fast: {
    duration: duration.fast,
    ease: easing.default,
  } satisfies Transition,

  slow: {
    duration: duration.slow,
    ease: easing.default,
  } satisfies Transition,

  smooth: {
    duration: duration.normal,
    ease: easing.smooth,
  } satisfies Transition,

  bounce: {
    duration: 0.6,
    ease: easing.bounce,
  } satisfies Transition,
}

/* ============================================================================
 * Spring Presets
 * ========================================================================== */

export const springs = {
  default: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
  } satisfies Transition,

  soft: {
    type: 'spring',
    stiffness: 180,
    damping: 22,
  } satisfies Transition,

  snappy: {
    type: 'spring',
    stiffness: 420,
    damping: 28,
  } satisfies Transition,

  modal: {
    type: 'spring',
    stiffness: 260,
    damping: 24,
  } satisfies Transition,
}

/* ============================================================================
 * Hover Effects
 * ========================================================================== */

export const hover = {
  card: {
    y: -4,
    transition: transitions.default,
  },

  button: {
    scale: 1.03,
    transition: transitions.fast,
  },

  image: {
    scale: 1.04,
    transition: transitions.smooth,
  },

  icon: {
    rotate: 8,
    transition: transitions.fast,
  },
} as const

/* ============================================================================
 * Tap Effects
 * ========================================================================== */

export const tap = {
  button: {
    scale: 0.97,
  },

  icon: {
    scale: 0.9,
  },
} as const

/* ============================================================================
 * Reusable Variants
 * ========================================================================== */

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: transitions.default,
  },
}

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.default,
  },
}

export const fadeDown: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.default,
  },
}

export const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.default,
  },
}

export const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.default,
  },
}

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: springs.soft,
  },
}

export const popIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: springs.default,
  },
}

/* ============================================================================
 * Stagger
 * ========================================================================== */

export const stagger = {
  container: {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  } satisfies Variants,

  fast: {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  } satisfies Variants,
}
