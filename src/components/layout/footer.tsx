import Link from 'next/link';
import { Logo } from '@/components/layout/logo';

const PRODUCT_LINKS = [
  { href: '/editor', label: 'Equation Editor' },
  { href: '/#features', label: 'Features' },
  { href: '/#operations', label: 'Symbol Library' },
  { href: '/#how', label: 'How It Works' },
  { href: '/#faq', label: 'FAQ' },
];

const RESOURCES_LINKS = [
  { href: '/editor', label: 'Template Library' },
  { href: '/#operations', label: 'Supported Math' },
  { href: '/#faq', label: 'Keyboard Shortcuts' },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A free, professional equation editor for students, teachers and researchers.
              No account, no installs — your work never leaves the browser.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Product</h3>
            <ul className="space-y-2 text-sm">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm">
              {RESOURCES_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Built with</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Next.js &amp; TypeScript</li>
              <li>MathLive editing engine</li>
              <li>KaTeX rendering</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 MathStudio. Free forever.</p>
          <p>Made for students, teachers and researchers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
