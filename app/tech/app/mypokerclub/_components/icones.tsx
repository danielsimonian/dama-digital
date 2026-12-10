// Ícones próprios, traço 1.5, sem biblioteca.
type P = { className?: string };

export const Espadas = ({ className }: P) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
    <path d="M12 2.5c-.5 1.6-2.4 3.6-4.7 5.6C5.3 9.8 4 11.4 4 13.4c0 2.2 1.8 3.9 3.9 3.9 1.3 0 2.4-.6 3.1-1.5-.3 1.9-1.1 3.5-2.4 4.7h6.8c-1.3-1.2-2.1-2.8-2.4-4.7.7.9 1.8 1.5 3.1 1.5 2.1 0 3.9-1.7 3.9-3.9 0-2-1.3-3.6-3.3-5.3C14.4 6.1 12.5 4.1 12 2.5Z" />
  </svg>
);

const Traco = ({ className, d }: P & { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export const Seta = ({ className }: P) => <Traco className={className} d="M5 12h14M13 6l6 6-6 6" />;
export const Check = ({ className }: P) => <Traco className={className} d="M5 12.5l4.5 4.5L19 7.5" />;
export const Mais = ({ className }: P) => <Traco className={className} d="M12 5v14M5 12h14" />;
export const Compartilhar = ({ className }: P) => <Traco className={className} d="M12 15V3m0 0L8 7m4-4l4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />;
