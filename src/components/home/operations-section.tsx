import { Card, CardContent } from '@/components/ui/card';
import { renderKatex } from '@/lib/katex';

interface OperationTile {
  name: string;
  samples: string[];
}

const OPERATIONS: OperationTile[] = [
  { name: 'Fractions', samples: ['\\frac{a}{b}', '\\frac{\\frac{1}{2}}{x}'] },
  { name: 'Exponents & subscripts', samples: ['x^{n}', 'a_{i}^{2}'] },
  { name: 'Roots & radicals', samples: ['\\sqrt{x}', '\\sqrt[3]{x^{2}+1}'] },
  { name: 'Calculus', samples: ['\\frac{d}{dx}x^{2}=2x', '\\frac{\\partial f}{\\partial x}'] },
  { name: 'Integrals', samples: ['\\int_{0}^{1}x\\,dx', '\\oint_{C}f(z)\\,dz'] },
  { name: 'Limits', samples: ['\\lim_{x\\to\\infty}\\frac{1}{x}', '\\lim_{x\\to0^{+}}f(x)'] },
  { name: 'Summations & products', samples: ['\\sum_{i=1}^{n}i', '\\prod_{k=1}^{n}k'] },
  {
    name: 'Matrices',
    samples: [
      '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}',
      '\\det\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}',
    ],
  },
  { name: 'Greek letters', samples: ['\\alpha\\beta\\gamma', '\\Gamma\\Delta\\Sigma'] },
  { name: 'Trigonometry', samples: ['\\sin^{2}\\theta+\\cos^{2}\\theta', '\\arctan x'] },
  { name: 'Set theory', samples: ['A\\cup B', 'x\\in\\mathbb{R}'] },
  { name: 'Probability & statistics', samples: ['P(A\\mid B)', '\\bar{x},\\ \\sigma^{2}'] },
  { name: 'Geometry', samples: ['\\angle ABC', 'a^{2}+b^{2}=c^{2}'] },
  { name: 'Logic', samples: ['P\\Rightarrow Q', '\\forall\\epsilon>0'] },
];

export function OperationsSection() {
  return (
    <section id="operations" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Every branch of math, one editor
          </h2>
          <p className="mt-4 text-muted-foreground">
            From arithmetic to analysis — each structure below (and many more) is available in the
            symbol library and inserts as editable math.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {OPERATIONS.map((tile) => (
            <Card key={tile.name} className="bg-card/60">
              <CardContent className="p-5">
                <h3 className="text-sm font-semibold">{tile.name}</h3>
                <div className="mt-3 space-y-1.5">
                  {tile.samples.map((sample) => (
                    <div
                      key={sample}
                      className="overflow-x-auto rounded-md bg-muted/60 px-3 py-2 text-center"
                      dangerouslySetInnerHTML={{ __html: renderKatex(sample, true) }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
