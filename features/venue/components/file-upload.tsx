'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  Eye,
  FileImage,
  FileText,
  ImagePlus,
  Trash2,
  Upload,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

/* -------------------------------------------------------------------------- */
/* Constants                                                                   */
/* -------------------------------------------------------------------------- */

const MB = 1024 * 1024

const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']

const PDF_TYPES = ['application/pdf']

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

export type FileUploadType = 'image' | 'pdf'

interface FileUploadProps {
  type: FileUploadType

  label: string

  value?: File | null

  /**
   * Existing uploaded file URL (Edit mode)
   */
  previewUrl?: string | null

  onChange: (file: File | null) => void

  disabled?: boolean

  required?: boolean

  imageMaxSize?: number

  pdfMaxSize?: number

  className?: string
}

/* -------------------------------------------------------------------------- */
/* Component                                                                   */
/* -------------------------------------------------------------------------- */

export function FileUpload({
  type,
  label,
  value,
  previewUrl,
  onChange,
  disabled = false,
  required = false,
  imageMaxSize = 2 * MB,
  pdfMaxSize = 2 * MB,
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [preview, setPreview] = useState<string | null>(previewUrl ?? null)

  const isImage = type === 'image'

  const accept = isImage ? '.jpg,.jpeg,.png' : '.pdf'

  /* ------------------------------------------------------------------------ */
  /* Preview                                                                   */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    if (!value) {
      setPreview(previewUrl ?? null)
      return
    }

    const objectUrl = URL.createObjectURL(value)

    setPreview(objectUrl)

    return () => URL.revokeObjectURL(objectUrl)
  }, [value, previewUrl])

  /* ------------------------------------------------------------------------ */
  /* File Info                                                                  */
  /* ------------------------------------------------------------------------ */

  const fileName = useMemo(() => {
    if (value) return value.name

    if (!previewUrl) return null

    return previewUrl.split('/').pop() ?? 'Uploaded File'
  }, [value, previewUrl])

  const fileSize = useMemo(() => {
    if (!value) return null

    return `${(value.size / MB).toFixed(2)} MB`
  }, [value])

  /* ------------------------------------------------------------------------ */
  /* Validation                                                                 */
  /* ------------------------------------------------------------------------ */

  function validate(file: File) {
    if (isImage) {
      if (!IMAGE_TYPES.includes(file.type)) {
        alert('Only JPG, JPEG and PNG images are allowed.')

        return false
      }

      if (file.size > imageMaxSize) {
        alert(
          `Image size must be less than ${(imageMaxSize / MB).toFixed(0)} MB.`,
        )

        return false
      }

      return true
    }

    if (!PDF_TYPES.includes(file.type)) {
      alert('Only PDF files are allowed.')

      return false
    }

    if (file.size > pdfMaxSize) {
      alert(`PDF size must be less than ${(pdfMaxSize / MB).toFixed(0)} MB.`)

      return false
    }

    return true
  }

  /* ------------------------------------------------------------------------ */
  /* Events                                                                     */
  /* ------------------------------------------------------------------------ */

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!validate(file)) {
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

  function openPicker() {
    inputRef.current?.click()
  }

  /* ------------------------------------------------------------------------ */
  /* UI                                                                        */
  /* ------------------------------------------------------------------------ */

  return (
    <div className={className}>
      <label className="mb-3 block text-sm font-semibold">
        {label}

        {required && <span className="ml-1 text-destructive">*</span>}
      </label>

      <input
        ref={inputRef}
        type="file"
        hidden
        disabled={disabled}
        accept={accept}
        onChange={handleChange}
      />

      <div className="rounded-xl border border-dashed bg-muted/20 p-5">
        {/* ---------- IMAGE MODE ---------- */}

        {/* ---------- PDF MODE ---------- */}

        {!isImage && (
          <div className="flex flex-col gap-4">
            {preview ? (
              <div className="flex items-center justify-between rounded-lg border bg-background p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-50">
                    <FileText className="h-7 w-7 text-red-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{fileName}</p>

                    <p className="text-xs text-muted-foreground">
                      {fileSize ?? 'Existing PDF'}
                    </p>
                  </div>
                </div>

                <Link href={preview} target="_blank" rel="noopener noreferrer">
                  <Button type="button" variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Preview
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border bg-background px-6 py-10 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                  <FileText className="h-8 w-8 text-red-600" />
                </div>

                <h4 className="font-semibold">No PDF Selected</h4>

                <p className="mt-1 text-sm text-muted-foreground">
                  Upload your venue layout PDF.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ---------- Actions ---------- */}

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={openPicker}
          >
            {preview ? (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Change {isImage ? 'Image' : 'PDF'}
              </>
            ) : (
              <>
                {isImage ? (
                  <ImagePlus className="mr-2 h-4 w-4" />
                ) : (
                  <FileImage className="mr-2 h-4 w-4" />
                )}
                Upload {isImage ? 'Image' : 'PDF'}
              </>
            )}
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

        {/* ---------- Footer ---------- */}

        <div className="mt-5 text-center text-xs text-muted-foreground">
          {isImage ? (
            <>JPG, JPEG or PNG • Maximum {(imageMaxSize / MB).toFixed(0)} MB</>
          ) : (
            <>PDF • Maximum {(pdfMaxSize / MB).toFixed(0)} MB</>
          )}
        </div>
      </div>
    </div>
  )
}