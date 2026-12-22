import { Check, Pause, Play, SkipForward, X } from 'lucide-react';
import { useRef } from 'react';
import { useCronometro } from '../hooks/useCronometro';
import { useTelaAcesa } from '../hooks/useTelaAcesa';
import type { Carta } from '../lib/cartas';
import { coresDosTimes } from '../lib/cores';
import { pulosRestantes, saldo, type Jogo, type Resultado } from '../lib/jogo';
import { Anel } from './Anel';
import { Botao } from './Botao';
import { Balao } from './Balao';
import { Explosao } from './Explosao';
import { Quadro } from './Quadro';

/** Ignora o segundo toque de um toque duplo, que valeria para a carta seguinte. */
const INTERVALO_MINIMO_MS = 350;

/** A onomatopeia que aparece por um instante a cada carta. */
const estouros: Record<Resultado, { texto: string; cor: string }> = {
  acertou: { texto: 'Boa!', cor: 'fill-verde' },
  naoPode: { texto: 'Opa!', cor: 'fill-proibido' },
  pulou: { texto: 'Zum!', cor: 'fill-amarelo' },
};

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
  const ultima = jogo.jogadas.at(-1);
  const estouro = ultima && estouros[ultima.resultado];
  useTelaAcesa(!pausado);

  const tocar = (resultado: Resultado) => {
    const agora = Date.now();
    if (agora - ultimoToque.current < INTERVALO_MINIMO_MS) return;
    ultimoToque.current = agora;
    aoRegistrar(resultado);
  };

  return (
    <Quadro cor={coresDosTimes[jogo.vez]}>
      <header className="relative flex items-center justify-between gap-3">
        <div className="border-tinta min-w-0 border-4 bg-white px-3 py-1">
          <p className="truncate text-lg">{jogo.times[jogo.vez].nome}</p>
          <p className="letreiro text-2xl leading-none">Rodada: {saldo(jogo.jogadas)}</p>
        </div>
        <Anel restanteMs={restante} totalMs={jogo.config.segundos * 1000} />
        {estouro && (
          <div
            key={jogo.jogadas.length}
            aria-hidden="true"
            className="impacto pointer-events-none absolute -top-2 right-16 z-10"
          >
            <Explosao cor={estouro.cor} className="h-24 w-36">
              <span className="letreiro letreiro-contornado text-3xl">{estouro.texto}</span>
            </Explosao>
          </div>
        )}
      </header>

      {pausado ? (
        <div className="flex flex-1 flex-col justify-center gap-4">
          <Balao>
            <h1 className="letreiro text-5xl leading-none">Jogo pausado</h1>
            <p className="mt-3 text-lg">A carta fica escondida até você continuar.</p>
          </Balao>
          <Botao grande className="flex items-center justify-center gap-2" onClick={aoContinuar}>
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
            className="carta-nova border-tinta flex flex-1 flex-col border-4 bg-white text-center"
          >
            <h1 className="letreiro baixa:py-2 baixa:text-4xl grid flex-1 place-items-center px-2 py-3 text-[min(3rem,12vw)] leading-none break-words">
              {carta.palavra}
            </h1>
            <div className="border-tinta bg-proibido baixa:py-2 border-t-4 px-3 py-4 text-white">
              <h2 className="sr-only">Palavras proibidas</h2>
              <ul className="baixa:gap-1 baixa:text-xl flex flex-col gap-2 text-[min(1.5rem,5.8vw)] leading-tight">
                {carta.proibidas.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </article>

          <div className="grid grid-cols-2 gap-2">
            <Botao
              estilo="vermelho"
              className="baixa:h-14 flex h-16 items-center justify-center gap-2 text-2xl! whitespace-nowrap"
              onClick={() => tocar('naoPode')}
            >
              <X aria-hidden="true" strokeWidth={4} className="shrink-0" /> Não pode!
            </Botao>
            <Botao
              estilo="verde"
              className="baixa:h-14 flex h-16 items-center justify-center gap-2 text-2xl! whitespace-nowrap"
              onClick={() => tocar('acertou')}
            >
              <Check aria-hidden="true" strokeWidth={4} className="shrink-0" /> Acertou
            </Botao>
            <Botao
              estilo="branco"
              className="flex items-center justify-center gap-2"
              disabled={pulos === 0}
              onClick={() => tocar('pulou')}
            >
              <SkipForward aria-hidden="true" /> Pular{pulos !== null && ` (${pulos})`}
            </Botao>
            <Botao
              estilo="branco"
              className="flex items-center justify-center gap-2"
              onClick={aoPausar}
            >
              <Pause aria-hidden="true" /> Pausar
            </Botao>
          </div>
        </>
      )}
    </Quadro>
  );
}
