'use client'

import { useState } from 'react'

import { Eye, EyeOff } from 'lucide-react'
import type { ControllerRenderProps, FieldValues , FieldPath} from 'react-hook-form'

import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'



interface PasswordInputProps<TFieldValues extends FieldValues , TName extends FieldPath<TFieldValues>,> {
  /**
   * React Hook Form field.
   */
  field: ControllerRenderProps<TFieldValues, TName>

  /**
   * Input label.
   */
  label?: string

  /**
   * Placeholder text.
   */
  placeholder?: string

  /**
   * Disable input.
   */
  disabled?: boolean

  /**
   * Required field indicator.
   */
  required?: boolean

  /**
   * Browser autocomplete.
   */
  autoComplete?: 'current-password' | 'new-password' | 'off'
}

export function PasswordInput<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>>({
  field,
  label ,
  placeholder = 'Enter your password',
  disabled = false,
  required = false,
  autoComplete = 'current-password',
}: PasswordInputProps<TFieldValues, TName>) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <FormItem>
      {label && (
        <FormLabel className="flex items-center gap-1">
          {label}

          {required && <span className="text-destructive">*</span>}
        </FormLabel>
      )}

      <FormControl>
        <div className="relative">
          <Input
            {...field}
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            autoComplete={autoComplete}
            disabled={disabled}
            className="pr-11"
          />

          <button
            type="button"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((previous) => !previous)}
            disabled={disabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </FormControl>

      <FormMessage />
    </FormItem>
  )
}
