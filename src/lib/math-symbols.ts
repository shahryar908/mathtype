import type { MathSymbol, MathSymbolCategory, MatrixEnvironment } from '@/types/math';

export const SYMBOL_CATEGORIES: MathSymbolCategory[] = [
  { id: 'basic', name: 'Basic Math' },
  { id: 'fractions', name: 'Fractions' },
  { id: 'exponents', name: 'Exponents & Subscripts' },
  { id: 'roots', name: 'Roots & Radicals' },
  { id: 'algebra', name: 'Algebra' },
  { id: 'calculus', name: 'Calculus' },
  { id: 'trigonometry', name: 'Trigonometry' },
  { id: 'limits', name: 'Limits' },
  { id: 'summations', name: 'Summations & Products' },
  { id: 'integrals', name: 'Integrals' },
  { id: 'matrices', name: 'Matrices' },
  { id: 'greek', name: 'Greek Letters' },
  { id: 'relations', name: 'Relations & Operators' },
  { id: 'sets', name: 'Set Theory' },
  { id: 'statistics', name: 'Probability & Statistics' },
  { id: 'geometry', name: 'Geometry' },
  { id: 'logic', name: 'Logic' },
];

export const MATH_SYMBOLS: MathSymbol[] = [
  // ── Basic math ────────────────────────────────────────────────────────────
  { id: 'plus', name: 'Plus', latex: '+', category: 'basic', keywords: ['add', 'addition'] },
  { id: 'minus', name: 'Minus', latex: '-', category: 'basic', keywords: ['subtract', 'subtraction'] },
  { id: 'times', name: 'Multiplication', latex: '\\times', category: 'basic', keywords: ['multiply', 'product'] },
  { id: 'divide', name: 'Division', latex: '\\div', category: 'basic', keywords: ['quotient', 'obelus'] },
  { id: 'dot-operator', name: 'Dot operator', latex: '\\cdot', category: 'basic', keywords: ['multiply', 'scalar product'] },
  { id: 'equals', name: 'Equals', latex: '=', category: 'basic', keywords: ['equal'] },
  { id: 'not-equal', name: 'Not equal', latex: '\\neq', category: 'basic', keywords: ['different', 'neq'] },
  { id: 'less', name: 'Less than', latex: '<', category: 'basic' },
  { id: 'greater', name: 'Greater than', latex: '>', category: 'basic' },
  { id: 'less-equal', name: 'Less than or equal', latex: '\\leq', category: 'basic', keywords: ['leq', 'le'] },
  { id: 'greater-equal', name: 'Greater than or equal', latex: '\\geq', category: 'basic', keywords: ['geq', 'ge'] },
  { id: 'plus-minus', name: 'Plus–minus', latex: '\\pm', category: 'basic', keywords: ['pm', 'plusminus'] },
  { id: 'minus-plus', name: 'Minus–plus', latex: '\\mp', category: 'basic', keywords: ['mp'] },
  { id: 'infinity', name: 'Infinity', latex: '\\infty', category: 'basic', keywords: ['infinite', 'oo'] },
  { id: 'approximately', name: 'Approximately equal', latex: '\\approx', category: 'basic', keywords: ['approx', 'almost'] },
  { id: 'identical', name: 'Identically equal', latex: '\\equiv', category: 'basic', keywords: ['equiv', 'congruent'] },
  { id: 'parentheses', name: 'Parentheses', latex: '\\left( \\right)', category: 'basic', keywords: ['brackets', 'group'] },
  { id: 'square-brackets', name: 'Square brackets', latex: '\\left[ \\right]', category: 'basic', keywords: ['brackets', 'group'] },
  { id: 'curly-braces', name: 'Curly braces', latex: '\\left\\{ \\right\\}', category: 'basic', keywords: ['braces', 'set', 'group'] },
  { id: 'absolute-value', name: 'Absolute value', latex: '\\left| \\right|', category: 'basic', keywords: ['abs', 'magnitude'] },

  // ── Fractions ─────────────────────────────────────────────────────────────
  { id: 'fraction', name: 'Fraction', latex: '\\frac{}{}', category: 'fractions', keywords: ['frac', 'ratio', 'quotient'] },
  { id: 'display-fraction', name: 'Display fraction', latex: '\\dfrac{}{}', category: 'fractions', keywords: ['dfrac', 'big fraction'] },
  { id: 'mixed-number', name: 'Mixed number', latex: '1\\frac{}{}', category: 'fractions', keywords: ['mixed fraction', 'whole'] },
  { id: 'nested-fraction', name: 'Nested fraction', latex: '\\frac{\\frac{}{}}{}', category: 'fractions', keywords: ['complex fraction', 'continued'] },
  { id: 'continued-fraction', name: 'Continued fraction', latex: '\\frac{1}{1+\\frac{}{}}', category: 'fractions', keywords: ['continued'] },
  { id: 'binomial', name: 'Binomial coefficient', latex: '\\binom{}{}', category: 'fractions', keywords: ['choose', 'combinations'] },

  // ── Exponents & subscripts ────────────────────────────────────────────────
  { id: 'superscript', name: 'Superscript', latex: '^{}', category: 'exponents', keywords: ['power', 'exponent'] },
  { id: 'subscript', name: 'Subscript', latex: '_{}', category: 'exponents', keywords: ['index'] },
  { id: 'sub-superscript', name: 'Subscript and superscript', latex: '_{}^{}', category: 'exponents', keywords: ['both'] },
  { id: 'prime', name: 'Prime', latex: "'", category: 'exponents', keywords: ['derivative', 'dash'] },
  { id: 'double-prime', name: 'Double prime', latex: "''", category: 'exponents', keywords: ['second derivative'] },
  { id: 'e-power', name: 'E to a power', latex: 'e^{}', category: 'exponents', keywords: ['exponential'] },
  { id: 'power-of-ten', name: 'Power of ten', latex: '10^{}', category: 'exponents', keywords: ['scientific notation'] },
  { id: 'x-squared', name: 'x squared', latex: 'x^{2}', category: 'exponents', keywords: ['square'] },

  // ── Roots & radicals ──────────────────────────────────────────────────────
  { id: 'square-root', name: 'Square root', latex: '\\sqrt{}', category: 'roots', keywords: ['sqrt', 'radical'] },
  { id: 'cube-root', name: 'Cube root', latex: '\\sqrt[3]{}', category: 'roots', keywords: ['sqrt3'] },
  { id: 'nth-root', name: 'nth root', latex: '\\sqrt[n]{}', category: 'roots', keywords: ['general root'] },

  // ── Algebra ───────────────────────────────────────────────────────────────
  { id: 'log', name: 'Logarithm', latex: '\\log', category: 'algebra', keywords: ['log base 10'] },
  { id: 'log-base', name: 'Logarithm with base', latex: '\\log_{}{}', category: 'algebra', keywords: ['log base b'] },
  { id: 'ln', name: 'Natural logarithm', latex: '\\ln', category: 'algebra', keywords: ['natural log'] },
  { id: 'floor', name: 'Floor function', latex: '\\left\\lfloor \\right\\rfloor', category: 'algebra', keywords: ['greatest integer'] },
  { id: 'ceiling', name: 'Ceiling function', latex: '\\left\\lceil \\right\\rceil', category: 'algebra', keywords: ['least integer'] },
  { id: 'factorial', name: 'Factorial', latex: '!', category: 'algebra', keywords: ['permutation'] },
  { id: 'composition', name: 'Function composition', latex: 'f\\circ g', category: 'algebra', keywords: ['compose'] },
  { id: 'function-application', name: 'Function application', latex: 'f(x)', category: 'algebra', keywords: ['evaluate'] },
  { id: 'function-inverse', name: 'Inverse function', latex: 'f^{-1}(x)', category: 'algebra', keywords: ['inverse'] },
  { id: 'exponential', name: 'Exponential function', latex: 'e^{x}', category: 'algebra', keywords: ['exp'] },

  // ── Calculus ──────────────────────────────────────────────────────────────
  { id: 'derivative', name: 'Derivative', latex: '\\frac{d}{dx}', category: 'calculus', keywords: ['differentiate', 'dy dx'] },
  { id: 'second-derivative', name: 'Second derivative', latex: '\\frac{d^{2}}{dx^{2}}', category: 'calculus' },
  { id: 'nth-derivative', name: 'nth derivative', latex: '\\frac{d^{n}}{dx^{n}}', category: 'calculus' },
  { id: 'partial', name: 'Partial derivative symbol', latex: '\\partial', category: 'calculus', keywords: ['curl', 'differential'] },
  { id: 'partial-derivative', name: 'Partial derivative', latex: '\\frac{\\partial}{\\partial x}', category: 'calculus' },
  { id: 'gradient', name: 'Gradient (nabla)', latex: '\\nabla', category: 'calculus', keywords: ['del', 'divergence'] },
  { id: 'integral', name: 'Indefinite integral', latex: '\\int', category: 'calculus', keywords: ['antiderivative'] },
  { id: 'definite-integral', name: 'Definite integral', latex: '\\int_{}^{}', category: 'calculus', keywords: ['bounds'] },
  { id: 'double-integral', name: 'Double integral', latex: '\\iint', category: 'calculus' },
  { id: 'triple-integral', name: 'Triple integral', latex: '\\iiint', category: 'calculus' },
  { id: 'contour-integral', name: 'Contour integral', latex: '\\oint', category: 'calculus', keywords: ['closed path'] },
  { id: 'summation', name: 'Summation', latex: '\\sum_{}^{}', category: 'calculus', keywords: ['sigma', 'sum'] },
  { id: 'product-notation', name: 'Product notation', latex: '\\prod_{}^{}', category: 'calculus', keywords: ['pi product'] },
  { id: 'limit', name: 'Limit', latex: '\\lim_{x \\to \\infty}', category: 'calculus', keywords: ['approaches'] },

  // ── Trigonometry ──────────────────────────────────────────────────────────
  { id: 'sin', name: 'sine', latex: '\\sin', category: 'trigonometry', keywords: ['sine'] },
  { id: 'cos', name: 'cosine', latex: '\\cos', category: 'trigonometry' },
  { id: 'tan', name: 'tangent', latex: '\\tan', category: 'trigonometry', keywords: ['tangent'] },
  { id: 'cot', name: 'cotangent', latex: '\\cot', category: 'trigonometry' },
  { id: 'sec', name: 'secant', latex: '\\sec', category: 'trigonometry' },
  { id: 'csc', name: 'cosecant', latex: '\\csc', category: 'trigonometry', keywords: ['cosec'] },
  { id: 'arcsin', name: 'arcsine', latex: '\\arcsin', category: 'trigonometry', keywords: ['inverse sine'] },
  { id: 'arccos', name: 'arccosine', latex: '\\arccos', category: 'trigonometry', keywords: ['inverse cosine'] },
  { id: 'arctan', name: 'arctangent', latex: '\\arctan', category: 'trigonometry', keywords: ['inverse tangent'] },
  { id: 'sin-power', name: 'sine to a power', latex: '\\sin^{-1}', category: 'trigonometry', keywords: ['inverse'] },
  { id: 'sin-squared', name: 'sine squared', latex: '\\sin^{2}', category: 'trigonometry' },
  { id: 'sinh', name: 'hyperbolic sine', latex: '\\sinh', category: 'trigonometry' },
  { id: 'cosh', name: 'hyperbolic cosine', latex: '\\cosh', category: 'trigonometry' },
  { id: 'tanh', name: 'hyperbolic tangent', latex: '\\tanh', category: 'trigonometry' },

  // ── Limits ───────────────────────────────────────────────────────────────
  { id: 'lim', name: 'Limit', latex: '\\lim_{}', category: 'limits', keywords: ['approaches'] },
  { id: 'lim-infinity', name: 'Limit at infinity', latex: '\\lim_{x \\to \\infty}', category: 'limits' },
  { id: 'lim-right', name: 'Right-hand limit', latex: '\\lim_{x \\to 0^{+}}', category: 'limits', keywords: ['from above'] },
  { id: 'lim-left', name: 'Left-hand limit', latex: '\\lim_{x \\to 0^{-}}', category: 'limits', keywords: ['from below'] },
  { id: 'limsup', name: 'Limit superior', latex: '\\limsup', category: 'limits' },
  { id: 'liminf', name: 'Limit inferior', latex: '\\liminf', category: 'limits' },
  { id: 'supremum', name: 'Supremum', latex: '\\sup', category: 'limits', keywords: ['least upper bound'] },
  { id: 'infimum', name: 'Infimum', latex: '\\inf', category: 'limits', keywords: ['greatest lower bound'] },
  { id: 'maximum', name: 'Maximum', latex: '\\max', category: 'limits' },
  { id: 'minimum', name: 'Minimum', latex: '\\min', category: 'limits' },
  { id: 'tends-to', name: 'Tends to', latex: '\\to', category: 'limits', keywords: ['arrow', 'approaches'] },

  // ── Summations & products ─────────────────────────────────────────────────
  { id: 'sum', name: 'Summation', latex: '\\sum', category: 'summations', keywords: ['sigma'] },
  { id: 'sum-bounds', name: 'Summation with bounds', latex: '\\sum_{}^{}', category: 'summations' },
  { id: 'sum-i-to-n', name: 'Sum from i = 1 to n', latex: '\\sum_{i=1}^{n}', category: 'summations' },
  { id: 'prod', name: 'Product', latex: '\\prod', category: 'summations', keywords: ['pi'] },
  { id: 'prod-bounds', name: 'Product with bounds', latex: '\\prod_{}^{}', category: 'summations' },
  { id: 'coproduct', name: 'Coproduct', latex: '\\coprod', category: 'summations' },

  // ── Integrals ─────────────────────────────────────────────────────────────
  { id: 'int-indefinite', name: 'Indefinite integral', latex: '\\int', category: 'integrals', keywords: ['antiderivative'] },
  { id: 'int-definite', name: 'Definite integral', latex: '\\int_{}^{}', category: 'integrals' },
  { id: 'int-over-reals', name: 'Integral over the reals', latex: '\\int_{-\\infty}^{\\infty}', category: 'integrals' },
  { id: 'int-line', name: 'Line integral', latex: '\\int_{C}', category: 'integrals', keywords: ['path'] },
  { id: 'iint', name: 'Double integral', latex: '\\iint', category: 'integrals', keywords: ['area'] },
  { id: 'iiint', name: 'Triple integral', latex: '\\iiint', category: 'integrals', keywords: ['volume'] },
  { id: 'oint', name: 'Contour integral', latex: '\\oint', category: 'integrals', keywords: ['closed'] },
  { id: 'dx', name: 'dx', latex: 'dx', category: 'integrals', keywords: ['differential'] },
  { id: 'dy', name: 'dy', latex: 'dy', category: 'integrals' },
  { id: 'dt', name: 'dt', latex: 'dt', category: 'integrals' },
  { id: 'thin-space', name: 'Thin space', latex: '\\,', category: 'integrals', keywords: ['spacing'] },

  // ── Matrices ──────────────────────────────────────────────────────────────
  { id: 'matrix-2x2', name: '2×2 matrix (parentheses)', latex: '\\begin{pmatrix}{} & {} \\\\ {} & {}\\end{pmatrix}', category: 'matrices', keywords: ['2x2'] },
  { id: 'matrix-3x3', name: '3×3 matrix (parentheses)', latex: '\\begin{pmatrix}{} & {} & {} \\\\ {} & {} & {} \\\\ {} & {} & {}\\end{pmatrix}', category: 'matrices', keywords: ['3x3'] },
  { id: 'matrix-4x4', name: '4×4 matrix (parentheses)', latex: '\\begin{pmatrix}{} & {} & {} & {} \\\\ {} & {} & {} & {} \\\\ {} & {} & {} & {} \\\\ {} & {} & {} & {}\\end{pmatrix}', category: 'matrices', keywords: ['4x4'] },
  { id: 'matrix-brackets-2x2', name: '2×2 matrix (brackets)', latex: '\\begin{bmatrix}{} & {} \\\\ {} & {}\\end{bmatrix}', category: 'matrices' },
  { id: 'determinant-2x2', name: 'Determinant 2×2', latex: '\\begin{vmatrix}{} & {} \\\\ {} & {}\\end{vmatrix}', category: 'matrices', keywords: ['bars'] },
  { id: 'determinant-3x3', name: 'Determinant 3×3', latex: '\\begin{vmatrix}{} & {} & {} \\\\ {} & {} & {} \\\\ {} & {} & {}\\end{vmatrix}', category: 'matrices' },
  { id: 'cases', name: 'Cases (piecewise)', latex: '\\begin{cases}{} & {} \\\\ {} & {}\\end{cases}', category: 'matrices', keywords: ['piecewise', 'system'] },

  // ── Greek letters ─────────────────────────────────────────────────────────
  { id: 'alpha', name: 'alpha', latex: '\\alpha', category: 'greek', keywords: ['a'] },
  { id: 'beta', name: 'beta', latex: '\\beta', category: 'greek', keywords: ['b'] },
  { id: 'gamma', name: 'gamma', latex: '\\gamma', category: 'greek', keywords: ['g'] },
  { id: 'delta', name: 'delta', latex: '\\delta', category: 'greek', keywords: ['d'] },
  { id: 'epsilon', name: 'epsilon', latex: '\\epsilon', category: 'greek', keywords: ['e'] },
  { id: 'varepsilon', name: 'varepsilon', latex: '\\varepsilon', category: 'greek' },
  { id: 'zeta', name: 'zeta', latex: '\\zeta', category: 'greek', keywords: ['z'] },
  { id: 'eta', name: 'eta', latex: '\\eta', category: 'greek' },
  { id: 'theta', name: 'theta', latex: '\\theta', category: 'greek', keywords: ['angle', 'th'] },
  { id: 'iota', name: 'iota', latex: '\\iota', category: 'greek' },
  { id: 'kappa', name: 'kappa', latex: '\\kappa', category: 'greek', keywords: ['k'] },
  { id: 'lambda', name: 'lambda', latex: '\\lambda', category: 'greek', keywords: ['wavelength', 'l'] },
  { id: 'mu', name: 'mu', latex: '\\mu', category: 'greek', keywords: ['mean', 'micro', 'm'] },
  { id: 'nu', name: 'nu', latex: '\\nu', category: 'greek', keywords: ['frequency'] },
  { id: 'xi', name: 'xi', latex: '\\xi', category: 'greek', keywords: ['x'] },
  { id: 'omicron', name: 'omicron', latex: '\\omicron', category: 'greek' },
  { id: 'pi', name: 'pi', latex: '\\pi', category: 'greek', keywords: ['circumference', '3.14'] },
  { id: 'rho', name: 'rho', latex: '\\rho', category: 'greek', keywords: ['density', 'r'] },
  { id: 'sigma', name: 'sigma', latex: '\\sigma', category: 'greek', keywords: ['sum', 'stddev'] },
  { id: 'tau', name: 'tau', latex: '\\tau', category: 'greek', keywords: ['torque', 't'] },
  { id: 'upsilon', name: 'upsilon', latex: '\\upsilon', category: 'greek' },
  { id: 'phi', name: 'phi', latex: '\\phi', category: 'greek', keywords: ['golden ratio', 'f'] },
  { id: 'varphi', name: 'varphi', latex: '\\varphi', category: 'greek' },
  { id: 'chi', name: 'chi', latex: '\\chi', category: 'greek', keywords: ['c'] },
  { id: 'psi', name: 'psi', latex: '\\psi', category: 'greek', keywords: ['wavefunction'] },
  { id: 'omega', name: 'omega', latex: '\\omega', category: 'greek', keywords: ['angular velocity'] },
  { id: 'Gamma', name: 'Gamma (upper)', latex: '\\Gamma', category: 'greek', keywords: ['gamma function'] },
  { id: 'Delta', name: 'Delta (upper)', latex: '\\Delta', category: 'greek', keywords: ['change', 'discriminant'] },
  { id: 'Theta', name: 'Theta (upper)', latex: '\\Theta', category: 'greek' },
  { id: 'Lambda', name: 'Lambda (upper)', latex: '\\Lambda', category: 'greek' },
  { id: 'Xi', name: 'Xi (upper)', latex: '\\Xi', category: 'greek' },
  { id: 'Pi', name: 'Pi (upper)', latex: '\\Pi', category: 'greek', keywords: ['product'] },
  { id: 'Sigma', name: 'Sigma (upper)', latex: '\\Sigma', category: 'greek', keywords: ['summation'] },
  { id: 'Phi', name: 'Phi (upper)', latex: '\\Phi', category: 'greek' },
  { id: 'Psi', name: 'Psi (upper)', latex: '\\Psi', category: 'greek' },
  { id: 'Omega', name: 'Omega (upper)', latex: '\\Omega', category: 'greek', keywords: ['ohm'] },

  // ── Relations & operators ─────────────────────────────────────────────────
  { id: 'proportional', name: 'Proportional to', latex: '\\propto', category: 'relations', keywords: ['prop'] },
  { id: 'much-less', name: 'Much less than', latex: '\\ll', category: 'relations' },
  { id: 'much-greater', name: 'Much greater than', latex: '\\gg', category: 'relations' },
  { id: 'precedes', name: 'Precedes', latex: '\\prec', category: 'relations' },
  { id: 'succeeds', name: 'Succeeds', latex: '\\succ', category: 'relations' },
  { id: 'similar', name: 'Similar to', latex: '\\sim', category: 'relations', keywords: ['tilde'] },
  { id: 'simeq', name: 'Asymptotically equal', latex: '\\simeq', category: 'relations' },
  { id: 'congruent', name: 'Congruent to', latex: '\\cong', category: 'relations', keywords: ['same shape'] },
  { id: 'right-arrow', name: 'Right arrow', latex: '\\to', category: 'relations', keywords: ['rightarrow', 'maps'] },
  { id: 'long-right-arrow', name: 'Long right arrow', latex: '\\longrightarrow', category: 'relations' },
  { id: 'left-arrow', name: 'Left arrow', latex: '\\leftarrow', category: 'relations' },
  { id: 'left-right-arrow', name: 'Left and right arrow', latex: '\\leftrightarrow', category: 'relations' },
  { id: 'implies', name: 'Implies', latex: '\\Rightarrow', category: 'relations', keywords: ['therefore arrow'] },
  { id: 'implied-by', name: 'Implied by', latex: '\\Leftarrow', category: 'relations' },
  { id: 'if-and-only-if', name: 'If and only if', latex: '\\Leftrightarrow', category: 'relations', keywords: ['iff'] },
  { id: 'maps-to', name: 'Maps to', latex: '\\mapsto', category: 'relations', keywords: ['function arrow'] },
  { id: 'circle-plus', name: 'Direct sum', latex: '\\oplus', category: 'relations', keywords: ['xor'] },
  { id: 'circle-minus', name: 'Circle minus', latex: '\\ominus', category: 'relations' },
  { id: 'circle-times', name: 'Tensor product', latex: '\\otimes', category: 'relations', keywords: ['kronecker'] },
  { id: 'circle-dot', name: 'Hadamard product', latex: '\\odot', category: 'relations' },
  { id: 'small-circle', name: 'Composition operator', latex: '\\circ', category: 'relations', keywords: ['compose'] },
  { id: 'bullet', name: 'Bullet', latex: '\\bullet', category: 'relations' },
  { id: 'star', name: 'Star', latex: '\\star', category: 'relations' },
  { id: 'therefore', name: 'Therefore', latex: '\\therefore', category: 'relations', keywords: ['conclusion'] },
  { id: 'because', name: 'Because', latex: '\\because', category: 'relations', keywords: ['since'] },
  { id: 'dots', name: 'Ellipsis (dots)', latex: '\\dots', category: 'relations', keywords: ['ldots'] },
  { id: 'centered-dots', name: 'Centered dots', latex: '\\cdots', category: 'relations' },
  { id: 'vertical-dots', name: 'Vertical dots', latex: '\\vdots', category: 'relations' },

  // ── Set theory ────────────────────────────────────────────────────────────
  { id: 'element-of', name: 'Element of', latex: '\\in', category: 'sets', keywords: ['member', 'belongs'] },
  { id: 'not-element-of', name: 'Not an element of', latex: '\\notin', category: 'sets' },
  { id: 'contains-element', name: 'Contains as member', latex: '\\ni', category: 'sets' },
  { id: 'subset', name: 'Subset', latex: '\\subset', category: 'sets', keywords: ['contained'] },
  { id: 'subset-equal', name: 'Subset or equal', latex: '\\subseteq', category: 'sets' },
  { id: 'superset', name: 'Superset', latex: '\\supset', category: 'sets', keywords: ['contains'] },
  { id: 'superset-equal', name: 'Superset or equal', latex: '\\supseteq', category: 'sets' },
  { id: 'union', name: 'Union', latex: '\\cup', category: 'sets', keywords: ['or'] },
  { id: 'intersection', name: 'Intersection', latex: '\\cap', category: 'sets', keywords: ['and'] },
  { id: 'big-union', name: 'Big union', latex: '\\bigcup', category: 'sets' },
  { id: 'big-intersection', name: 'Big intersection', latex: '\\bigcap', category: 'sets' },
  { id: 'set-minus', name: 'Set minus', latex: '\\setminus', category: 'sets', keywords: ['difference'] },
  { id: 'empty-set', name: 'Empty set', latex: '\\emptyset', category: 'sets', keywords: ['varnothing', 'null'] },
  { id: 'empty-set-alt', name: 'Empty set (alternative)', latex: '\\varnothing', category: 'sets' },
  { id: 'complement', name: 'Complement', latex: '\\complement', category: 'sets' },
  { id: 'power-set', name: 'Power set', latex: '\\mathcal{P}', category: 'sets', keywords: ['all subsets'] },
  { id: 'cardinality', name: 'Cardinality', latex: '\\left|A\\right|', category: 'sets', keywords: ['size'] },
  { id: 'aleph', name: 'Aleph', latex: '\\aleph', category: 'sets', keywords: ['cardinal numbers'] },
  { id: 'reals', name: 'Real numbers', latex: '\\mathbb{R}', category: 'sets', keywords: ['double r'] },
  { id: 'naturals', name: 'Natural numbers', latex: '\\mathbb{N}', category: 'sets' },
  { id: 'integers', name: 'Integers', latex: '\\mathbb{Z}', category: 'sets' },
  { id: 'rationals', name: 'Rational numbers', latex: '\\mathbb{Q}', category: 'sets' },
  { id: 'complex-numbers', name: 'Complex numbers', latex: '\\mathbb{C}', category: 'sets' },
  { id: 'set-builder', name: 'Set builder notation', latex: '\\left\\{ x \\in \\mathbb{R} : x > 0 \\right\\}', category: 'sets', keywords: ['such that'] },

  // ── Probability & statistics ───────────────────────────────────────────────
  { id: 'mean', name: 'Mean (x bar)', latex: '\\bar{x}', category: 'statistics', keywords: ['average'] },
  { id: 'hat', name: 'Estimator (hat)', latex: '\\hat{y}', category: 'statistics', keywords: ['prediction'] },
  { id: 'tilde', name: 'Tilde variable', latex: '\\tilde{x}', category: 'statistics' },
  { id: 'mu-symbol', name: 'Population mean', latex: '\\mu', category: 'statistics' },
  { id: 'sigma-symbol', name: 'Standard deviation', latex: '\\sigma', category: 'statistics', keywords: ['stddev'] },
  { id: 'variance', name: 'Variance', latex: '\\sigma^{2}', category: 'statistics' },
  { id: 'probability', name: 'Probability of A', latex: 'P(A)', category: 'statistics' },
  { id: 'conditional-probability', name: 'Conditional probability', latex: 'P(A \\mid B)', category: 'statistics', keywords: ['given'] },
  { id: 'joint-probability', name: 'Joint probability', latex: 'P(A \\cap B)', category: 'statistics' },
  { id: 'expectation', name: 'Expected value', latex: 'E(X)', category: 'statistics', keywords: ['mean of x'] },
  { id: 'variance-function', name: 'Variance of X', latex: '\\operatorname{Var}(X)', category: 'statistics' },
  { id: 'probability-mass', name: 'Probability mass function', latex: 'p(x)', category: 'statistics', keywords: ['pmf'] },
  { id: 'density', name: 'Probability density', latex: 'f(x \\mid \\theta)', category: 'statistics', keywords: ['pdf', 'likelihood'] },
  { id: 'combination-count', name: 'Combinations', latex: '\\binom{n}{k}', category: 'statistics', keywords: ['n choose k'] },
  { id: 'permutation-count', name: 'Permutations', latex: 'P(n, r)', category: 'statistics', keywords: ['nPr', 'arrangements'] },

  // ── Geometry ──────────────────────────────────────────────────────────────
  { id: 'angle', name: 'Angle', latex: '\\angle', category: 'geometry' },
  { id: 'measured-angle', name: 'Measured angle', latex: '\\measuredangle', category: 'geometry' },
  { id: 'triangle-symbol', name: 'Triangle', latex: '\\triangle', category: 'geometry' },
  { id: 'parallel-symbol', name: 'Parallel', latex: '\\parallel', category: 'geometry' },
  { id: 'not-parallel', name: 'Not parallel', latex: '\\nparallel', category: 'geometry' },
  { id: 'perpendicular', name: 'Perpendicular', latex: '\\perp', category: 'geometry', keywords: ['orthogonal'] },
  { id: 'congruent-geometry', name: 'Congruent', latex: '\\cong', category: 'geometry', keywords: ['same size'] },
  { id: 'similar-geometry', name: 'Similar (geometry)', latex: '\\sim', category: 'geometry' },
  { id: 'degree', name: 'Degree', latex: '^{\\circ}', category: 'geometry', keywords: ['degrees'] },
  { id: 'segment', name: 'Line segment AB', latex: '\\overline{AB}', category: 'geometry' },
  { id: 'ray', name: 'Ray AB', latex: '\\overrightarrow{AB}', category: 'geometry', keywords: ['vector'] },
  { id: 'arc', name: 'Arc AB', latex: '\\overset{\\frown}{AB}', category: 'geometry' },
  { id: 'square-symbol', name: 'Square', latex: '\\square', category: 'geometry' },

  // ── Logic ──────────────────────────────────────────────────────────────────
  { id: 'logical-and', name: 'Logical AND', latex: '\\land', category: 'logic', keywords: ['wedge', 'conjunction'] },
  { id: 'logical-or', name: 'Logical OR', latex: '\\lor', category: 'logic', keywords: ['vee', 'disjunction'] },
  { id: 'logical-not', name: 'Logical NOT', latex: '\\neg', category: 'logic', keywords: ['negation'] },
  { id: 'logical-implies', name: 'Implication', latex: '\\Rightarrow', category: 'logic', keywords: ['if then'] },
  { id: 'logical-iff', name: 'Biconditional', latex: '\\iff', category: 'logic', keywords: ['if and only if'] },
  { id: 'for-all', name: 'For all', latex: '\\forall', category: 'logic', keywords: ['universal quantifier'] },
  { id: 'there-exists', name: 'There exists', latex: '\\exists', category: 'logic', keywords: ['existential quantifier'] },
  { id: 'there-not-exists', name: 'There does not exist', latex: '\\nexists', category: 'logic' },
  { id: 'entails', name: 'Entails', latex: '\\vdash', category: 'logic', keywords: ['turnstile'] },
  { id: 'models', name: 'Models', latex: '\\models', category: 'logic', keywords: ['satisfies'] },
  { id: 'true', name: 'True (top)', latex: '\\top', category: 'logic' },
  { id: 'false', name: 'False (bottom)', latex: '\\bot', category: 'logic' },
  { id: 'big-wedge', name: 'Big AND', latex: '\\bigwedge', category: 'logic' },
  { id: 'big-vee', name: 'Big OR', latex: '\\bigvee', category: 'logic' },
  { id: 'qed', name: 'End of proof', latex: '\\blacksquare', category: 'logic', keywords: ['qed', 'tombstone'] },
];

