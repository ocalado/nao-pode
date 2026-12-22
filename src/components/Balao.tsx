import type { ReactNode } from 'react';

/** Balão de fala, com a ponta para baixo. */
export function Balao({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative mb-7 ${className}`}>
      <div className="border-tinta baixa:py-4 rounded-[2rem] border-4 bg-white px-5 py-6">
        {children}
      </div>
      <svg
        viewBox="0 0 48 36"
        className="absolute top-full left-10 -mt-1 h-9 w-12"
        aria-hidden="true"
      >
        <path d="M4 0 10 32 44 0" className="stroke-tinta fill-white" strokeWidth="4" />
      </svg>
    </div>
  );
}
