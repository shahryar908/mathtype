# MathStudio — Free Online Math Equation Editor

**Write Mathematics Without Limits.**

MathStudio is a free, professional alternative to MathType. Students, teachers and
researchers can write mathematical equations, prepare assignments, take notes and export
formulas — with no account, no paywall and no server round-trips. Everything runs
in the browser.

## Features

- **Real equation editing** powered by [MathLive](https://mathlive.io) — type naturally,
  navigate with the cursor, edit nested structures, use multiple lines (`Shift+Enter`).
- **300+ symbols and structures** in a categorized, searchable library: fractions,
  exponents, roots, algebra, calculus, trigonometry, limits, summations, integrals,
  matrices (including a custom-dimension builder), Greek letters, relations, set theory,
  probability & statistics, geometry and logic.
- **Live LaTeX output** with one-click copy, plus **MathML copy** that pastes as a
  native, editable equation in Microsoft Word and Google Docs.
- **KaTeX live preview** with automatic validity checking.
- **Real exports**: high-resolution PNG (3×), self-contained SVG (fonts embedded),
  single-page PDF, and copy-as-image to the clipboard.
- **Template library**: quadratic formula, Pythagorean theorem, Euler's identity,
  Fourier transform, Taylor series, Bayes' theorem and more — load with *replace*
  or *insert at cursor* mode.
- **Works offline after load** — all rendering, editing and exporting happen locally.
- **Autosave & history** — your current equation, recent symbols, recent templates and
  recent equations are stored in `localStorage`, so you can close the tab and continue later.
- **Dark mode**, keyboard shortcuts (`Ctrl+/` opens the shortcut reference) and a
  responsive layout for tablets and phones (MathLive shows a math-aware virtual keyboard
  on touch devices).

## Tech Stack

| Purpose | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) + TypeScript (strict) |
| Styling | Tailwind CSS v4, shadcn/ui-style components (Radix primitives) |
| Math editing | MathLive (custom `<math-field>` element) |
| Math rendering & preview | KaTeX |
| Icons | Lucide React |
| PDF export | jsPDF (dynamically imported) |
| Notifications | Sonner |

No environment variables, no backend, no authentication — the app is 100% frontend
and deploys to Vercel's free tier as-is.

## Getting Started

**Requirements:** Node.js 18.18+ (Node 20+ recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open <http://localhost:3000> — the editor lives at <http://localhost:3000/editor>.

### Production build

```bash
npm run build   # compiles, type-checks and lints
npm run start   # serves the production build on http://localhost:3000
```

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — keep the defaults (no environment variables needed).
4. Click **Deploy**.

Or with the CLI:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

## Project Structure

```
src/
  app/
    page.tsx                # Home (hero with live editor, features, FAQ, CTA)
    editor/page.tsx         # Equation editor route (metadata + client wrapper)
    layout.tsx              # Fonts, theme provider, KaTeX CSS, toaster
    globals.css             # Tailwind v4 theme tokens + mathfield styling
    icon.svg                # Favicon

  components/
    layout/                 # Navbar, Footer, Logo
    home/                   # Hero (with interactive editor demo), sections, FAQ
    editor/
      editor-workspace.tsx  # Orchestrates the three-pane editor
      equation-editor.tsx  # The MathLive math-field host card
      math-toolbar.tsx      # Left: searchable symbol library + matrix builder
      equation-preview.tsx  # Right: live KaTeX preview + equation info
      latex-panel.tsx       # LaTeX output, copy LaTeX / MathML
      export-menu.tsx       # PNG / SVG / PDF / copy-as-image
      history-panel.tsx     # Recent equations (localStorage)
      template-library.tsx # Template browser dialog
      shortcuts-dialog.tsx # Keyboard shortcut reference
    ui/                     # shadcn/ui-style primitives (button, card, tabs, …)
    theme-provider.tsx

  hooks/
    use-math-editor.ts      # MathLive state, insert/undo/redo/clear/MathML
    use-clipboard.ts        # Clipboard with legacy fallback
    use-local-storage.ts    # SSR-safe persisted state

  lib/
    math-symbols.ts         # 180+ insertable symbols, search, matrix builder
    math-templates.ts       # Ready-made formula templates
    export-equation.ts      # Font-embedded SVG rasterizer → PNG/SVG/PDF/clipboard
    katex.ts                # Safe KaTeX rendering helpers
    utils.ts                # cn() and small helpers

  types/
    math.ts                 # Shared domain types
    mathlive-jsx.d.ts       # JSX typing for <math-field>
```

### Implementation notes

- **MathLive is client-only.** The editor workspace and the hero demo are loaded via
  `next/dynamic` with `ssr: false`, so no browser API is touched during SSR and there
  are no hydration mismatches.
- **MathLive fonts** are served from `public/fonts` (copied from the `mathlive`
  package) via `MathfieldElement.fontsDirectory`.
- **Exports** render the KaTeX output into an offscreen node, serialize it to an SVG
  `foreignObject` with every needed `@font-face` inlined as base64, rasterize it at
  3× resolution and download it — so PNG, SVG and PDF all contain the fully typeset
  equation, not a placeholder. The PDF (always white background) embeds the raster via
  jsPDF, which is dynamically imported to keep the initial bundle small.
- **Privacy:** nothing leaves the browser. Autosave, history, recents and theme live
  in `localStorage` only.

## License

Free to use, study and modify — built for students everywhere.
