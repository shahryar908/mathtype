import type { Metadata } from 'next';
import { EditorPageClient } from '@/components/editor/editor-page-client';

export const metadata: Metadata = {
  title: 'Equation Editor',
  description:
    'Write, edit and export mathematical equations. Real-time LaTeX, hundreds of symbols, PNG, SVG and PDF export — free and without sign-up.',
};

export default function EditorPage() {
  return <EditorPageClient />;
}
