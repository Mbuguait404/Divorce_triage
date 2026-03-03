import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  const navLinks = [
    { label: 'The Space', href: '/the-space' },
    { label: 'Resources', href: '/resources' },
  ]

  return (
    <>
      <Header navLinks={navLinks} />
      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="relative w-full py-20 md:py-32 bg-gradient-to-br from-sage-light via-white to-mist overflow-hidden">
          <Container size="lg" className="relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
              <Badge variant="secondary">A safe space for divorce recovery</Badge>
              
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate leading-tight text-balance">
                You're not alone in this
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
                Divorce Triage is a private, moderated community where you can find support, share your story anonymously, and connect with others on the same journey.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Link href="/join">
                  <Button variant="primary" size="lg">
                    Join the Community
                  </Button>
                </Link>
                <Link href="/the-space">
                  <Button variant="outline" size="lg">
                    Learn More
                  </Button>
                </Link>
              </div>

              <p className="text-sm text-muted-foreground">
                No names. No photos. Just honest conversations.
              </p>
            </div>
          </Container>

          {/* Decorative gradient blur */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-sage-light rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-gradient"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-ember-light rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-gradient" style={{ animationDelay: '2s' }}></div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 md:py-32 bg-white">
          <Container size="lg">
            <div className="space-y-16">
              <div className="max-w-2xl mx-auto text-center space-y-2">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate">
                  How It Works
                </h2>
                <p className="text-muted-foreground">
                  Three simple steps to join our community
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    number: '01',
                    title: 'Create Your Alias',
                    description: 'Set up an anonymous account with a system-generated alias. Your privacy is protected.',
                  },
                  {
                    number: '02',
                    title: 'Find Your People',
                    description: 'Browse stories from others, join peer-led events, or explore curated resources.',
                  },
                  {
                    number: '03',
                    title: 'Share at Your Pace',
                    description: "Share your story when you're ready, or simply listen. There's no pressure here.",
                  },
                ].map((step, idx) => (
                  <div key={idx} className="space-y-4 animate-slide-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                    <div className="text-4xl font-serif font-bold text-sage opacity-20">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-slate">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* What Makes Us Different */}
        <section className="py-20 md:py-32 bg-mist">
          <Container size="lg">
            <div className="space-y-12">
              <div className="max-w-2xl mx-auto text-center space-y-2">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate">
                  What Makes This Different
                </h2>
                <p className="text-muted-foreground">
                  Built by people who understand divorce recovery
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: '🔒',
                    title: 'Truly Private',
                    description: 'Anonymous accounts mean you can be fully honest without real-world consequences.',
                  },
                  {
                    icon: '👥',
                    title: 'Moderated Community',
                    description: 'Expert moderators ensure this stays a safe space for everyone.',
                  },
                  {
                    icon: '📚',
                    title: 'Expert Resources',
                    description: 'Access vetted therapists, lawyers, and support services in one place.',
                  },
                  {
                    icon: '💭',
                    title: 'No Performance',
                    description: 'No likes, follows, or metrics. Just real conversations and real support.',
                  },
                ].map((feature, idx) => (
                  <Card key={idx} className="border-border bg-white">
                    <CardHeader>
                      <div className="text-3xl mb-2">{feature.icon}</div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Trust & Safety */}
        <section className="py-16 md:py-20 bg-white border-t border-border">
          <Container size="lg">
            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-sage">Privacy First</div>
                <p className="text-sm text-muted-foreground">
                  We never collect real names, require real photos, or share data with third parties.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-sage">Expert Moderation</div>
                <p className="text-sm text-muted-foreground">
                  Licensed therapists and trained moderators review all content to keep our community safe.
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-sage">Your Control</div>
                <p className="text-sm text-muted-foreground">
                  You decide what to share, when to share it, and who can contact you.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA Footer */}
        <section className="py-20 md:py-32 bg-gradient-to-r from-sage-light to-mist">
          <Container size="md">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate">
                Ready to take the first step?
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Join thousands of people finding support, sharing their stories, and healing together.
              </p>
              <Link href="/join">
                <Button variant="primary" size="lg">
                  Join Divorce Triage
                </Button>
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
