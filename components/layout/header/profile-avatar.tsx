'use client'

import { useMemo, useState } from 'react'

import { User } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface ProfileAvatarProps {
  alt?: string
  src?: string | null
  fullName?: string | null

  size?: 'sm' | 'md' | 'lg' | 'xl'

  className?: string
}

const SIZE_CLASSES = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
  xl: 'h-20 w-20',
} as const

const ICON_CLASSES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
  xl: 'h-10 w-10',
} as const

export function ProfileAvatar({
  alt,
  src,
  fullName,
  size = 'md',
  className,
}: ProfileAvatarProps) {
  const [imageError, setImageError] = useState(false)

  const initials = useMemo(() => {
    if (!fullName?.trim()) return ''

    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('')
  }, [fullName])

  const showImage = Boolean(src) && !imageError

  return (
    <Avatar className={`${SIZE_CLASSES[size]} ${className ?? ''}`}>
      {showImage && (
        <AvatarImage
          src={src ?? undefined}
          alt={alt ?? fullName ?? 'Profile'}
          onError={() => setImageError(true)}
        />
      )}

      <AvatarFallback className="bg-accent-purple text-sm font-semibold text-white">
        {initials ? initials : <User className={ICON_CLASSES[size]} />}
      </AvatarFallback>
    </Avatar>
  )
}
