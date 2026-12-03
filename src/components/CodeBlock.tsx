'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  copyLabel: string;
  copiedLabel: string;
}

export function CodeBlock({ code, copyLabel, copiedLabel }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="relative mt-2.5 rounded-lg border border-[var(--dc-border-subtle)] bg-dc-lowest p-4 overflow-x-auto">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded border border-[var(--dc-border-subtle)] bg-dc-surface px-2.5 py-1 text-xs font-medium text-dc-text hover:border-dc-blurple hover:text-white transition"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-dc-green" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? copiedLabel : copyLabel}</span>
      </button>
      <pre className="font-mono text-xs sm:text-sm text-dc-text leading-relaxed pr-20">
        <code>{code}</code>
      </pre>
    </div>
  );
}
