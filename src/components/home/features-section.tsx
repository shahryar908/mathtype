import {
  Code2,
  FileDown,
  Keyboard,
  ShieldCheck,
  Sigma,
  ClipboardCopy,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const FEATURES = [
  {
    icon: Code2,
    title: 'Real-time LaTeX',
    description:
      'Every keystroke produces clean LaTeX instantly. Copy it straight into Overleaf, Moodle, Notion or any document that speaks math.',
  },
  {
    icon: Sigma,
    title: '300+ symbols & structures',
    description:
      'Fractions, roots, integrals, matrices, Greek letters, logic and more — every button inserts real, editable math.',
  },
  {
    icon: FileDown,
    title: 'Professional exports',
    description:
      'Download your equations as PNG, SVG or PDF, ready for assignments, slides and print. White or dark background.',
  },
  {
    icon: ClipboardCopy,
    title: 'Paste anywhere',
    description:
      'Copy MathML to paste editable equations into Microsoft Word and Google Docs, or copy a crisp image for slides.',
  },
  {
    icon: Keyboard,
    title: 'Keyboard-first editing',
    description:
      'Type LaTeX naturally — \\frac, \\sqrt, \\int convert as you go. Tab hops between placeholders; Ctrl+Z steps back.',
  },
  {
    icon: ShieldCheck,
    title: 'Free & private',
    description:
      'No account, no paywall, no server round-trip. Your equations and history stay in your browser storage.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 border-t bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to write math
          </h2>
          <p className="mt-4 text-muted-foreground">
            A focused, professional editor built for real coursework — not a toy demo.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
