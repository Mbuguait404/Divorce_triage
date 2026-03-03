'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function WriteStoryPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Healing',
    anonymous: true,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [previewAlias] = useState('PeacefulRiver')

  const categories = [
    'Healing',
    'Mental Health',
    'Co-parenting',
    'Finances',
    'Dating',
    'Legal Process',
    'Family Relationships',
    'Closure & Moving On',
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (!formData.content.trim()) {
      setError('Please share your story')
      setLoading(false)
      return
    }

    try {
      // TODO: Submit to API
      console.log('Submitting story:', formData)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      router.push('/stories')
    } catch (err) {
      setError('Failed to publish story. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const navLinks = [
    { label: 'The Space', href: '/the-space' },
    { label: 'Events', href: '/events' },
    { label: 'Resources', href: '/resources' },
  ]

  const wordCount = formData.content.trim().split(/\s+/).length
  const readTime = Math.ceil(wordCount / 200)

  return (
    <>
      <Header navLinks={navLinks} isAuthenticated />
      <main className="flex flex-col min-h-screen">
        {/* Hero */}
        <section className="py-12 md:py-16 bg-sage-light border-b border-border">
          <Container size="lg">
            <div className="max-w-2xl space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate">
                Share Your Story
              </h1>
              <p className="text-lg text-muted-foreground">
                Your anonymous story could help someone else feel less alone. Take your time. Be honest. Be yourself.
              </p>
            </div>
          </Container>
        </section>

        {/* Form */}
        <section className="flex-1 py-12 bg-white">
          <Container size="md">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Tell Your Story</CardTitle>
                    <CardDescription>
                      All fields except title are required. Your story will be reviewed by our moderators before publishing.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Title */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Title (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Give your story a title..."
                          maxLength={100}
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          {formData.title.length}/100
                        </p>
                      </div>

                      {/* Category */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Category
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-sage"
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Content */}
                      <div>
                        <div className="flex items-baseline justify-between mb-2">
                          <label className="block text-sm font-medium text-foreground">
                            Your Story
                          </label>
                          <span className="text-xs text-muted-foreground">
                            {wordCount} words {readTime > 0 && `• ${readTime} min read`}
                          </span>
                        </div>
                        <textarea
                          required
                          placeholder="Share what's on your heart. This is your space to be honest and raw. Formatting tip: Separate paragraphs with blank lines."
                          value={formData.content}
                          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                          rows={12}
                          className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage resize-none"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Share as much or as little as you want. There's no word limit.
                        </p>
                      </div>

                      {/* Anonymous Toggle */}
                      <div className="flex items-center gap-3 p-4 bg-sage-light rounded-lg">
                        <input
                          type="checkbox"
                          id="anonymous"
                          checked={formData.anonymous}
                          onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                          className="cursor-pointer"
                        />
                        <label htmlFor="anonymous" className="cursor-pointer flex-1">
                          <p className="font-medium text-foreground">Posted anonymously</p>
                          <p className="text-xs text-muted-foreground">
                            Your name is never visible. Only your alias.
                          </p>
                        </label>
                      </div>

                      {/* Error */}
                      {error && (
                        <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
                          {error}
                        </div>
                      )}

                      {/* Submit Buttons */}
                      <div className="flex gap-3 pt-6 border-t border-border">
                        <Link href="/stories" className="flex-1">
                          <Button variant="outline" size="lg" className="w-full">
                            Cancel
                          </Button>
                        </Link>
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          className="flex-1"
                          disabled={loading || !formData.content.trim()}
                        >
                          {loading ? 'Publishing...' : 'Publish Story'}
                        </Button>
                      </div>

                      <p className="text-xs text-muted-foreground text-center">
                        By publishing, you agree to our community guidelines and consent to moderation review.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Preview Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-32 space-y-6">
                  <Card className="border-border bg-mist">
                    <CardHeader>
                      <CardTitle className="text-base">Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {formData.title && (
                        <div>
                          <p className="text-sm font-semibold text-slate line-clamp-2">
                            {formData.title}
                          </p>
                        </div>
                      )}
                      
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Category</p>
                        <p className="text-sm font-medium text-foreground">
                          {formData.category}
                        </p>
                      </div>

                      <div className="border-t border-border pt-4">
                        <p className="text-xs text-muted-foreground mb-2">Posted By</p>
                        <div className="inline-flex items-center px-3 py-1 bg-sage-light text-sage rounded-full text-sm font-medium">
                          {previewAlias}
                        </div>
                      </div>

                      {readTime > 0 && (
                        <div className="border-t border-border pt-4">
                          <p className="text-xs text-muted-foreground mb-1">Estimated Reading Time</p>
                          <p className="text-sm font-medium text-foreground">
                            {readTime} minute{readTime !== 1 ? 's' : ''}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="border-border bg-sage-light/50">
                    <CardContent className="pt-6">
                      <div className="space-y-3 text-sm">
                        <p className="font-semibold text-foreground">
                          What happens next?
                        </p>
                        <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                          <li>Your story will be reviewed by our moderators (24-48 hours)</li>
                          <li>You'll receive an email when it's published</li>
                          <li>You can edit or delete it anytime from your profile</li>
                        </ol>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
