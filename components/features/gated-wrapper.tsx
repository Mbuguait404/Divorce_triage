'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface GatedWrapperProps {
  isGated: boolean
  children: React.ReactNode
  ctaText?: string
  ctaHref?: string
  onCtaClick?: () => void
  blurIntensity?: 'sm' | 'md' | 'lg'
  className?: string
}

export function GatedWrapper({
  isGated,
  children,
  ctaText = 'Join to see this',
  ctaHref,
  onCtaClick,
  blurIntensity = 'md',
  className,
}: GatedWrapperProps) {
  const blurClasses = {
    sm: 'blur-sm',
    md: 'blur-md',
    lg: 'blur-lg',
  }

  if (!isGated) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={cn('relative', className)}>
      <div className={cn('pointer-events-none select-none', blurClasses[blurIntensity])}>
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-lg">
        <Button
          variant="primary"
          size="lg"
          onClick={onCtaClick}
          {...(ctaHref && { as: 'a', href: ctaHref })}
        >
          {ctaText}
        </Button>
      </div>
    </div>
  )
}
