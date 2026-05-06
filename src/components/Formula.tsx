import katex from 'katex';
import { useEffect, useRef } from 'react';

interface FormulaProps {
  tex: string;
  displayMode?: boolean;
  className?: string;
}

export function Formula({ tex, displayMode = false, className }: FormulaProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      katex.render(tex, containerRef.current, {
        throwOnError: false,
        displayMode,
      });
    }
  }, [tex, displayMode]);

  return <span ref={containerRef} className={className} />;
}
