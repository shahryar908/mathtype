export type MathSymbolCategoryId =
  | 'basic'
  | 'fractions'
  | 'exponents'
  | 'roots'
  | 'algebra'
  | 'calculus'
  | 'trigonometry'
  | 'limits'
  | 'summations'
  | 'integrals'
  | 'matrices'
  | 'greek'
  | 'relations'
  | 'sets'
  | 'statistics'
  | 'geometry'
  | 'logic';

export interface MathSymbolCategory {
  id: MathSymbolCategoryId;
  name: string;
}

export interface MathSymbol {
  id: string;
  name: string;
  /** LaTeX inserted into the editor when the symbol is picked. */
  latex: string;
  category: MathSymbolCategoryId;
  keywords?: string[];
}

export type TemplateCategoryId =
  | 'Algebra'
  | 'Geometry'
  | 'Calculus'
  | 'Analysis'
  | 'Trigonometry'
  | 'Probability'
  | 'Physics';

export interface MathTemplate {
  id: string;
  name: string;
  latex: string;
  category: TemplateCategoryId;
  description: string;
}

export interface RecentEquation {
  id: string;
  latex: string;
  savedAt: number;
}

export type ExportFormat = 'png' | 'svg' | 'pdf';

export type MatrixEnvironment = 'pmatrix' | 'bmatrix' | 'Bmatrix' | 'vmatrix' | 'Vmatrix';