export function getSymbolsByCategory(categoryId: MathSymbol['category']): MathSymbol[] {
  return MATH_SYMBOLS.filter((symbol) => symbol.category === categoryId);
}

export function searchSymbols(query: string, limit = 80): MathSymbol[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return MATH_SYMBOLS.filter((symbol) => {
    if (symbol.name.toLowerCase().includes(q)) return true;
    if (symbol.latex.toLowerCase().includes(q)) return true;
    return symbol.keywords?.some((keyword) => keyword.toLowerCase().includes(q)) ?? false;
  }).slice(0, limit);
}

export function getSymbolById(id: string): MathSymbol | undefined {
  return MATH_SYMBOLS.find((symbol) => symbol.id === id);
}

const MATRIX_DELIMITERS: Record<MatrixEnvironment, string> = {
  pmatrix: '( )',
  bmatrix: '[ ]',
  Bmatrix: '{ }',
  vmatrix: '| |',
  Vmatrix: '‖ ‖',
};

export function buildMatrixLatex(rows: number, columns: number, environment: MatrixEnvironment): string {
  const safeRows = Math.min(Math.max(Math.round(rows), 1), 10);
  const safeColumns = Math.min(Math.max(Math.round(columns), 1), 10);
  const body = Array.from({ length: safeRows }, () =>
    Array.from({ length: safeColumns }, () => '{}').join(' & '),
  ).join(' \\\\ ');
  return `\\begin{${environment}}${body}\\end{${environment}}`;
}

export const MATRIX_ENVIRONMENTS: MatrixEnvironment[] = [
  'pmatrix',
  'bmatrix',
  'Bmatrix',
  'vmatrix',
  'Vmatrix',
];

export function getMatrixDelimiterLabel(environment: MatrixEnvironment): string {
  return MATRIX_DELIMITERS[environment];
}
