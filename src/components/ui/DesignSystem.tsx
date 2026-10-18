/**
 * DesignSystem.tsx — Visual showcase of the brand design system.
 * Drop this on any route (e.g. /design) for a living style guide.
 */
import React from 'react';
import { Button } from './Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './Card';
import { Input } from './Input';
import { Badge } from './Badge';

const SearchIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
  </svg>
);

const ArrowRight = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
  </svg>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-14">
    <div className="flex items-center gap-4 mb-6">
      <h2 className="text-xl font-display font-semibold text-[var(--text-primary)]">{title}</h2>
      <div className="flex-1 h-px bg-[var(--border-color)]" />
    </div>
    {children}
  </section>
);

export const DesignSystem = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] py-16">
      {/* Hero mesh background demo */}
      <div className="hero-bg pb-16">
        <div className="section-container content-wide">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex mb-4">
              <Badge variant="gradient" dot>Design System v1.0</Badge>
            </div>
            <h1 className="heading-display mb-4">
              <span className="gradient-text">Brand Design System</span>
            </h1>
            <p className="large text-[var(--text-muted)] max-w-xl mx-auto text-balance">
              A premium SaaS design language built on five brand colors, built for
              scale and accessibility.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <Button variant="hero" size="lg" icon={<ArrowRight />} iconPosition="right">
                Get Started
              </Button>
              <Button variant="secondary" size="lg">
                View Docs
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container content-wide pt-14">

        {/* ── Color Palette ──────────────────────────────── */}
        <Section title="Color Palette">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { label: 'Primary',   color: '#1a7fe8', cls: 'bg-[#1a7fe8]' },
              { label: 'Violet',    color: '#7243f4', cls: 'bg-[#7243f4]' },
              { label: 'Pink',      color: '#e30ce4', cls: 'bg-[#e30ce4]' },
              { label: 'Blue',      color: '#1fb2f3', cls: 'bg-[#1fb2f3]' },
              { label: 'Sky',       color: '#38d1ff', cls: 'bg-[#38d1ff]' },
            ].map(({ label, color, cls }) => (
              <div key={color} className="card p-4 text-center">
                <div className={`${cls} h-14 rounded-xl mb-3 shadow-sm`} />
                <p className="text-sm font-semibold text-[var(--text-primary)]">{label}</p>
                <p className="text-xs text-[var(--text-muted)] font-mono mt-0.5">{color}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {[
              { label: 'gradient-primary',  cls: 'bg-gradient-primary' },
              { label: 'gradient-hero',     cls: 'bg-gradient-hero' },
              { label: 'gradient-spectrum', cls: 'bg-gradient-spectrum' },
            ].map(({ label, cls }) => (
              <div key={label} className="card p-4">
                <div className={`${cls} h-10 rounded-lg mb-3`} />
                <p className="text-xs font-mono text-[var(--text-muted)]">{label}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Typography ─────────────────────────────────── */}
        <Section title="Typography">
          <Card>
            <CardContent>
              <h1 className="mb-2">Heading 1 — Poppins Bold</h1>
              <h2 className="mb-2">Heading 2 — Poppins Bold</h2>
              <h3 className="mb-2">Heading 3 — Poppins Bold</h3>
              <h4 className="mb-2">Heading 4 — Poppins Semibold</h4>
              <h5 className="mb-2">Heading 5 — Poppins Semibold</h5>
              <h6 className="mb-4">Heading 6 — Poppins Semibold</h6>
              <p className="mb-2">
                Body — Inter Regular. The quick brown fox jumps over the lazy dog.
                Built for modern SaaS with clean whitespace and excellent legibility.
              </p>
              <p className="large mb-2">
                Large body text — great for lead paragraphs and hero sub-headings.
              </p>
              <small>Small / caption text — used for hints, labels, and metadata.</small>
              <div className="mt-4">
                <h2 className="gradient-text">Gradient Headline Text</h2>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* ── Buttons ────────────────────────────────────── */}
        <Section title="Buttons">
          <div className="flex flex-wrap gap-3 mb-6">
            <Button variant="primary">Primary</Button>
            <Button variant="hero">Hero CTA</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="sky">Sky</Button>
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="primary" loading>Loading</Button>
          </div>
          <div className="flex flex-wrap gap-3 mb-6">
            <Button variant="primary" size="xs">Extra Small</Button>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="primary" size="xl">Extra Large</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" icon={<SearchIcon />}>With Icon Left</Button>
            <Button variant="secondary" icon={<ArrowRight />} iconPosition="right">
              Icon Right
            </Button>
            <Button variant="hero" size="lg" icon={<ArrowRight />} iconPosition="right" fullWidth>
              Full Width Hero
            </Button>
          </div>
        </Section>

        {/* ── Cards ──────────────────────────────────────── */}
        <Section title="Cards">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>
                  Clean surface with a subtle border and shadow. Ideal for content blocks.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-muted)]">Card body content goes here.</p>
              </CardContent>
              <CardFooter>
                <Button variant="primary" size="sm">Action</Button>
                <Button variant="ghost" size="sm">Cancel</Button>
              </CardFooter>
            </Card>

            <Card variant="hover">
              <CardHeader>
                <Badge variant="primary" dot className="mb-3">Hoverable</Badge>
                <CardTitle>Hover Card</CardTitle>
                <CardDescription>
                  Lifts on hover with a branded shadow and border highlight.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-muted)]">Hover over me to see the effect.</p>
              </CardContent>
            </Card>

            <Card variant="featured">
              <CardHeader>
                <Badge variant="gradient" dot className="mb-3">Featured</Badge>
                <CardTitle>Featured Card</CardTitle>
                <CardDescription>
                  Highlighted with a primary ring and glow shadow for CTAs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-muted)]">Use for pricing plans, featured content.</p>
              </CardContent>
              <CardFooter>
                <Button variant="hero" size="sm" fullWidth>Get Started</Button>
              </CardFooter>
            </Card>

            <Card variant="gradient" className="sm:col-span-2">
              <CardTitle>Gradient Card</CardTitle>
              <CardDescription className="mt-1">
                Subtle gradient background using brand colors — perfect for stats, metrics, and callouts.
              </CardDescription>
              <div className="grid grid-cols-3 gap-4 mt-4">
                {[['99.9%', 'Uptime SLA'], ['50ms', 'P99 Latency'], ['10M+', 'API Calls/day']].map(
                  ([value, label]) => (
                    <div key={label} className="text-center">
                      <p className="text-2xl font-bold font-display gradient-text">{value}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{label}</p>
                    </div>
                  )
                )}
              </div>
            </Card>

            <Card variant="glass" className="bg-gradient-primary text-white">
              <CardTitle className="text-white">Glass Card</CardTitle>
              <CardDescription className="!text-white/70 mt-1">
                Glassmorphism style — backdrop blur with semi-transparent background.
              </CardDescription>
            </Card>
          </div>
        </Section>

        {/* ── Inputs ─────────────────────────────────────── */}
        <Section title="Form Inputs">
          <Card>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Email address" type="email" placeholder="you@company.com" />
              <Input label="Password"     type="password" placeholder="••••••••" hint="Min. 8 characters" />
              <Input
                label="Search"
                placeholder="Search services…"
                leftIcon={<SearchIcon />}
              />
              <Input
                label="With error"
                placeholder="Invalid input"
                error="This field is required."
                defaultValue="bad input"
              />
              <Input
                label="Success state"
                placeholder="Valid input"
                success
                defaultValue="valid@email.com"
              />
              <Input label="Disabled" placeholder="Can't edit this" disabled defaultValue="Readonly value" />
            </div>
          </Card>
        </Section>

        {/* ── Badges ─────────────────────────────────────── */}
        <Section title="Badges">
          <Card>
            <div className="flex flex-wrap gap-3">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="sky">Sky</Badge>
              <Badge variant="pink">Pink</Badge>
              <Badge variant="gradient">Gradient</Badge>
              <Badge variant="primary" dot>Active</Badge>
              <Badge variant="sky" dot>Online</Badge>
              <Badge variant="pink" dot>New</Badge>
            </div>
          </Card>
        </Section>

        {/* ── Animations ─────────────────────────────────── */}
        <Section title="Animations">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'animate-fade-in',   cls: 'animate-fade-in' },
              { label: 'animate-fade-in-up', cls: 'animate-fade-in-up' },
              { label: 'animate-scale-in',  cls: 'animate-scale-in' },
              { label: 'animate-slide-up',  cls: 'animate-slide-up' },
            ].map(({ label, cls }) => (
              <div key={label} className={`card text-center py-6 ${cls}`}>
                <p className="text-xs font-mono text-[var(--text-muted)]">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <div className="card flex items-center justify-center py-8">
              <div className="w-12 h-12 rounded-full bg-gradient-primary animate-float shadow-glow" />
            </div>
            <div className="card flex items-center justify-center py-8">
              <div className="w-12 h-12 rounded-full bg-gradient-hero animate-pulse-glow" />
            </div>
            <div className="card flex items-center justify-center py-8 overflow-hidden">
              <div
                className="w-full h-8 rounded-lg bg-gradient-animate bg-[length:400%_400%] animate-gradient"
                aria-label="Animated gradient"
              />
            </div>
          </div>
        </Section>

        {/* ── Dark Mode Note ──────────────────────────────── */}
        <Section title="Dark Mode">
          <Card>
            <p className="text-sm text-[var(--text-muted)]">
              Toggle dark mode by adding or removing the <code>dark</code> class on the{' '}
              <code>&lt;html&gt;</code> element. All components automatically adapt using CSS custom
              properties and Tailwind's <code>dark:</code> variant.
            </p>
            <div className="mt-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => document.documentElement.classList.toggle('dark')}
              >
                Toggle Dark Mode
              </Button>
            </div>
          </Card>
        </Section>

      </div>
    </div>
  );
};
