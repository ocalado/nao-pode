import { Check, SkipForward, X } from 'lucide-react';
import type { Carta } from '../lib/cartas';
import { saldo, type Jogo, type Resultado } from '../lib/jogo';
import { Botao } from './Botao';
import { PlacaDoTime } from './PlacaDoTime';

const opcoes = [
  { valor: 'acertou', texto: 'Acertou', Icone: Check, cor: 'bg-liberado' },
  { valor: 'naoPode', texto: 'Não pode', Icone: X, cor: 'bg-proibido' },
  { valor: 'pulou', texto: 'Pulou', Icone: SkipForward, cor: 'bg-tinta' },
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
    <PlacaDoTime time={jogo.vez}>
      <header>
        <h1 className="text-5xl leading-none font-black tracking-tight">Tempo esgotado</h1>
        <p className="mt-3 text-xl">
          {jogo.times[jogo.vez].nome} fez{' '}
          <strong className="font-black">
            {total} {Math.abs(total) === 1 ? 'ponto' : 'pontos'}
          </strong>{' '}
          nesta rodada.
        </p>
      </header>

      {jogo.jogadas.length === 0 ? (
        <p className="flex-1 text-lg">Nenhuma carta foi jogada.</p>
      ) : (
        <div className="flex-1">
          <p className="mb-2 text-lg">Algo errado? Toque para corrigir.</p>
          <ul className="flex flex-col gap-2">
            {jogo.jogadas.map((jogada, i) => {
              const palavra = cartaPorId.get(jogada.cartaId)!.palavra;
              return (
                <li
                  key={i}
                  className="text-tinta flex items-center justify-between gap-2 rounded-lg bg-white py-1 pr-1 pl-3"
                >
                  <span className="min-w-0 pt-1 text-lg leading-tight font-bold break-words">
                    {palavra}
                  </span>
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
                        className={`grid size-11 place-items-center rounded-lg ${jogada.resultado === valor ? `${cor} text-white` : 'text-neutral-500'}`}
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

      <Botao estilo="claro" grande onClick={aoConfirmar}>
        Confirmar pontos
      </Botao>
    </PlacaDoTime>
  );
}
