'use client'

import React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { AliasChip } from '@/components/features/alias-chip'
import { StoryCard } from '@/components/features/story-card'
import { formatDate } from '@/lib/utils'

// Mock story data
const mockStory = {
  id: '1',
  title: 'Finding Peace After 15 Years',
  content: `When I found out about the affair, I thought my world was ending. The shock, the betrayal, the feeling that everything I believed in was a lie—it was paralyzing.

For months, I couldn't function. I couldn't look at our wedding photos without feeling sick. I couldn't drive past our favorite restaurant without crying. Every memory felt contaminated.

But slowly, over time, things shifted. I stopped trying to understand why he did it and started focusing on why I deserved better. I went to therapy, something I should have done years ago. I made friends who didn't know us as a couple. I read books about resilience and healing that didn't pretend there was a timeline.

By year two, I could think about our marriage without anger consuming me. By year three, I could acknowledge the good times we had without bitterness. And by year four, I realized I was happy again—not despite what happened, but because I chose to heal.

The divorce was the end of a chapter, not the end of my story. I'm rebuilding myself, and this time, I'm building someone I actually respect.`,
  alias: 'PeacefulRiver',
  category: 'Healing',
  createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  readTime: 8,
}

const relatedStories = [
  {
    id: '2',
    excerpt: 'The hardest part wasn\'t the legal process. It was learning to be alone again...',
    alias: 'BraveHeart',
    category: 'Mental Health',
    createdAt: new Date(),
  },
  {
    id: '3',
    excerpt: 'We learned to separate our marriage from our parenting. Our kids didn\'t have to be caught...',
    alias: 'GentleGuide',
    category: 'Co-parenting',
    createdAt: new Date(),
  },
  {
    id: '4',
    excerpt: 'Finances were terrifying. But I made it through and built my own financial independence...',
    alias: 'WiseOak',
    category: 'Finances',
    createdAt: new Date(),
  },
]

export default function StoryDetailPage() {
  const params = useParams()
  const storyId = params?.id as string

  const navLinks = [
    { label: 'The Space', href: '/the-space' },
    { label: 'Events', href: '/events' },
    { label: 'Resources', href: '/resources' },
  ]

  return (
    <>
      <Header navLinks={navLinks} isAuthenticated />
      <main className="flex flex-col min-h-screen">
        {/* Breadcrumb */}
        <section className="py-4 bg-mist border-b border-border">
          <Container size="lg">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/stories" className="hover:text-foreground transition-colors">
                Stories
              </Link>
              <span>/</span>
              <span className="text-foreground">{mockStory.title}</span>
            </div>
          </Container>
        </section>

        {/* Story Content */}
        <section className="flex-1 py-12 bg-white">
          <Container size="md">
            <article className="space-y-8 max-w-2xl mx-auto">
              {/* Header */}
              <div className="space-y-6">
                <Badge variant="secondary">{mockStory.category}</Badge>
                
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate leading-tight">
                  {mockStory.title}
                </h1>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground pb-6 border-b border-border">
                  <AliasChip alias={mockStory.alias} size="md" />
                  <span className="hidden sm:inline">•</span>
                  <span>{formatDate(mockStory.createdAt)}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>{mockStory.readTime} min read</span>
                </div>
              </div>

              {/* Body */}
              <div className="prose prose-sm max-w-none">
                {mockStory.content.split('\n\n').map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base text-foreground leading-relaxed mb-6 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* CTA */}
              <div className="space-y-6 pt-8 border-t border-border">
                <div className="bg-sage-light p-6 rounded-lg space-y-4">
                  <p className="font-semibold text-slate">
                    Do you have a story to share?
                  </p>
                  <p className="text-sm text-foreground">
                    Your anonymous story could help someone else know they're not alone.
                  </p>
                  <Link href="/stories/write">
                    <Button variant="primary">
                      Share Your Story
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          </Container>
        </section>

        {/* Related Stories */}
        <section className="py-16 bg-mist border-t border-border">
          <Container size="lg">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate mb-2">
                  More Stories
                </h2>
                <p className="text-muted-foreground">
                  Similar stories that might resonate with you
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {relatedStories.map((story) => (
                  <StoryCard
                    key={story.id}
                    {...story}
                    readTime={undefined}
                  />
                ))}
              </div>

              <div className="text-center pt-6">
                <Link href="/stories">
                  <Button variant="outline" size="lg">
                    Browse All Stories
                  </Button>
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
