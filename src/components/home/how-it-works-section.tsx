import Link from 'next/link';
import { ArrowRight, MousePointerClick, SlidersHorizontal, Download } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const STEPS = [
  {
    icon: MousePointerClick,
    step: '01',
    title: 'Type or click your math',
    description:
      'Write naturally on the keyboard — LaTeX commands convert as you type — or pick fractions, integrals and matrices from the sidebar.',
  },
  {
    icon: SlidersHorizontal,
    step: '02',
    title: 'Edit with full control',
    description:
      'Move the cursor with arrows, hop between placeholders with Tab, nest structures as deep as you like, and undo anything.',
  },
  {
    icon: Download,
    step: '03',
    title: 'Copy or export anywhere',
    description:
      'Grab the LaTeX, copy MathML straight into Word or Google Docs, or download a crisp PNG, SVG or PDF for your assignment.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how" className="scroll-mt-20 border-t bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
          <p className="mt-4 text-muted-foreground">
            Three steps from an empty page to an equation you can hand in.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <Card key={step.step} className="relative overflow-hidden">
              <CardContent className="p-6">
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-3 select-none text-7xl font-bold text-muted/30"
                >
                  {step.step}
                </span>
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <step.icon className="size-5" />
                </div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild size="lg" variant="gradient">
            <Link href="/editor">
              Open the editor
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
