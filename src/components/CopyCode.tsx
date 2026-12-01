'use client';

import { useState } from 'react';

export default function CopyCode({ code, compact = false }: { code: string; compact?: boolean }) {
  const [result, setResult] = useState<'ready' | 'copied' | 'error'>('ready');
  const label = compact ? 'Copy' : 'Copy code';

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setResult('copied');
    } catch {
      setResult('error');
    }
  }

  return <button type="button" onClick={copy} aria-label={`${label} ${code}`}>
    <span aria-live="polite">
      {result === 'copied' ? 'Copied!' : result === 'error' ? 'Copy manually' : label}
    </span>
  </button>;
}
