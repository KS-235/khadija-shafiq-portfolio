'use client';

import { useCallback, useRef, useState } from 'react';
import { copyToClipboard } from '@/lib/utils';

/**
 * Copies text to the clipboard and exposes a transient `copied` flag that
 * resets itself after `resetDelay` — drives the "Copied" tooltip feedback
 * on the email copy button without any extra wiring at the call site.
 *
 * @example
 * const { copied, copy } = useClipboard();
 * <IconButton icon={copied ? <Check /> : <Copy />} tooltip={copied ? 'Copied' : 'Copy email'} onClick={() => copy(email)} />
 */
export function useClipboard(resetDelay = 2000) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(
    async (text: string) => {
      const ok = await copyToClipboard(text);
      if (ok) {
        setCopied(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), resetDelay);
      }
      return ok;
    },
    [resetDelay]
  );

  return { copied, copy };
}
