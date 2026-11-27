import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { renderKatex } from '@/lib/katex';
import { MATH_TEMPLATES } from '@/lib/math-templates';

const SHOWCASE_IDS = ['quadratic-formula', 'euler-identity', 'fourier-transform', 'bayes-theorem'];

export function TemplatesShowcase() {
  const templates = SHOWCASE_IDS.map((id) =>
    MATH_TEMPLATES.find((template) => template.id === id),
  ).filter((template): template is NonNullable<typeof template> => Boolean(template));

  return (
    <section id="templates" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Start from a famous formula
          </h2>
          <p className="mt-4 text-muted-foreground">
            The full editor ships with a library of ready-made templates — load one and adapt it in
            seconds.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {templates.map((template) => (
            <Card key={template.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold">{template.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{template.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {template.category}
                  </span>
                </div>
                <div
                  className="mt-4 overflow-x-auto rounded-lg bg-muted/60 px-4 py-3 text-center"
                  dangerouslySetInnerHTML={{ __html: renderKatex(template.latex, true) }}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Browse all templates in the editor
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
