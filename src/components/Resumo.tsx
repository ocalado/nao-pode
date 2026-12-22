import { Check, SkipForward, X } from 'lucide-react';
import type { Carta } from '../lib/cartas';
import { coresDosTimes } from '../lib/cores';
import { saldo, type Jogo, type Resultado } from '../lib/jogo';
import { Botao } from './Botao';
import { Quadro } from './Quadro';

const opcoes = [
  { valor: 'acertou', texto: 'Acertou', Icone: Check, cor: 'bg-verde' },
  { valor: 'naoPode', texto: 'Não pode', Icone: X, cor: 'bg-proibido text-white' },
  { valor: 'pulou', texto: 'Pulou', Icone: SkipForward, cor: 'bg-tinta text-white' },
] as const;

interface Props {
  jogo: Jogo;
  cartaPorId: Map<string, Carta>;
  aoCorrigir: (indice: number, resultado: Resultado) => void;
  aoConfirmar: () => void;
}

export function Resumo({ jogo, cartaPorId, aoCorrigir, aoConfirmar }: Props) {
  const total = saldo(jogo.jogadas);
  return (
    <Quadro cor={coresDosTimes[jogo.vez]}>
      <header className="border-tinta border-4 bg-white px-4 py-3">
        <h1 className="letreiro text-4xl leading-none">Tempo esgotado</h1>
        <p className="mt-2 text-lg leading-snug">
          {jogo.times[jogo.vez].nome} fez{' '}
          <strong>
            {total} {Math.abs(total) === 1 ? 'ponto' : 'pontos'}
          </strong>{' '}
          nesta rodada.
        </p>
      </header>

      {jogo.jogadas.length === 0 ? (
        <p className="border-tinta mb-auto self-start border-4 bg-white px-4 py-2 text-lg">
          Nenhuma carta foi jogada.
        </p>
      ) : (
        <div className="flex-1">
          <p className="border-tinta bg-amarelo mb-3 inline-block border-[3px] px-3 py-1">
            Algo errado? Toque para corrigir.
          </p>
          <ul className="flex flex-col gap-2">
            {jogo.jogadas.map((jogada, i) => {
              const palavra = cartaPorId.get(jogada.cartaId)!.palavra;
              return (
                <li
                  key={i}
                  className="border-tinta flex items-center justify-between gap-2 border-[3px] bg-white py-1 pr-1 pl-3"
                >
                  <span className="min-w-0 text-lg leading-tight break-words">{palavra}</span>
                  <span
                    role="group"
                    aria-label={`Resultado de ${palavra}`}
                    className="flex shrink-0"
                  >
                    {opcoes.map(({ valor, texto, Icone, cor }) => (
                      <button
                        key={valor}
                        type="button"
                        aria-label={texto}
                        aria-pressed={jogada.resultado === valor}
                        className={`grid size-11 place-items-center rounded-lg ${jogada.resultado === valor ? `border-tinta border-[3px] ${cor}` : 'text-neutral-500'}`}
                        onClick={() => aoCorrigir(i, valor)}
                      >
                        <Icone aria-hidden="true" size={22} strokeWidth={3} />
                      </button>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <Botao grande onClick={aoConfirmar}>
        Confirmar pontos
      </Botao>
    </Quadro>
  );
}
