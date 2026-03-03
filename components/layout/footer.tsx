import React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface FooterLink {
  label: string
  href: string
}

interface FooterProps {
  className?: string
  links?: FooterLink[]
}

export function Footer({ className, links }: FooterProps) {
  const defaultLinks: FooterLink[] = [
    { label: 'About', href: '/about' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Contact', href: '/contact' },
  ]

  const footerLinks = links || defaultLinks

  return (
    <footer className={cn('w-full border-t border-border bg-mist', className)}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold">DT</span>
              </div>
              <span className="font-serif font-bold text-foreground">Divorce Triage</span>
            </div>
            <p className="text-sm text-muted-foreground">
              A safe, private community for divorce recovery and peer support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/the-space" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  The Space
                </Link>
              </li>
              <li>
                <Link href="/stories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Stories
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Need help? We're here for you.
            </p>
            <Link href="mailto:support@divorcetr iage.com" className="text-sm text-primary hover:underline">
              support@divorcetr iage.com
            </Link>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Divorce Triage. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with care for recovery.
          </p>
        </div>
      </div>
    </footer>
  )
}
