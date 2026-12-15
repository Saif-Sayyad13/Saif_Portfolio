'use client';

import { useEffect } from 'react';
import { Download } from 'lucide-react';

export function ResumePrint() {
  // Immediate print-PDF flow: opening a resume URL triggers the browser print
  // dialog ("Save as PDF") so the resume downloads in one click, for any mode.
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }, []);

  return (
    <button
      onClick={() => {
        if (typeof window !== 'undefined') window.print();
      }}
      className="fixed bottom-6 right-6 z-50 no-print rounded border border-white/10 bg-white/6 px-5 py-2.5 text-base font-mono text-92 hover:bg-white/10 transition flex items-center gap-2"
      aria-label="Save resume as PDF"
    >
      <Download size={16} className="mr-2 -mt-0.5" />
      Save as PDF
    </button>
  );
}
