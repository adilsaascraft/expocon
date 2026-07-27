'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ImagePlus, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface AdvertisementLogoUploadProps {
  value?: File | null

  /**
   * Existing logo URL (Edit mode)
   */
  previewUrl?: string | null

  onChange: (file: File | null) => void

  disabled?: boolean
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png']

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2 MB

export function AdvertisementLogoUpload({
  value,
  previewUrl,
  onChange,
  disabled = false,
}: AdvertisementLogoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [preview, setPreview] = useState<string | null>(previewUrl ?? null)

  useEffect(() => {
    if (!value) {
      setPreview(previewUrl ?? null)

      return
    }

    const objectUrl = URL.createObjectURL(value)

    setPreview(objectUrl)

    return () => URL.revokeObjectURL(objectUrl)
  }, [value, previewUrl])

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!ACCEPTED_TYPES.includes(file.type)) {
      alert('Only JPG, JPEG and PNG images are allowed.')

      event.target.value = ''

      return
    }

    if (file.size > MAX_FILE_SIZE) {
      alert('Logo size must be less than or equal to 2 MB.')

      event.target.value = ''

      return
    }

    onChange(file)
  }

  function handleRemove() {
    onChange(null)

    setPreview(null)

    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-4">
      <label className="text-sm font-semibold">Advertisement Logo</label>

      <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed p-6">
        {preview ? (
          <Image
            src={preview}
            alt="Advertisement Logo"
            width={140}
            height={140}
            className="rounded-lg border object-contain"
          />
        ) : (
          <div className="flex h-36 w-36 items-center justify-center rounded-lg border bg-muted">
            <ImagePlus className="h-10 w-10 text-muted-foreground" />
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png"
          hidden
          disabled={disabled}
          onChange={handleFileChange}
        />

        <div className="flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            {preview ? 'Change Logo' : 'Upload Logo'}
          </Button>

          {preview && (
            <Button
              type="button"
              variant="destructive"
              disabled={disabled}
              onClick={handleRemove}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Remove
            </Button>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground">
          JPG, JPEG or PNG • Maximum 2 MB
        </p>
      </div>
    </div>
  )
}
