'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { EventCard } from '@/components/features/event-card'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// Mock data
const mockEvents = [
  {
    id: '1',
    title: 'Weekly Healing Circle',
    description: 'An intimate space to share your week and support others in their journey.',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    time: '7:00 PM PT',
    facilitator: 'Sarah Chen',
    facilitatorRole: 'Therapist',
    attendees: 12,
    capacity: 15,
    format: 'video' as const,
    isRegistered: true,
  },
  {
    id: '2',
    title: 'Co-Parenting Essentials Workshop',
    description: 'Learn practical strategies for communicating with your ex and supporting your kids.',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    time: '6:30 PM PT',
    facilitator: 'Michael Torres',
    facilitatorRole: 'Family Mediator',
    attendees: 8,
    capacity: 20,
    format: 'video' as const,
    isRegistered: false,
  },
  {
    id: '3',
    title: 'Financial Independence: Your Money, Your Future',
    description: 'Understanding budgeting, rebuilding credit, and planning your financial future post-divorce.',
    date: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
    time: '5:00 PM PT',
    facilitator: 'Jessica Kim',
    facilitatorRole: 'Financial Advisor',
    attendees: 15,
    capacity: 15,
    format: 'video' as const,
    isRegistered: false,
  },
  {
    id: '4',
    title: 'Mindfulness & Self-Care for Stress Relief',
    description: 'Guided meditation and self-care practices to manage stress and anxiety during divorce.',
    date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
    time: '6:00 PM PT',
    facilitator: 'Diana Okafor',
    facilitatorRole: 'Wellness Coach',
    attendees: 18,
    capacity: 25,
    format: 'text-only' as const,
    isRegistered: false,
  },
  {
    id: '5',
    title: 'Dating After Divorce: Starting Again',
    description: 'Getting back into dating with confidence, authenticity, and healthy boundaries.',
    date: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
    time: '7:30 PM PT',
    facilitator: 'Alex Rodriguez',
    facilitatorRole: 'Relationship Coach',
    attendees: 22,
    capacity: 30,
    format: 'video' as const,
    isRegistered: false,
  },
]

const formats = ['All', 'Video', 'Text-Only']

export default function EventsPage() {
  const [selectedFormat, setSelectedFormat] = useState('All')
  const [registered, setRegistered] = useState(new Set(['1']))

  const navLinks = [
    { label: 'The Space', href: '/the-space' },
    { label: 'Stories', href: '/stories' },
    { label: 'Resources', href: '/resources' },
  ]

  const filteredEvents = selectedFormat === 'All'
    ? mockEvents
    : mockEvents.filter(e => 
        (selectedFormat === 'Video' && e.format === 'video') ||
        (selectedFormat === 'Text-Only' && e.format === 'text-only')
      )

  const upcomingEvents = filteredEvents.filter(e => new Date(e.date) > new Date())
  const nextEvent = upcomingEvents[0]

  const handleRegister = (eventId: string) => {
    const newRegistered = new Set(registered)
    if (newRegistered.has(eventId)) {
      newRegistered.delete(eventId)
    } else {
      newRegistered.add(eventId)
    }
    setRegistered(newRegistered)
  }

  return (
    <>
      <Header navLinks={navLinks} isAuthenticated />
      <main className="flex flex-col min-h-screen">
        {/* Hero */}
        <section className="py-12 md:py-16 bg-sage-light border-b border-border">
          <Container size="lg">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate">
                Community Events
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Join peer-led support circles, workshops, and discussions. All events are facilitated by trained leaders.
              </p>
            </div>
          </Container>
        </section>

        {/* Next Event Spotlight */}
        {nextEvent && (
          <section className="py-12 bg-white border-b border-border">
            <Container size="lg">
              <div className="bg-gradient-to-r from-sage-light to-mist rounded-lg p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📍</span>
                  <span className="font-semibold text-sage">Coming Up Next</span>
                </div>
                <h2 className="text-2xl font-serif font-bold text-slate">
                  {nextEvent.title}
                </h2>
                <p className="text-foreground">{nextEvent.description}</p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                  <span className="font-semibold text-foreground">
                    {nextEvent.date.toLocaleDateString()} at {nextEvent.time}
                  </span>
                  <Button variant="primary">
                    Register Now
                  </Button>
                </div>
              </div>
            </Container>
          </section>
        )}

        {/* Filters and Events Grid */}
        <section className="flex-1 py-12 bg-white">
          <Container size="lg">
            <div className="space-y-8">
              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                {formats.map((format) => (
                  <Button
                    key={format}
                    variant={selectedFormat === format ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedFormat(format)}
                  >
                    {format}
                  </Button>
                ))}
              </div>

              {/* Events Grid */}
              {filteredEvents.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      {...event}
                      isRegistered={registered.has(event.id)}
                      onRegister={handleRegister}
                    />
                  ))}
                </div>
              ) : (
                <Card className="border-border">
                  <CardContent className="py-12">
                    <div className="text-center space-y-4">
                      <div className="text-4xl">📅</div>
                      <h3 className="font-semibold text-foreground">
                        No events in this format yet
                      </h3>
                      <p className="text-muted-foreground">
                        Check back soon for more event formats.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </Container>
        </section>

        {/* Event Info Banner */}
        <section className="py-12 bg-mist border-t border-border">
          <Container size="lg">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="text-2xl">🎯</div>
                <h3 className="font-semibold text-foreground">Peer-Led</h3>
                <p className="text-sm text-muted-foreground">
                  Events are facilitated by trained community members and professionals.
                </p>
              </div>
              <div className="space-y-3">
                <div className="text-2xl">🔒</div>
                <h3 className="font-semibold text-foreground">Private & Safe</h3>
                <p className="text-sm text-muted-foreground">
                  What's shared in events stays in events. Your privacy is protected.
                </p>
              </div>
              <div className="space-y-3">
                <div className="text-2xl">✨</div>
                <h3 className="font-semibold text-foreground">No Judgment</h3>
                <p className="text-sm text-muted-foreground">
                  A judgment-free space to connect, share, and support each other.
                </p>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
