import React from 'react'
import { cn } from '@/lib/utils'

interface AliasChipProps {
  alias: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function AliasChip({ alias, size = 'md', className }: AliasChipProps) {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full bg-sage-light text-sage font-medium',
        sizeClasses[size],
        className
      )}
    >
      {alias}
    </div>
  )
}
