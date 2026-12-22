import type { ReactNode } from 'react';

const PONTAS = 15;

/** Estrela irregular, mas sempre a mesma, para não tremer a cada atualização. */
const contorno = Array.from({ length: PONTAS * 2 }, (_, i) => {
  const angulo = (i / (PONTAS * 2)) * 2 * Math.PI - Math.PI / 2;
  const raio = i % 2 === 0 ? 43 + ((i * 7) % 5) : 33 + ((i * 5) % 4);
  return `${(50 + raio * Math.cos(angulo)).toFixed(1)},${(50 + raio * Math.sin(angulo)).toFixed(1)}`;
}).join(' ');

interface Props {
  /** Classe de preenchimento, como `fill-proibido`. */
  cor: string;
  className?: string;
  children: ReactNode;
}

/** O estouro das onomatopeias; estica para o tamanho que receber. */
export function Explosao({ cor, className = '', children }: Props) {
  return (
    <div className={`relative grid grid-cols-1 place-items-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        <polygon points={contorno} className="fill-ciano" transform="translate(2.5 3)" />
        <polygon
          points={contorno}
          className={`stroke-tinta ${cor}`}
          strokeWidth="4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative max-w-full min-w-0">{children}</div>
    </div>
  );
}
