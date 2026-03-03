'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// Mock resources
const mockResources = [
  {
    id: '1',
    name: 'Dr. Patricia Williams',
    role: 'Divorce Therapist',
    specialties: ['Individual Therapy', 'Grief & Loss', 'Post-Divorce Adjustment'],
    credentials: 'Licensed Marriage & Family Therapist (LMFT)',
    location: 'San Francisco, CA',
    servesOnline: true,
  },
  {
    id: '2',
    name: 'James Mitchell, Esq.',
    role: 'Family Law Attorney',
    specialties: ['Divorce Law', 'Custody', 'Asset Division'],
    credentials: 'State Bar Licensed, 15+ years experience',
    location: 'Los Angeles, CA',
    servesOnline: false,
  },
  {
    id: '3',
    name: 'Maria Gonzalez, PhD',
    role: 'Child Psychologist',
    specialties: ['Child Counseling', 'Co-parenting Support', 'Family Dynamics'],
    credentials: 'Licensed Psychologist',
    location: 'Seattle, WA',
    servesOnline: true,
  },
  {
    id: '4',
    name: 'Robert Chen',
    role: 'Financial Planner',
    specialties: ['Post-Divorce Financial Planning', 'Credit Rebuilding', 'Budgeting'],
    credentials: 'Certified Financial Planner (CFP)',
    location: 'New York, NY',
    servesOnline: true,
  },
]

const categories = ['All', 'Therapy', 'Legal', 'Mediation', 'Financial', 'Co-parenting']

export default function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const navLinks = [
    { label: 'The Space', href: '/the-space' },
    { label: 'Stories', href: '/stories' },
    { label: 'Events', href: '/events' },
  ]

  return (
    <>
      <Header navLinks={navLinks} isAuthenticated={false} />
      <main className="flex flex-col min-h-screen">
        {/* Hero */}
        <section className="py-12 md:py-16 bg-sage-light border-b border-border">
          <Container size="lg">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate">
                Vetted Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                Access a curated directory of therapists, lawyers, mediators, and other professionals who specialize in divorce support.
              </p>
            </div>
          </Container>
        </section>

        {/* Filters and Resources */}
        <section className="flex-1 py-12 bg-white">
          <Container size="lg">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>

            {/* Resources List */}
            <div className="space-y-4">
              {mockResources.map((resource) => (
                <Card key={resource.id} className="border-border hover:shadow-standard transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle>{resource.name}</CardTitle>
                        <CardDescription className="text-base font-medium text-sage">
                          {resource.role}
                        </CardDescription>
                      </div>
                      {resource.servesOnline && (
                        <Badge variant="success">Online</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">Specialties</p>
                      <div className="flex flex-wrap gap-2">
                        {resource.specialties.map((specialty) => (
                          <Badge key={specialty} variant="secondary">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Credentials</p>
                        <p className="text-sm text-foreground">{resource.credentials}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Location</p>
                        <p className="text-sm text-foreground">{resource.location}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border">
                      <Button variant="primary" size="sm">
                        Request Introduction
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Info Section */}
        <section className="py-12 bg-mist border-t border-border">
          <Container size="lg">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-2xl font-serif font-bold text-slate">
                How Our Resource Directory Works
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: 'Vetted & Verified',
                    description: 'All professionals in our directory have been verified for credentials and experience in divorce-related support.',
                  },
                  {
                    title: 'Anonymous Introductions',
                    description: 'Request an introduction through our platform. Your identity remains private until you choose to reveal it.',
                  },
                  {
                    title: 'No Referral Fees',
                    description: 'These are direct connections. No commissions, no hidden fees, just honest connections.',
                  },
                  {
                    title: 'Diverse Services',
                    description: 'From therapy and legal advice to financial planning and mediation services.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-2xl flex-shrink-0">
                      {idx === 0 && '✓'}
                      {idx === 1 && '🤝'}
                      {idx === 2 && '💰'}
                      {idx === 3 && '🎯'}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
