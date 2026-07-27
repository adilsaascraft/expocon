'use client'

import { useEffect } from 'react'

import { motion } from 'framer-motion'
import { Save, UserRound } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { Button } from '@/components/ui/button'

import { Input } from '@/components/ui/input'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

import {
  fadeUp,
  hover,
} from '@/styles/animations'

import { useAuthStore } from '@/features/auth/store/auth.store'



import {
  profileSchema,
  type ProfileFormValues,
} from '../schema/profile.schema'

import { useUpdateProfile } from '../hooks/use-update-profile'

export function PersonalInformationCard() {
  const user = useAuthStore((state) => state.user)

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),

    mode: 'onChange',

    defaultValues: {
      fullName: '',
      mobile: '',
    },
  })

  const { mutate, isPending } = useUpdateProfile()

  /**
   * ---------------------------------------------------------------------------
   * Hydrate form from authenticated user.
   * ---------------------------------------------------------------------------
   */
  useEffect(() => {
    if (!user) {
      return
    }

    form.reset({
      fullName: user.fullName ?? '',
      mobile: user.mobile ?? '',
    })
  }, [user, form])

  const onSubmit = (values: ProfileFormValues) => {
    mutate(values, {
      onSuccess: () => {
        form.reset(values)
      },
    })
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={hover.card}
    >
      <Card className="bg-secondary-dark text-background">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserRound className="size-5 text-background" />
            Personal Information
          </CardTitle>

          <CardDescription>
            Update your personal information. Changes are reflected across your
            ExpoCon account immediately.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>

                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter your full name"
                        autoComplete="name"
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="mobile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>

                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter your mobile number"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={10}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-col items-center gap-4 border-t pt-6 text-center">
                <div className="max-w-md text-sm text-muted-foreground">
                  Your profile information is used across ExpoCon and is visible
                  wherever your account appears.
                </div>

                <Button
                  type="submit"
                  className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover max-w-xs"
                  disabled={
                    !form.formState.isDirty ||
                    !form.formState.isValid ||
                    isPending
                  }
                >
                  <Save className="mr-2 size-4" />

                  {isPending ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  )
}