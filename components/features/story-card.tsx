import React from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AliasChip } from './alias-chip'
import { formatDate } from '@/lib/utils'

interface StoryCardProps {
  id: string
  title?: string
  excerpt: string
  alias: string
  category: string
  createdAt: Date | string
  readTime?: number
  href?: string
}

export function StoryCard({
  id,
  title,
  excerpt,
  alias,
  category,
  createdAt,
  readTime,
  href = `/stories/${id}`,
}: StoryCardProps) {
  const content = (
    <Card className="border-border hover:shadow-standard transition-shadow h-full flex flex-col cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4 mb-2">
          <Badge variant="secondary">{category}</Badge>
          {readTime && (
            <span className="text-xs text-muted-foreground">{readTime} min read</span>
          )}
        </div>
        {title && (
          <CardTitle className="line-clamp-2 text-lg">{title}</CardTitle>
        )}
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <p className="text-foreground leading-relaxed line-clamp-3">
          {excerpt}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
          <AliasChip alias={alias} size="sm" />
          <span className="text-xs text-muted-foreground">
            {formatDate(createdAt)}
          </span>
        </div>
      </CardContent>
    </Card>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return content
}
