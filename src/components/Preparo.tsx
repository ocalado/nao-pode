import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Passo } from '../hooks/usePasso';
import { Quadro } from './Quadro';

const abas: { passo: Passo; texto: string }[] = [
  { passo: 'times', texto: 'Times' },
  { passo: 'regras', texto: 'Regras' },
];

interface Props {
  passo: Passo;
  titulo: string;
  aoEnviar: () => void;
  children: ReactNode;
}

/** Moldura das telas de times e de regras, com a navegação entre elas. */
export function Preparo({ passo, titulo, aoEnviar, children }: Props) {
  return (
    <Quadro cor="bg-amarelo" ponto="#ff9d2e">
      <nav aria-label="Preparar partida" className="flex gap-2">
        <a
          href="#"
          aria-label="Voltar ao início"
          className="border-tinta grid size-12 shrink-0 place-items-center rounded-xl border-[3px] bg-white"
        >
          <ArrowLeft aria-hidden="true" strokeWidth={3} />
        </a>
        <div className="border-tinta divide-tinta flex flex-1 divide-x-[3px] overflow-hidden rounded-xl border-[3px]">
          {abas.map((aba) => (
            <a
              key={aba.passo}
              href={`#${aba.passo}`}
              aria-current={aba.passo === passo ? 'page' : undefined}
              className="letreiro aria-[current=page]:bg-tinta grid flex-1 place-items-center bg-white text-2xl leading-none -outline-offset-4 aria-[current=page]:text-white"
            >
              {aba.texto}
            </a>
          ))}
        </div>
      </nav>
      <form
        className="baixa:gap-3 flex flex-1 flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          aoEnviar();
        }}
      >
        <h1 className="letreiro mt-2 text-5xl leading-none">{titulo}</h1>
        {children}
      </form>
    </Quadro>
  );
}
