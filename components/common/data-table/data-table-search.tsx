'use client'

import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import { useDebounce } from './use-debounce'
import type { DataTableSearchProps } from './types'

export function DataTableSearch({
  value,
  onChange,
  placeholder = 'Search...',
  debounce = 500,
  disabled = false,
}: DataTableSearchProps) {
  const [search, setSearch] = useState(value)

  const debouncedSearch = useDebounce(search, debounce)

  useEffect(() => {
    onChange(debouncedSearch)
  }, [debouncedSearch, onChange])

  useEffect(() => {
    setSearch(value)
  }, [value])

  return (
    <div className="relative w-full bg-dark-secondary">
      <Search
        className="
          pointer-events-none
          absolute
          left-3
          top-1/2
          h-4
          w-4
          -translate-y-1/2
          text-muted-foreground
        "
      />

      <Input
        value={search}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => setSearch(e.target.value)}
        className="
          h-10
          rounded-lg
          border
          bg-dark-secondary
          pl-10
          pr-10
          transition-colors
          focus-visible:ring-2
        "
      />

      {search && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          onClick={() => setSearch('')}
          className="
            absolute
            right-1
            top-1/2
            h-8
            w-8
            -translate-y-1/2
          "
        >
          <X className="h-4 w-4" />

          <span className="sr-only">Clear search</span>
        </Button>
      )}
    </div>
  )
}
