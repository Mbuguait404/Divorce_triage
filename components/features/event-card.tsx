import React from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate, formatTime } from '@/lib/utils'

interface EventCardProps {
  id: string
  title: string
  description: string
  date: Date | string
  time: string
  facilitator: string
  facilitatorRole?: string
  attendees: number
  capacity: number
  format: 'video' | 'text-only'
  isRegistered?: boolean
  href?: string
  onRegister?: (eventId: string) => void
}

export function EventCard({
  id,
  title,
  description,
  date,
  time,
  facilitator,
  facilitatorRole,
  attendees,
  capacity,
  format,
  isRegistered,
  href = `/events/${id}`,
  onRegister,
}: EventCardProps) {
  const isFull = attendees >= capacity
  const spotsLeft = capacity - attendees

  const content = (
    <Card className="border-border hover:shadow-standard transition-shadow h-full flex flex-col cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3 mb-2">
          <Badge variant={format === 'video' ? 'primary' : 'secondary'}>
            {format === 'video' ? 'Video' : 'Text-Only'}
          </Badge>
          {isRegistered && (
            <Badge variant="success">Registered</Badge>
          )}
        </div>
        <CardTitle className="line-clamp-2 text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-foreground">
            <span>📅</span>
            <span>{formatDate(date)} at {time}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <span>👤</span>
            <span>
              Led by {facilitator}
              {facilitatorRole && ` • ${facilitatorRole}`}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>👥</span>
            <span>
              {attendees}/{capacity} attending
              {!isFull && ` (${spotsLeft} spot${spotsLeft !== 1 ? 's' : ''} left)`}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-auto">
          {onRegister ? (
            <Button
              variant={isRegistered ? 'secondary' : 'primary'}
              size="sm"
              className="w-full"
              onClick={(e) => {
                e.preventDefault()
                onRegister(id)
              }}
              disabled={isFull && !isRegistered}
            >
              {isRegistered ? 'Registered' : isFull ? 'Event Full' : 'Register'}
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">
              {isFull ? 'Event is full' : `${spotsLeft} spot${spotsLeft !== 1 ? 's' : ''} available`}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )

  if (href && !onRegister) {
    return <Link href={href}>{content}</Link>
  }

  return content
}
