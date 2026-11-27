import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section className="border-t">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-14 text-center shadow-2xl shadow-indigo-500/20 sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_20%,rgba(255,255,255,0.18),transparent)]"
          />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your next assignment starts here
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Open the editor and write your first equation in seconds. Free forever, no account,
            export as PNG, SVG or PDF.
          </p>
          <div className="relative mt-8">
            <Button asChild size="lg" className="bg-white text-indigo-600 shadow-lg hover:bg-white/90">
              <Link href="/editor">
                Start Writing
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
