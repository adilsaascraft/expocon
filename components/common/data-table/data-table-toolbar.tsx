'use client'

import { motion } from 'framer-motion'

import { cn } from '@/lib/utils'

import type { DataTableToolbarProps } from './types'

import { DataTableSearch } from './data-table-search'
import { DataTableSort } from './data-table-sort'

export function DataTableToolbar({
  search,
  sort,
  filters,
  className,
}: DataTableToolbarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.2,
        ease: 'easeOut',
      }}
      className={cn('rounded-xl border bg-dark-secondary p-4 shadow-sm', className)}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* ------------------------------------------------------------------ */}
        {/* Left Section                                                       */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center">
          {search && (
            <div className="w-full lg:max-w-md">
              <DataTableSearch {...search} />
            </div>
          )}

          {filters?.filters?.length ? (
            <div className="flex flex-wrap items-center gap-3">
              {/* Filters will be rendered here in next step */}
            </div>
          ) : null}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Right Section                                                      */}
        {/* ------------------------------------------------------------------ */}

        {sort && (
          <div className="w-full lg:w-60">
            <DataTableSort {...sort} />
          </div>
        )}
      </div>
    </motion.div>
  )
}
