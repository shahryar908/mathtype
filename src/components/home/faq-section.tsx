'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQS = [
  {
    question: 'Is MathStudio really free?',
    answer:
      'Yes — completely. There is no premium tier, no watermark, no export limit and no account. MathStudio is built entirely with open-source tools (MathLive and KaTeX) and runs in your browser, so there is nothing to pay for.',
  },
  {
    question: 'Do I need to register or sign in?',
    answer:
      'Never. Open the editor and start writing. Your current equation, recent symbols and history are saved locally in your browser, so you can close the tab and pick up where you left off on the same device.',
  },
  {
    question: 'Can I paste equations into Word or Google Docs?',
    answer:
      'Yes. Use the “Copy MathML” button in the LaTeX panel, then paste into Word or Google Docs — the equation arrives as an editable equation object, not a flat image. For slides or docs without MathML support, copy the equation as an image instead.',
  },
  {
    question: 'Which export formats are supported?',
    answer:
      'LaTeX (always, live), MathML, PNG and SVG images for the web and slides, and a print-ready PDF. All exports contain the fully rendered equation at high resolution — no watermarks.',
  },
  {
    question: 'Do I need to know LaTeX?',
    answer:
      'No. You can build any expression by clicking symbols in the sidebar, and the virtual keyboard covers mobile. That said, if you already type LaTeX, the editor understands it: type \\frac, \\sqrt or \\int and watch it turn into math as you go.',
  },
  {
    question: 'Does it work on tablets and phones?',
    answer:
      'Yes. The layout adapts to small screens and MathLive shows a math-aware virtual keyboard on touch devices, so you can write and edit equations without a physical keyboard.',
  },
  {
    question: 'Is my work uploaded anywhere?',
    answer:
      'No. All rendering, exporting and history happen locally in your browser. Nothing is sent to a server, which is also why MathStudio keeps working even if you go offline after loading the page.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-t bg-muted/30">
      <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-4 text-muted-foreground">
            Everything students usually want to know before writing their first equation.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-10 rounded-xl border bg-card px-5">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="text-sm sm:text-base">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
