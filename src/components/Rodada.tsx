import { Check, Pause, Play, SkipForward, X } from 'lucide-react';
import { useRef } from 'react';
import { useCronometro } from '../hooks/useCronometro';
import { useTelaAcesa } from '../hooks/useTelaAcesa';
import type { Carta } from '../lib/cartas';
import { pulosRestantes, saldo, type Jogo, type Resultado } from '../lib/jogo';
import { Anel } from './Anel';
import { Botao } from './Botao';
import { PlacaDoTime } from './PlacaDoTime';

/** Ignora o segundo toque de um toque duplo, que valeria para a carta seguinte. */
const INTERVALO_MINIMO_MS = 350;

interface Props {
  jogo: Jogo;
  carta: Carta;
  aoRegistrar: (resultado: Resultado) => void;
  aoPausar: () => void;
  aoContinuar: () => void;
  aoAcabar: () => void;
  aoSair: () => void;
}

export function Rodada({
  jogo,
  carta,
  aoRegistrar,
  aoPausar,
  aoContinuar,
  aoAcabar,
  aoSair,
}: Props) {
  const restante = useCronometro(jogo.terminaEm, jogo.restanteMs, aoAcabar);
  const ultimoToque = useRef(0);
  const pausado = jogo.terminaEm === null;
  const pulos = pulosRestantes(jogo);
  useTelaAcesa(!pausado);

  const tocar = (resultado: Resultado) => {
    const agora = Date.now();
    if (agora - ultimoToque.current < INTERVALO_MINIMO_MS) return;
    ultimoToque.current = agora;
    aoRegistrar(resultado);
  };

  return (
    <PlacaDoTime time={jogo.vez}>
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xl font-bold">{jogo.times[jogo.vez].nome}</p>
          <p className="text-lg">Rodada: {saldo(jogo.jogadas)}</p>
        </div>
        <Anel restanteMs={restante} totalMs={jogo.config.segundos * 1000} />
      </header>

      {pausado ? (
        <div className="flex flex-1 flex-col justify-center gap-4">
          <h1 className="text-5xl font-black">Jogo pausado</h1>
          <p className="text-xl">A carta fica escondida até você continuar.</p>
          <Botao
            estilo="claro"
            grande
            className="flex items-center justify-center gap-2"
            onClick={aoContinuar}
          >
            <Play aria-hidden="true" /> Continuar
          </Botao>
          <Botao estilo="texto" onClick={aoSair}>
            Abandonar partida
          </Botao>
        </div>
      ) : (
        <>
          <article
            key={`${jogo.jogadas.length}-${carta.id}`}
            className="carta-nova flex flex-1 flex-col overflow-hidden rounded-2xl bg-white text-center"
          >
            <h1 className="text-tinta baixa:py-3 baixa:text-3xl grid flex-1 place-items-center px-3 py-5 text-4xl leading-none font-black tracking-tight break-words">
              {carta.palavra}
            </h1>
            <div className="bg-proibido baixa:py-2 m-2 rounded-xl px-3 py-4">
              <h2 className="sr-only">Palavras proibidas</h2>
              <ul className="baixa:gap-1 baixa:text-xl flex flex-col gap-2 text-2xl leading-tight font-bold">
                {carta.proibidas.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </article>

          <div className="grid grid-cols-2 gap-2">
            <Botao
              estilo="claro"
              className="baixa:h-14 flex h-16 items-center justify-center gap-2 whitespace-nowrap"
              onClick={() => tocar('naoPode')}
            >
              <X aria-hidden="true" strokeWidth={4} className="text-proibido" /> Não pode!
            </Botao>
            <Botao
              estilo="claro"
              className="baixa:h-14 flex h-16 items-center justify-center gap-2 whitespace-nowrap"
              onClick={() => tocar('acertou')}
            >
              <Check aria-hidden="true" strokeWidth={4} className="text-liberado" /> Acertou
            </Botao>
            <Botao
              estilo="discreto"
              className="flex items-center justify-center gap-2"
              disabled={pulos === 0}
              onClick={() => tocar('pulou')}
            >
              <SkipForward aria-hidden="true" /> Pular{pulos !== null && ` (${pulos})`}
            </Botao>
            <Botao
              estilo="discreto"
              className="flex items-center justify-center gap-2"
              onClick={aoPausar}
            >
              <Pause aria-hidden="true" /> Pausar
            </Botao>
          </div>
        </>
      )}
    </PlacaDoTime>
  );
}
