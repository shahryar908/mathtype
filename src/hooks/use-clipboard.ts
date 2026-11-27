'use client';

import { useCallback, useState } from 'react';

interface UseClipboardReturn {
  /** True once a copy has succeeded — handy for icon feedback. */
  copied: boolean;
  copyText: (text: string) => Promise<boolean>;
}

/**
 * Clipboard helper with a legacy fallback for browsers or permission
 * failures. Returns whether the copy actually succeeded.
 */
export function useClipboard(resetAfterMs = 2000): UseClipboardReturn {
  const [copied, setCopied] = useState(false);

  const copyText = useCallback(
    async (text: string): Promise<boolean> => {
      if (!text) return false;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), resetAfterMs);
          return true;
        }
      } catch {
        // Fall through to the legacy path.
      }

      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const succeeded = document.execCommand('copy');
        textarea.remove();
        if (succeeded) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), resetAfterMs);
        }
        return succeeded;
      } catch {
        return false;
      }
    },
    [resetAfterMs],
  );

  return { copied, copyText };
}
