import type { ReactNode } from 'react';

interface Props {
  /** Classe de cor de fundo. */
  cor: string;
  /** Cor dos pontos da retícula. */
  ponto?: string;
  children: ReactNode;
}

/** A tela inteira como um quadro de gibi: margem branca, contorno preto e retícula. */
export function Quadro({ cor, ponto = '#fff', children }: Props) {
  return (
    <main className="area-segura flex min-h-dvh">
      <div
        className={`reticula border-tinta flex w-full overflow-hidden border-4 ${cor}`}
        style={{ '--ponto': ponto } as React.CSSProperties}
      >
        <div className="baixa:gap-2 baixa:p-2 mx-auto flex w-full max-w-md flex-col gap-4 p-3">
          {children}
        </div>
      </div>
    </main>
  );
}
