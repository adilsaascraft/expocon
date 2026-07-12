'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { Home } from 'lucide-react'

import { Button } from '@/components/ui/button'

/* -------------------------------------------------------------------------- */
/* Animations */
/* -------------------------------------------------------------------------- */

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
}

const floating: Variants = {
  animate: {
    y: [0, -20, 0],

    transition: {
      repeat: Infinity,
      duration: 8,
      ease: 'easeInOut',
    },
  },
}

/* -------------------------------------------------------------------------- */
/* Space Objects */
/* -------------------------------------------------------------------------- */

const planets = [
  {
    name: 'Sun',
    size: 150,
    top: '15%',
    left: '10%',
    duration: 20,
  },

  {
    name: 'Mars',
    size: 45,
    top: '45%',
    left: '5%',
    duration: 18,
  },

  {
    name: 'Venus',
    size: 55,
    top: '70%',
    left: '85%',
    duration: 15,
  },
]

/* -------------------------------------------------------------------------- */
/* Component */
/* -------------------------------------------------------------------------- */

export default function NotFound() {

  const [missionComplete, setMissionComplete] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setMissionComplete(true)

      setTimeout(() => {
        setMissionComplete(false)
      }, 3000)
    }, 28000)

    return () => clearTimeout(timer)
  }, [missionComplete])


  const stars = useMemo(
    () =>
      Array.from(
        {
          length: 70,
        },
        (_, index) => ({
          id: index,
          size: Math.random() * 3 + 1,
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          duration: Math.random() * 5 + 3,
          delay: Math.random() * 3,
        }),
      ),
    [],
  )

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  })

  useEffect(() => {
    const move = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      })
    }

    window.addEventListener('mousemove', move)

    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-slate-950
        text-white
      "
    >
      {/* ---------------------------------------------------------------- */}
      {/* Mouse Spotlight */}
      {/* ---------------------------------------------------------------- */}

      <motion.div
        className="
          pointer-events-none
          fixed
          z-20
          h-[450px]
          w-[450px]
          rounded-full
          bg-cyan-400/10
          blur-[120px]
        "
        animate={{
          x: mousePosition.x - 225,
          y: mousePosition.y - 225,
        }}
        transition={{
          type: 'spring',
          stiffness: 80,
          damping: 30,
        }}
      />

      {/* ---------------------------------------------------------------- */}
      {/* Aurora Background */}
      {/* ---------------------------------------------------------------- */}

      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [-100, 100, -100],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="
            absolute
            -left-40
            top-20
            h-[550px]
            w-[550px]
            rounded-full
            bg-cyan-500/20
            blur-[150px]
          "
        />

        <motion.div
          animate={{
            x: [100, -120, 100],
            y: [50, -30, 50],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="
            absolute
            right-0
            top-0
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-600/20
            blur-[160px]
          "
        />

        <motion.div
          animate={{
            y: [-50, 50, -50],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
          }}
          className="
            absolute
            bottom-0
            left-1/2
            h-[450px]
            w-[450px]
            -translate-x-1/2
            rounded-full
            bg-indigo-500/20
            blur-[160px]
          "
        />
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Stars */}
      {/* ---------------------------------------------------------------- */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
        "
      >
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="
              absolute
              rounded-full
              bg-white
            "
            style={{
              width: star.size,
              height: star.size,
              top: star.top,
              left: star.left,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],

              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Constellation Lines */}
      {/* ---------------------------------------------------------------- */}

      <svg
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          opacity-20
        "
      >
        <line
          x1="10%"
          y1="25%"
          x2="25%"
          y2="40%"
          stroke="white"
          strokeWidth="1"
        />

        <line
          x1="25%"
          y1="40%"
          x2="38%"
          y2="20%"
          stroke="white"
          strokeWidth="1"
        />

        <line
          x1="70%"
          y1="20%"
          x2="85%"
          y2="35%"
          stroke="white"
          strokeWidth="1"
        />

        <circle cx="10%" cy="25%" r="3" fill="white" />

        <circle cx="25%" cy="40%" r="3" fill="white" />

        <circle cx="38%" cy="20%" r="3" fill="white" />
      </svg>

      {/* ---------------------------------------------------------------- */}
      {/* Grid */}
      {/* ---------------------------------------------------------------- */}

      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)]
          bg-[size:70px_70px]
        "
      />

      {/* ---------------------------------------------------------------- */}
      {/* Noise */}
      {/* ---------------------------------------------------------------- */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          [background-image:url('https://grainy-gradients.vercel.app/noise.svg')]
        "
      />

      {/* ---------------------------------------------------------------- */}
      {/* Basic Planets */}
      {/* ---------------------------------------------------------------- */}

      <div className="absolute inset-0 overflow-hidden">
        {planets.map((planet) => (
          <motion.div
            key={planet.name}
            className="absolute"
            style={{
              top: planet.top,
              left: planet.left,
            }}
            animate={{
              y: [0, -25, 0],
              x: [0, 15, 0],
            }}
            transition={{
              duration: planet.duration ?? 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* ================= SUN ================= */}

            {planet.name === 'Sun' && (
              <motion.div
                className="relative rounded-full"
                animate={{
                  rotate: 360,
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  rotate: {
                    duration: 45,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                  scale: {
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                style={{
                  width: planet.size,
                  height: planet.size,
                }}
              >
                <img
                  src="/planets/sun.webp"
                  alt="Sun"
                  className="
              h-full
              w-full
              rounded-full
              object-cover
            "
                />

                {/* Solar Corona */}

                <div
                  className="
              pointer-events-none
              absolute
              inset-[-35px]
              rounded-full
              bg-orange-400/30
              blur-3xl
            "
                />

                <div
                  className="
              pointer-events-none
              absolute
              inset-[-15px]
              rounded-full
              border
              border-orange-300/30
            "
                />
              </motion.div>
            )}

            {/* ================= MARS ================= */}

            {planet.name === 'Mars' && (
              <motion.div
                className="
            relative
            rounded-full
          "
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  width: planet.size,
                  height: planet.size,
                }}
              >
                <img
                  src="/planets/mars.webp"
                  alt="Mars"
                  className="
              h-full
              w-full
              rounded-full
              object-cover
              shadow-[0_0_45px_rgba(239,68,68,.8)]
            "
                />

                {/* Mars Atmosphere */}

                <div
                  className="
              pointer-events-none
              absolute
              inset-0
              rounded-full
              bg-gradient-to-tr
              from-red-950/50
              via-transparent
              to-orange-300/20
            "
                />
              </motion.div>
            )}

            {/* ================= VENUS ================= */}

            {planet.name === 'Venus' && (
              <motion.div
                className="
            relative
            rounded-full
          "
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  width: planet.size,
                  height: planet.size,
                }}
              >
                <img
                  src="/planets/venus.webp"
                  alt="Venus"
                  className="
              h-full
              w-full
              rounded-full
              object-cover
              shadow-[0_0_45px_rgba(251,146,60,.8)]
            "
                />

                {/* Venus Cloud Layer */}

                <div
                  className="
              pointer-events-none
              absolute
              inset-0
              rounded-full
              bg-gradient-to-tr
              from-yellow-900/40
              via-transparent
              to-yellow-200/30
            "
                />
              </motion.div>
            )}

            {/* ================= FALLBACK ================= */}

            {!['Sun', 'Mars', 'Venus'].includes(planet.name) && (
              <div
                className="
            relative
            rounded-full
            bg-blue-500
          "
                style={{
                  width: planet.size,
                  height: planet.size,
                }}
              />
            )}

            {/* Planet Name */}

            <span
              className="
          absolute
          -bottom-6
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          text-xs
          text-white/40
        "
            >
              {planet.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Earth + Moon System */}
      {/* ---------------------------------------------------------------- */}

      <motion.div
        className="
          absolute
          right-[7%]
          top-[22%]
          z-10
        "
        animate={{
          y: [0, -25, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="
            relative
            flex
            h-40
            w-40
            items-center
            justify-center
          "
        >
          {/* Moon Orbit Path */}

          <motion.div
            className="
    absolute
    inset-[-55px]
    rounded-full
    border
    border-white/10
  "
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Moon */}

            {/* Real Moon */}

            <motion.div
              className="
    absolute
    right-[-5px]
    top-1/2
    -translate-y-1/2
  "
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <div
                className="
      relative
      h-9
      w-9
      overflow-hidden
      rounded-full
      shadow-[0_0_25px_rgba(255,255,255,.6)]
    "
              >
                <img
                  src="/planets/moon.webp"
                  alt="Moon"
                  className="
        h-full
        w-full
        object-cover
      "
                />

                {/* Moon Lighting */}

                <div
                  className="
        pointer-events-none
        absolute
        inset-0
        rounded-full
        bg-gradient-to-tr
        from-black/50
        via-transparent
        to-white/30
      "
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Earth */}

          {/* Real Earth */}

          <motion.div
            className="
    relative
    h-36
    w-36
    overflow-hidden
    rounded-full
    shadow-[0_0_80px_rgba(59,130,246,.9)]
  "
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <img
              src="/planets/earth.webp"
              alt="Earth"
              className="
      h-full
      w-full
      object-cover
    "
            />

            {/* Atmosphere Glow */}

            <div
              className="
      pointer-events-none
      absolute
      inset-0
      rounded-full
      bg-gradient-to-tr
      from-blue-900/50
      via-transparent
      to-white/30
    "
            />
          </motion.div>

          {/* Earth Label */}

          <span
            className="
              absolute
              -bottom-10
              left-1/2
              -translate-x-1/2
              text-xs
              text-white/50
            "
          >
            Earth
          </span>

          <span
            className="
    absolute
    -right-12
    top-1/2
    text-[10px]
    text-white/40
  "
          >
            Moon
          </span>
        </div>
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Saturn */}
      {/* ---------------------------------------------------------------- */}

      <motion.div
        className="
    absolute
    left-[10%]
    bottom-[8%]
    z-10
  "
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <motion.div
          className="
      relative
      h-36
      w-36
      overflow-hidden
      rounded-full
      
    "
          animate={{
            rotate: 360,
            scale: [1, 1.04, 1],
          }}
          transition={{
            rotate: {
              duration: 60,
              repeat: Infinity,
              ease: 'linear',
            },

            scale: {
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          <img
            src="/planets/saturn.webp"
            alt="Saturn"
            className="
        h-full
        w-full
        object-cover
      "
          />

          {/* Soft Planet Lighting */}

          <div
            className="
        pointer-events-none
        absolute
        inset-0
        rounded-full
        bg-gradient-to-tr
        from-orange-900/30
        via-transparent
        to-white/20
      "
          />
        </motion.div>

        <span
          className="
      mt-4
      block
      text-center
      text-xs
      text-white/50
    "
        >
          Saturn
        </span>
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Flying Comet */}
      {/* ---------------------------------------------------------------- */}

      <motion.div
        className="
          fixed
          left-[-200px]
          top-[18%]
          z-30
          flex
          items-center
        "
        animate={{
          x: [0, 1400],

          y: [0, 250],

          rotate: [-15, 20],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatDelay: 8,
          ease: 'linear',
        }}
      >
        {/* Comet Tail */}

        <div
          className="
            absolute
            right-4
            h-2
            w-48
            rounded-full
            bg-gradient-to-r
            from-transparent
            via-cyan-300
            to-white
            blur-sm
          "
        />

        {/* Comet Head */}

        <div
          className="
            relative
            h-5
            w-5
            rounded-full
            bg-white
            shadow-[0_0_30px_rgba(255,255,255,1)]
          "
        />
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Second Small Comet */}
      {/* ---------------------------------------------------------------- */}

      <motion.div
        className="
          fixed
          right-[-150px]
          top-[35%]
          z-20
        "
        animate={{
          x: [0, -1300],

          y: [0, 150],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          repeatDelay: 12,
          ease: 'linear',
        }}
      >
        <div
          className="
            h-3
            w-3
            rounded-full
            bg-orange-300
            shadow-[0_0_25px_rgba(251,146,60,1)]
          "
        />
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Chandrayaan-3 Mission */}
      {/* Earth ➜ Mars Landing */}
      {/* ---------------------------------------------------------------- */}

      <motion.div
        className="
    absolute
    right-[7%]
    top-[32%]
    z-40
  "
        animate={
          missionComplete
            ? {
                x: -1050,
                y: 130,
                rotate: 0,
              }
            : {
                x: [0, -180, -450, -750, -1050],

                y: [0, 50, 100, 140, 130],

                rotate: [-15, -8, 0, 5, 0],
              }
        }
        transition={{
          duration: missionComplete ? 1 : 28,

          ease: 'easeInOut',
        }}
      >
        {/* Chandrayaan */}

        <img
          src="/planets/chandrayan3.png"
          alt="Chandrayaan 3"
          className="
h-16
w-16
object-contain
drop-shadow-[0_0_25px_rgba(34,211,238,.9)]
"
        />

        {/* Fire Trail */}

        {!missionComplete && (
          <motion.div
            className="
absolute
right-[50px]
top-[25px]
"
            animate={{
              scaleX: [1, 1.8, 1],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
            }}
          >
            <div
              className="
h-5
w-28
rounded-full
bg-gradient-to-r
from-red-500
via-orange-400
via-yellow-300
to-transparent
blur-md
"
            />

            <div
              className="
absolute
left-0
top-1
h-3
w-16
rounded-full
bg-white
blur-sm
"
            />
          </motion.div>
        )}

        {/* Indian Flag after landing */}

        {/* Indian Flag after Mars Landing */}

        {missionComplete && (
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.5,
            }}
            animate={{
              opacity: 1,
              y: -55,
              scale: 1,
            }}
            transition={{
              duration: 1,
              ease: 'easeOut',
            }}
            className="
      absolute
      left-1/2
      top-[-20px]
      -translate-x-1/2
      z-50
    "
          >
            <img
              src="/planets/IndianFlag.webp"
              alt="Indian Flag"
              className="
        h-16
        w-24
        object-contain
        drop-shadow-[0_0_20px_rgba(255,255,255,.8)]
      "
            />
          </motion.div>
        )}
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Main 404 Content */}
      {/* ---------------------------------------------------------------- */}

      <section
        className="
          relative
          z-50
          mx-auto
          flex
          min-h-screen
          max-w-3xl
          items-center
          justify-center
          px-6
        "
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="
            w-full
            max-w-4xl
          "
        >
          {/* Glass Card */}

          <div
            className="
              rounded-[40px]
              border
              border-white/10
              bg-white/5
              p-10
              shadow-[0_0_100px_rgba(0,0,0,.6)]
              backdrop-blur-3xl
            "
          >
            {/* 404 Number */}

            <motion.h1
              animate={{
                backgroundPosition: ['0%', '100%', '0%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
              }}
              className="
                mt-8
                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-purple-500
                bg-[length:300%]
                bg-clip-text
                text-center
                text-8xl
                font-black
                text-transparent
                md:text-[10rem]
              "
            >
              404
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="
                mt-5
                text-center
                text-4xl
                font-bold
              "
            >
              Lost in Space?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="
                mx-auto
                mt-6
                max-w-2xl
                text-center
                text-lg
                leading-8
                text-slate-400
              "
            >
              The page you are looking for has escaped into another galaxy. It
              may have been moved, deleted, or never existed.
              <br />
              Our navigation system can bring you safely back to Earth.
            </motion.p>

            {/* Button */}

            <motion.div
              variants={fadeUp}
              className="
                mt-10
                flex
                justify-center
              "
            >
              <Link href="/">
                <Button
                  size="lg"
                  className="
                    group
                    bg-cyan-500
                    px-8
                    text-white
                    shadow-[0_0_30px_rgba(34,211,238,.5)]
                    transition
                    hover:bg-cyan-400
                  "
                >
                  <Home
                    className="
                      mr-2
                      h-5
                      w-5
                      transition
                      group-hover:-translate-y-1
                    "
                  />
                  Back Home
                </Button>
              </Link>
            </motion.div>

            {/* System Status */}

            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="
                mt-10
                flex
                items-center
                justify-center
                gap-3
                text-sm
                text-slate-400
              "
            >
              <span
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-green-400
                  shadow-[0_0_15px_rgba(74,222,128,1)]
                "
              />
              All systems operational
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
