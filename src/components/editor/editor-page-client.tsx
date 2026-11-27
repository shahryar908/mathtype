'use client';

import dynamic from 'next/dynamic';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

// MathLive registers a custom element and needs the DOM, so the whole
// workspace is rendered client-only.
const EditorWorkspace = dynamic(() => import('@/components/editor/editor-workspace'), {
  ssr: false,
  loading: () => <EditorSkeleton />,
});

function EditorSkeleton() {
  return (
    <main
      className="mx-auto w-full max-w-[1600px] px-3 py-4 sm:px-6"
      aria-busy="true"
      aria-label="Loading the equation editor"
    >
      <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)_360px]">
        <div className="order-2 h-96 animate-pulse rounded-xl bg-muted/50 lg:order-1" />
        <div className="order-1 space-y-4 lg:order-2">
          <div className="h-10 animate-pulse rounded-lg bg-muted/50" />
          <div className="h-80 animate-pulse rounded-xl bg-muted/40" />
        </div>
        <div className="order-3 space-y-4">
          <div className="h-52 animate-pulse rounded-xl bg-muted/50" />
          <div className="h-64 animate-pulse rounded-xl bg-muted/40" />
        </div>
      </div>
    </main>
  );
}

export function EditorPageClient() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <EditorWorkspace />
      <Footer />
    </div>
  );
}
