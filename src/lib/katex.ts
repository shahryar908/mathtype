import katex from 'katex';

const RENDER_OPTIONS: katex.KatexOptions = {
  throwOnError: false,
  strict: 'ignore',
  trust: false,
  errorColor: '#ef4444',
};

// MathLive serializes unfilled slots as \placeholder{...}; KaTeX does not
// know that command, so render them as an empty box instead.
const PLACEHOLDER_PATTERN = /\\placeholder\{[^{}]*\}/g;

function prepareForRendering(latex: string): string {
  return latex.replace(PLACEHOLDER_PATTERN, '\\Box ');
}

/**
 * Render a LaTeX string to HTML with KaTeX.
 * Safe on the server and in the browser; never throws.
 */
export function renderKatex(latex: string, displayMode = false): string {
  const source = latex ?? '';
  if (!source.trim()) return '';
  try {
    return katex.renderToString(prepareForRendering(source), {
      ...RENDER_OPTIONS,
      displayMode,
    });
  } catch {
    return '<span style="color:#ef4444">Rendering error</span>';
  }
}

/**
 * Strict check used for the equation info panel.
 */
export function isValidLatex(latex: string): boolean {
  const source = latex ?? '';
  if (!source.trim()) return true;
  try {
    katex.renderToString(prepareForRendering(source), {
      throwOnError: true,
      strict: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}
