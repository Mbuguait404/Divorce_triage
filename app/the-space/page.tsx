import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default function TheSpacePage() {
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Resources', href: '/resources' },
  ]

  return (
    <>
      <Header navLinks={navLinks} />
      <main className="flex flex-col">
        {/* Hero */}
        <section className="py-20 md:py-32 bg-sage-light border-b border-border">
          <Container size="lg">
            <div className="max-w-3xl mx-auto space-y-6 text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate leading-tight">
                Understanding Triage
              </h1>
              <p className="text-lg text-muted-foreground">
                In medicine, triage means assessing needs and prioritizing care. That's exactly what we do for your divorce recovery journey.
              </p>
            </div>
          </Container>
        </section>

        {/* What is Triage */}
        <section className="py-20 md:py-32 bg-white">
          <Container size="lg">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate">
                  What "Triage" Means Here
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    In the emergency room, triage nurses quickly assess patients and connect them with appropriate care. We apply the same principle to divorce recovery.
                  </p>
                  <p>
                    Whether you're in the acute crisis phase, navigating logistics, or processing emotions long-term, we help you understand where you are in your journey and connect you with what you need most—whether that's peer support, professional resources, or just someone who gets it.
                  </p>
                  <p>
                    There's no "right" timeline. You're not racing anyone. You're exactly where you need to be.
                  </p>
                </div>
              </div>
              <Card className="bg-mist border-border">
                <CardHeader>
                  <CardTitle>Three Participation Levels</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="font-semibold text-sage">Observer</div>
                    <p className="text-sm text-muted-foreground">
                      Read stories, browse resources, attend events. You can learn without sharing.
                    </p>
                  </div>
                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="font-semibold text-sage">Contributor</div>
                    <p className="text-sm text-muted-foreground">
                      Share one story. Connect with peer events. Show up for others.
                    </p>
                  </div>
                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="font-semibold text-sage">Facilitator</div>
                    <p className="text-sm text-muted-foreground">
                      Lead support groups, moderate discussions, mentor newcomers.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Container>
        </section>

        {/* Key Features */}
        <section className="py-20 md:py-32 bg-mist">
          <Container size="lg">
            <div className="space-y-12">
              <div className="text-center space-y-2">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate">
                  What You'll Find Here
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Anonymous Stories',
                    description: 'Honest, unfiltered stories from others going through divorce. No real names. No judgment.',
                    icon: '📖',
                  },
                  {
                    title: 'Peer Events',
                    description: 'Weekly support circles, themed discussion groups, and skill-building workshops led by community members.',
                    icon: '👫',
                  },
                  {
                    title: 'Expert Resources',
                    description: 'Vetted directory of therapists, lawyers, mediators, and other divorce professionals.',
                    icon: '🔍',
                  },
                  {
                    title: 'Moderated Safety',
                    description: 'Expert moderators review all content to keep this a truly safe space for healing.',
                    icon: '🛡️',
                  },
                ].map((feature, idx) => (
                  <Card key={idx} className="border-border bg-white">
                    <CardHeader>
                      <div className="text-3xl mb-2">{feature.icon}</div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Community Guidelines */}
        <section className="py-20 md:py-32 bg-white">
          <Container size="md">
            <div className="space-y-12">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif font-bold text-slate">
                  Community Guidelines
                </h2>
                <p className="text-muted-foreground">
                  Our principles for a safe, supportive space
                </p>
              </div>

              <Accordion type="single" collapsible className="space-y-2">
                {[
                  {
                    trigger: 'Be Respectful & Compassionate',
                    content: 'We all bring different experiences and emotions. Approach each other with kindness and understanding. This isn\'t a place to judge, blame, or shame.',
                  },
                  {
                    trigger: 'Stay Anonymous, Stay Safe',
                    content: 'Use your alias. Don\'t share identifying information. This protects you and everyone else in the community.',
                  },
                  {
                    trigger: 'No Advice, Just Support',
                    content: 'Share your experience, not "you should." We\'re here to listen and understand, not fix each other.',
                  },
                  {
                    trigger: 'What\'s Said Here, Stays Here',
                    content: 'Stories shared in our community are confidential. Don\'t share others\' stories outside of Divorce Triage.',
                  },
                  {
                    trigger: 'No Harassment or Hate',
                    content: 'Zero tolerance for harassment, discrimination, or hateful speech. We will remove it and may remove you.',
                  },
                  {
                    trigger: 'Professional Help When Needed',
                    content: 'If you\'re in crisis, this isn\'t a replacement for professional care. We provide resources and support, not therapy.',
                  },
                ].map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border border-border rounded-md px-6">
                    <AccordionTrigger>{item.trigger}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Container>
        </section>

        {/* Moderation & Safety */}
        <section className="py-20 md:py-32 bg-sage-light border-t border-border">
          <Container size="lg">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-slate">
                  Moderation & Safeguarding
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Our moderation team includes licensed therapists and trained community members who review content 24/7 to keep this a safe, respectful space.
                  </p>
                  <div className="space-y-2">
                    <p className="font-semibold text-slate">We remove:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Harassment, threats, or abuse</li>
                      <li>Identifying information (names, addresses, etc.)</li>
                      <li>Spam, self-promotion, or solicitation</li>
                      <li>Illegal content</li>
                      <li>Hate speech or discrimination</li>
                    </ul>
                  </div>
                  <p>
                    If you see something that violates our guidelines, please report it. We take safety seriously.
                  </p>
                </div>
              </div>
              <Card className="bg-white border-border">
                <CardHeader>
                  <CardTitle>Report a Problem</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    See something unsafe or against our guidelines?
                  </p>
                  <Button variant="primary" className="w-full">
                    Report Content
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    All reports are confidential and reviewed by our moderation team.
                  </p>
                </CardContent>
              </Card>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-white border-t border-border">
          <Container size="md">
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-serif font-bold text-slate">
                Ready to join?
              </h2>
              <p className="text-muted-foreground">
                All you need is an email to get started. No names, no hassle.
              </p>
              <Link href="/join">
                <Button variant="primary" size="lg">
                  Create Your Account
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
