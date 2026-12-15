'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CopyButtonProps {
  email: string;
}

export default function CopyButton({ email }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="ghost" onClick={handleCopy} title={copied ? 'Copied!' : 'Copy email'}>
      {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={16} strokeWidth={2.5} />}
      <span className="ml-2 text-[11px]">{copied ? 'Copied!' : 'Copy email'}</span>
    </Button>
  );
}
