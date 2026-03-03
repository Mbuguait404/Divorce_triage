'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type OnboardingStep = 'email' | 'alias' | 'preferences' | 'complete'

interface OnboardingState {
  email: string
  alias: string
  topics: string[]
  participationLevel: 'observer' | 'contributor' | 'facilitator'
}

export default function JoinPage() {
  const [step, setStep] = useState<OnboardingStep>('email')
  const [state, setState] = useState<OnboardingState>({
    email: '',
    alias: '',
    topics: [],
    participationLevel: 'observer',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // TODO: Integrate with NextAuth.js magic link flow
      // For now, just move to alias step
      setStep('alias')
    } catch (err) {
      setError('Failed to send magic link. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const generateAlias = () => {
    const adjectives = ['Calm', 'Brave', 'Hopeful', 'Peaceful', 'Rising', 'Gentle', 'Wise', 'Strong', 'Serene']
    const nouns = ['Oak', 'River', 'Path', 'Light', 'Heart', 'Wing', 'Star', 'Spring', 'Stone']
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
    const noun = nouns[Math.floor(Math.random() * nouns.length)]
    const num = Math.floor(Math.random() * 1000)
    return `${adj}${noun}${num}`
  }

  const topicOptions = [
    'Co-parenting',
    'Finances',
    'Healing & Mental Health',
    'Dating After Divorce',
    'Legal Process',
    'Family Relationships',
    'Self-Care',
    'Closure & Moving On',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-light via-white to-mist flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-sm">DT</span>
            </div>
            <span className="font-serif font-bold text-foreground">Divorce Triage</span>
          </Link>
          <h1 className="text-3xl font-serif font-bold text-slate mb-2">
            {step === 'email' && 'Join Divorce Triage'}
            {step === 'alias' && 'Choose Your Alias'}
            {step === 'preferences' && 'Tell Us About You'}
            {step === 'complete' && "You're All Set"}
          </h1>
          <p className="text-muted-foreground">
            {step === 'email' && 'Start your recovery journey anonymously'}
            {step === 'alias' && 'Your private identity in our community'}
            {step === 'preferences' && 'Help us personalize your experience'}
            {step === 'complete' && 'Welcome to the community'}
          </p>
        </div>

        {/* Progress Indicator */}
        {step !== 'complete' && (
          <div className="flex gap-2 mb-8">
            {(['email', 'alias', 'preferences'] as const).map((s, idx) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-colors ${step === s || ['alias', 'preferences'].includes(step) && step !== 'email'
                    ? 'bg-sage'
                    : 'bg-mist'
                  }`}
              />
            ))}
          </div>
        )}

        {/* Email Step */}
        {step === 'email' && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Create Your Account</CardTitle>
              <CardDescription>
                We'll send a magic link to your email. No password needed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={state.email}
                    onChange={(e) => setState({ ...state, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                </div>
                {error && (
                  <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
                    {error}
                  </div>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Magic Link'}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Already have an account?{' '}
                  <Link href="/sign-in" className="text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Alias Step */}
        {step === 'alias' && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Your Anonymous Alias</CardTitle>
              <CardDescription>
                This is how others will know you. You can change it once.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-sage-light p-4 rounded-lg flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Your Alias</p>
                  <p className="text-lg font-semibold text-slate">{state.alias || 'GeneratedAlias'}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setState({ ...state, alias: generateAlias() })}
                >
                  Regenerate
                </Button>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Custom Alias (optional)
                </label>
                <input
                  type="text"
                  value={state.alias}
                  onChange={(e) => setState({ ...state, alias: e.target.value })}
                  placeholder={generateAlias()}
                  className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-sage"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Letters and numbers only, 3-20 characters
                </p>
              </div>

              <div className="bg-mist p-3 rounded-md text-sm text-muted-foreground space-y-1">
                <p className="font-semibold text-foreground">Privacy Note:</p>
                <p>Your real name is never visible to other members. Only your alias.</p>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => setStep('email')}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    if (!state.alias) {
                      setState({ ...state, alias: generateAlias() })
                    }
                    setStep('preferences')
                  }}
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Preferences Step */}
        {step === 'preferences' && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Personalize Your Experience</CardTitle>
              <CardDescription>
                This helps us recommend relevant content and events.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Topics Interested In
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {topicOptions.map((topic) => (
                    <Button
                      key={topic}
                      variant={state.topics.includes(topic) ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setState({
                          ...state,
                          topics: state.topics.includes(topic)
                            ? state.topics.filter((t) => t !== topic)
                            : [...state.topics, topic],
                        })
                      }}
                      className="justify-start"
                    >
                      {state.topics.includes(topic) ? '✓ ' : ''}{topic}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  How Would You Like to Participate?
                </label>
                <div className="space-y-2">
                  {[
                    {
                      value: 'observer' as const,
                      label: 'Observer',
                      desc: 'Read and listen only',
                    },
                    {
                      value: 'contributor' as const,
                      label: 'Contributor',
                      desc: 'Share your story, join discussions',
                    },
                    {
                      value: 'facilitator' as const,
                      label: 'Facilitator',
                      desc: 'Lead events and mentor others',
                    },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center p-3 rounded-md border border-border cursor-pointer hover:bg-mist transition-colors"
                    >
                      <input
                        type="radio"
                        name="participation"
                        value={option.value}
                        checked={state.participationLevel === option.value}
                        onChange={(e) =>
                          setState({
                            ...state,
                            participationLevel: e.target.value as typeof state.participationLevel,
                          })
                        }
                        className="mr-3"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{option.label}</p>
                        <p className="text-xs text-muted-foreground">{option.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => setStep('alias')}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={() => setStep('complete')}
                >
                  Create Account
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Complete Step */}
        {step === 'complete' && (
          <Card className="border-border border-green-200 bg-gradient-to-br from-sage-light to-white">
            <CardHeader>
              <CardTitle className="text-center">Welcome to Divorce Triage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
              <div className="text-4xl">🎉</div>

              <div className="space-y-2">
                <p className="font-semibold text-slate">You're all set, {state.alias}!</p>
                <p className="text-muted-foreground">
                  Your account is created and ready to use. Here's what you can do next:
                </p>
              </div>

              <div className="bg-white border border-border rounded-lg p-4 space-y-3 text-left">
                <div className="flex gap-3">
                  <div className="text-xl">📖</div>
                  <div>
                    <p className="font-semibold text-foreground">Explore Stories</p>
                    <p className="text-xs text-muted-foreground">
                      Read anonymous stories from others
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-xl">👥</div>
                  <div>
                    <p className="font-semibold text-foreground">Join Events</p>
                    <p className="text-xs text-muted-foreground">
                      Participate in peer support circles
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-xl">🔍</div>
                  <div>
                    <p className="font-semibold text-foreground">Find Resources</p>
                    <p className="text-xs text-muted-foreground">
                      Connect with vetted professionals
                    </p>
                  </div>
                </div>
              </div>

              <Link href="/stories" className="block">
                <Button variant="primary" size="lg" className="w-full">
                  Go to Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
