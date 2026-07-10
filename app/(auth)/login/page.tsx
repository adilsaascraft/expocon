'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { colors } from '@/styles/colors'
// import { useAuthStore } from '@/stores/authStore'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // const login = useAuthStore((state) => state.login)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      toast.error("Please fill in all fields.")
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/onsite/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
          }),
        },
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Login failed')
      }

      // login(result.data)

      toast.success(result.message || 'Login successful')

      router.replace(`/${result.data.eventId._id}/dashboard`)
    } catch (error: any) {
      toast.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content with page background */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-2xl">
          {/* Left Side - Login Form */}
          <div className="p-10 bg-[#1A2332]/80 backdrop-blur-xl border border-slate-700 rounded-l-2xl">
            <div className="max-w-md mx-auto">
              <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight text-white">
                  Welcome back
                </h1>

                <p className="mt-2 text-slate-400">Login to continue</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">
                      Email
                    </Label>

                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="h-12 bg-[#111827] border-slate-700 text-white placeholder:text-slate-500 focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-300">
                      Password
                    </Label>

                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        className="h-12 pr-10 bg-[#111827] border-slate-700 text-white placeholder:text-slate-500 focus:border-sky-500"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                {/* Login Button */}
          
                <Button
                  type="submit"
                  disabled={loading}
                  style={{
                    backgroundColor: colors.accent.purple,
                  }}
                  className="w-full h-12 rounded-lg text-white font-semibold transition-all duration-200 hover:opacity-95 active:scale-[0.98] disabled:opacity-50"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      colors.accent.purpleHover
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = colors.accent.purple
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    'Login'
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Right Side - Image */}
          <div
            className="hidden md:block relative bg-cover bg-center"
            style={{ backgroundImage: "url('login.png')" }}
          >
            {/* You can replace with actual image path */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-900/50 via-slate-900/30 to-black/70" />
          </div>
        </div>
      </main>
    </div>
  )
}
