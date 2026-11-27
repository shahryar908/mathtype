'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { MathfieldElement } from 'mathlive';

const LAST_EQUATION_KEY = 'mathstudio:last-equation';

export interface MathEditorApi {
  /** Ref to attach to the <math-field> element. */
  mathfieldRef: React.RefObject<MathfieldElement | null>;
  /** Current LaTeX value, updated on every keystroke. */
  latex: string;
  /** True once the mathfield has mounted and restored the last equation. */
  ready: boolean;
  /** Insert a LaTeX snippet at the cursor. */
  insert: (latex: string) => void;
  /** Replace the entire equation. */
  replaceAll: (latex: string) => void;
  /** Select all and delete; falls back to a hard reset. */
  clear: () => void;
  undo: () => void;
  redo: () => void;
  focus: () => void;
  /** MathML serialization of the current equation, or null if unavailable. */
  getMathML: () => string | null;
}

/**
 * State and commands for the MathLive mathfield element.
 * All MathLive access stays behind this hook and the client-only
 * editor workspace, so nothing touches the DOM during SSR.
 */
export function useMathEditor(): MathEditorApi {
  const mathfieldRef = useRef<MathfieldElement | null>(null);
  const [latex, setLatex] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mf = mathfieldRef.current;
    if (!mf) return;

    const handleInput = () => {
      setLatex(mf.getValue('latex'));
    };

    mf.addEventListener('input', handleInput);

    // Restore the last session's equation, if any.
    try {
      const saved = window.localStorage.getItem(LAST_EQUATION_KEY);
      if (saved) {
        mf.setValue(saved);
      }
    } catch {
      // Storage unavailable — start with an empty field.
    }

    handleInput();
    setReady(true);

    return () => {
      mf.removeEventListener('input', handleInput);
    };
  }, []);

  const insert = useCallback((snippet: string) => {
    const mf = mathfieldRef.current;
    if (!mf) return;
    mf.executeCommand([
      'insert',
      snippet,
      { focus: true, feedback: false, selectionMode: 'placeholder', format: 'latex' },
    ]);
    setLatex(mf.getValue('latex'));
  }, []);

  const replaceAll = useCallback((value: string) => {
    const mf = mathfieldRef.current;
    if (!mf) return;
    mf.setValue(value);
    mf.focus();
    setLatex(mf.getValue('latex'));
  }, []);

  const clear = useCallback(() => {
    const mf = mathfieldRef.current;
    if (!mf) return;
    mf.select();
    mf.executeCommand('deleteBackward');
    if (mf.getValue('latex').trim() !== '') {
      mf.setValue('');
    }
    mf.focus();
    setLatex(mf.getValue('latex'));
  }, []);

  const undo = useCallback(() => {
    const mf = mathfieldRef.current;
    if (!mf) return;
    mf.executeCommand('undo');
    setLatex(mf.getValue('latex'));
  }, []);

  const redo = useCallback(() => {
    const mf = mathfieldRef.current;
    if (!mf) return;
    mf.executeCommand('redo');
    setLatex(mf.getValue('latex'));
  }, []);

  const focus = useCallback(() => {
    mathfieldRef.current?.focus();
  }, []);

  const getMathML = useCallback(() => {
    const mf = mathfieldRef.current;
    if (!mf) return null;
    try {
      const mathml = mf.getValue('math-ml');
      return mathml || null;
    } catch {
      return null;
    }
  }, []);

  return {
    mathfieldRef,
    latex,
    ready,
    insert,
    replaceAll,
    clear,
    undo,
    redo,
    focus,
    getMathML,
  };
}

export { LAST_EQUATION_KEY };
