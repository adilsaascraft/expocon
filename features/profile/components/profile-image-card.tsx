'use client'

import { useEffect, useRef, useState } from 'react'

import Image from 'next/image'

import { motion } from 'framer-motion'
import {
  Camera,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react'

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'

import { Button } from '@/components/ui/button'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { Progress } from '@/components/ui/progress'

import {
  fadeUp,
  hover,
} from '@/styles/animations'

import { useAuthStore } from '@/features/auth/store/auth.store'

import { useUploadProfileImage } from '../hooks/use-upload-profile-image'
import { useRemoveProfileImage } from '../hooks/use-remove-profile-image'

export function ProfileImageCard() {
  const user = useAuthStore((state) => state.user)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [preview, setPreview] = useState<string | null>(null)

  const [progress, setProgress] = useState(0)

  const { mutate: uploadImage, isPending: isUploading } =
    useUploadProfileImage()

  const { mutate: removeImage, isPending: isRemoving } = useRemoveProfileImage()

  /**
   * ---------------------------------------------------------------------------
   * Current image source
   * ---------------------------------------------------------------------------
   */

  const imageSrc = preview ?? user?.profileImage ?? undefined

  /**
   * ---------------------------------------------------------------------------
   * Avatar fallback
   * ---------------------------------------------------------------------------
   */

  const initials =
    user?.fullName
      ?.split(' ')
      .map((name) => name[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ?? 'U'

  /**
   * ---------------------------------------------------------------------------
   * Cleanup preview
   * ---------------------------------------------------------------------------
   */

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  /**
   * ---------------------------------------------------------------------------
   * Choose Image
   * ---------------------------------------------------------------------------
   */

  const handleBrowse = () => {
    fileInputRef.current?.click()
  }

  /**
   * ---------------------------------------------------------------------------
   * Upload Image
   * ---------------------------------------------------------------------------
   */

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const objectUrl = URL.createObjectURL(file)

    setPreview(objectUrl)

    setProgress(10)

    const interval = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 90) {
          return value
        }

        return value + 10
      })
    }, 120)

    uploadImage(
      {
        profileImage: file,
      },
      {
        onSuccess: () => {
          window.clearInterval(interval)

          setProgress(100)

          setTimeout(() => {
            setPreview(null)
            setProgress(0)
          }, 400)
        },

        onError: () => {
          window.clearInterval(interval)

          URL.revokeObjectURL(objectUrl)

          setPreview(null)

          setProgress(0)
        },
      },
    )
  }

  /**
   * ---------------------------------------------------------------------------
   * Remove Image
   * ---------------------------------------------------------------------------
   */

  const handleRemove = () => {
    removeImage()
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
            <Camera className="size-5 text-background" />
            Profile Image
          </CardTitle>

          <CardDescription>
            Upload a professional profile photo. Maximum size 2 MB. JPG, JPEG
            and PNG formats are supported.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start">
            <div className="relative">
              <motion.div
                whileHover={{
                  scale: 1.04,
                }}
                transition={{
                  duration: 0.25,
                }}
              >
                <Avatar className="size-40 border-4 border-background shadow-2xl lg:size-48">
                  {imageSrc ? (
                    <>
                      <AvatarImage src={imageSrc} alt={user?.fullName} />

                      {/* Fallback for Next/Image if AvatarImage fails */}
                      <Image
                        src={imageSrc}
                        alt={user?.fullName ?? 'Profile'}
                        fill
                        className="rounded-full object-cover"
                        sizes="192px"
                      />
                    </>
                  ) : (
                    <AvatarFallback className="text-4xl font-bold">
                      {initials}
                    </AvatarFallback>
                  )}
                </Avatar>
              </motion.div>

              {(isUploading || progress > 0) && (
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-background/80 backdrop-blur-sm"
                >
                  <Loader2 className="mb-3 size-8 animate-spin text-primary" />

                  <div className="w-28">
                    <Progress value={progress} />
                  </div>

                  <span className="mt-2 text-xs font-medium text-muted-foreground">
                    Uploading...
                  </span>
                </motion.div>
              )}
            </div>

            <div className="flex w-full flex-1 flex-col gap-5">
              <div>
                <h3 className="text-xl font-semibold">{user?.fullName}</h3>

                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>

              <div className="rounded-xl border bg-secondary-dark p-4">
                <p className="text-sm leading-6 text-muted-foreground">
                  A professional profile photo helps organizers, partners and
                  other ExpoCon members recognize your account quickly.
                </p>
              </div>

              <div className="bg-secondary-dark flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  onClick={handleBrowse}
                  disabled={isUploading || isRemoving}
                  className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover max-w-xs"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 size-4" />
                      Upload Image
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  disabled={!user?.profileImage || isUploading || isRemoving}
                  onClick={handleRemove}
                  className="h-10 w-full bg-accent-purple text-white transition-colors duration-200 hover:bg-accent-purple-hover max-w-xs"
                >
                  {isRemoving ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Removing...
                    </>
                  ) : (
                    <>
                      <Trash2 className="mr-2 size-4" />
                      Remove Image
                    </>
                  )}
                </Button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}