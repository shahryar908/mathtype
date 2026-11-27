'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroEditor = dynamic(() => import('@/components/home/hero-editor'), {
  ssr: false,
  loading: () => (
    <div className="h-[260px] animate-pulse rounded-2xl border bg-muted/40" aria-hidden="true" />
  ),
});

const HIGHLIGHTS = ['100% free', 'No sign-up', 'Export PNG, SVG & PDF', 'Works in your browser'];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(var(--primary)/0.08),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-fuchsia-500/10 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:pb-24 lg:pt-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
            Free MathType alternative
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Write Mathematics
            <br />
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Without Limits.
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Create beautiful mathematical equations for assignments, notes and research —
            completely free. Type naturally, pick from hundreds of symbols, and export to LaTeX,
            images or PDF in one click.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="gradient">
              <Link href="/editor">
                Start Writing
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how">See how it works</Link>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CircleCheck className="size-4 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroEditor />
      </div>
    </section>
  );
}
