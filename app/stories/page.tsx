'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { StoryCard } from '@/components/features/story-card'
import { Card, CardContent } from '@/components/ui/card'

// Mock data - replace with API call
const mockStories = [
  {
    id: '1',
    title: 'Finding Peace After 15 Years',
    excerpt: 'When I found out about the affair, I thought my world was ending. Here\'s how I learned to rebuild it...',
    alias: 'PeacefulRiver',
    category: 'Healing',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    readTime: 8,
  },
  {
    id: '2',
    title: undefined,
    excerpt: 'The hardest part wasn\'t the legal process. It was learning to be alone again after someone was always there. But that solitude became my strength.',
    alias: 'BraveHeart',
    category: 'Mental Health',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    readTime: 5,
  },
  {
    id: '3',
    title: 'Co-parenting Without the Conflict',
    excerpt: 'We learned to separate our marriage from our parenting. Our kids didn\'t have to be caught in the middle, and we found respect again...',
    alias: 'GentleGuide',
    category: 'Co-parenting',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    readTime: 10,
  },
  {
    id: '4',
    title: undefined,
    excerpt: 'Finances were terrifying. The lawyer costs, splitting assets, learning to budget alone. But I made it through and built my own financial independence.',
    alias: 'WiseOak',
    category: 'Finances',
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    readTime: 7,
  },
]

const categories = ['All', 'Healing', 'Mental Health', 'Co-parenting', 'Finances', 'Dating', 'Legal']

export default function StoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent')

  const navLinks = [
    { label: 'The Space', href: '/the-space' },
    { label: 'Events', href: '/events' },
    { label: 'Resources', href: '/resources' },
  ]

  const filteredStories = selectedCategory === 'All'
    ? mockStories
    : mockStories.filter(s => s.category === selectedCategory)

  return (
    <>
      <Header navLinks={navLinks} isAuthenticated />
      <main className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-sage-light border-b border-border">
          <Container size="lg">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate">
                Stories
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Real experiences from real people. Read stories of healing, recovery, and hope.
              </p>
            </div>
          </Container>
        </section>

        {/* Sticky Banner */}
        <section className="sticky top-16 z-30 bg-white border-b border-border py-4 shadow-subtle">
          <Container size="lg">
            <div className="flex items-center justify-between gap-4">
              <div className="text-sm text-muted-foreground">
                You don't need to share to be part of this community. You can read and listen.
              </div>
              <Link href="/stories/write" className="flex-shrink-0">
                <Button variant="primary" size="sm">
                  Share Your Story
                </Button>
              </Link>
            </div>
          </Container>
        </section>

        {/* Filters and Content */}
        <section className="flex-1 py-12 bg-white">
          <Container size="lg">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sidebar Filters */}
              <div className="lg:col-span-1">
                <div className="sticky top-40 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground text-sm">Category</h3>
                    <div className="space-y-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                            selectedCategory === cat
                              ? 'bg-sage text-white font-medium'
                              : 'text-foreground hover:bg-mist'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground text-sm">Sort By</h3>
                    <div className="space-y-2">
                      {(['recent', 'popular'] as const).map((sort) => (
                        <label
                          key={sort}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="sort"
                            value={sort}
                            checked={sortBy === sort}
                            onChange={(e) => setSortBy(e.target.value as typeof sort)}
                            className="cursor-pointer"
                          />
                          <span className="text-sm text-foreground capitalize">
                            {sort === 'recent' ? 'Most Recent' : 'Most Read'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stories Grid */}
              <div className="lg:col-span-3">
                {filteredStories.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredStories.map((story) => (
                      <StoryCard
                        key={story.id}
                        {...story}
                      />
                    ))}
                  </div>
                ) : (
                  <Card className="border-border">
                    <CardContent className="py-12">
                      <div className="text-center space-y-4">
                        <div className="text-4xl">📖</div>
                        <h3 className="font-semibold text-foreground">
                          No stories in this category yet
                        </h3>
                        <p className="text-muted-foreground">
                          Check back soon or explore other categories.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Load More */}
                {filteredStories.length > 0 && (
                  <div className="flex justify-center pt-8">
                    <Button variant="outline" size="lg">
                      Load More Stories
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
