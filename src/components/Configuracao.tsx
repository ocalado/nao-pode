import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import type { Sincronia } from '../hooks/useJogo';
import { coresDosTimes } from '../lib/cores';
import { cartasDoModo } from '../lib/api';
import type { Carta } from '../lib/cartas';
import { MAX_TIMES, MIN_TIMES, type Config, type Time } from '../lib/jogo';
import { Botao } from './Botao';
import { Explosao } from './Explosao';
import { Quadro } from './Quadro';

interface OpcoesProps<T> {
  titulo: string;
  nome: string;
  valor: T;
  opcoes: { valor: T; texto: string }[];
  aoMudar: (valor: T) => void;
}

function Opcoes<T extends number | null>({ titulo, nome, valor, opcoes, aoMudar }: OpcoesProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="letreiro mb-1 text-2xl">{titulo}</legend>
      <div className="flex gap-2">
        {opcoes.map((o) => (
          <label
            key={String(o.valor)}
            className="letreiro border-tinta has-checked:bg-proibido grid min-h-12 flex-1 place-items-center rounded-xl border-[3px] bg-white px-1 text-center text-2xl leading-none has-checked:text-white"
          >
            <input
              type="radio"
              name={nome}
              className="sr-only"
              checked={o.valor === valor}
              onChange={() => aoMudar(o.valor)}
            />
            {o.texto}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface Props {
  times: Time[];
  config: Config;
  cartas: Carta[];
  sincronia: Sincronia;
  aoIniciar: (nomes: string[], config: Config) => void;
}

export function Configuracao({ times, config: inicial, cartas, sincronia, aoIniciar }: Props) {
  const [nomes, setNomes] = useState(() => times.map((t) => t.nome));
  const [config, setConfig] = useState(inicial);

  return (
    <Quadro cor="bg-amarelo" ponto="#ff9d2e">
      <form
        className="flex flex-col gap-6 pb-3"
        onSubmit={(e) => {
          e.preventDefault();
          aoIniciar(nomes, config);
        }}
      >
        <header>
          <Explosao cor="fill-proibido" className="-mx-1 h-64">
            <h1
              aria-label="Não Pode"
              className="letreiro letreiro-contornado -rotate-6 text-center text-7xl leading-[0.9]"
            >
              Não
              <br />P
              <svg viewBox="0 0 64 64" className="-mx-0.5 inline size-[0.8em] align-[-0.06em]">
                <circle cx="32" cy="32" r="31" className="fill-tinta" />
                <circle
                  cx="32"
                  cy="32"
                  r="19.5"
                  className="stroke-proibido fill-white"
                  strokeWidth="11"
                />
                <path d="M17 17 47 47" className="stroke-tinta" strokeWidth="15" />
                <path d="M16 16 48 48" className="stroke-proibido" strokeWidth="9" />
              </svg>
              de
            </h1>
          </Explosao>
          <p className="border-tinta mt-1 border-4 bg-white px-4 py-3 text-[min(1.125rem,4.6vw)] leading-snug">
            Faça seu time adivinhar a palavra sem falar nenhuma das 5 proibidas. Falou, a carta não
            vale ponto. Pulou, perde 1 ponto.
          </p>
        </header>

        <fieldset className="min-w-0">
          <legend className="letreiro mb-1 text-2xl">Times</legend>
          <div className="flex flex-col gap-2">
            {nomes.map((nome, i) => (
              <div
                key={i}
                className={`border-tinta flex items-center rounded-xl border-[3px] ${coresDosTimes[i]}`}
              >
                <input
                  aria-label={`Nome do time ${i + 1}`}
                  className="min-h-12 min-w-0 flex-1 rounded-lg px-4 text-xl placeholder:text-black/70"
                  value={nome}
                  maxLength={20}
                  placeholder={`Time ${i + 1}`}
                  onChange={(e) => setNomes(nomes.map((n, k) => (k === i ? e.target.value : n)))}
                />
                {nomes.length > MIN_TIMES && (
                  <button
                    type="button"
                    aria-label={`Remover ${nome || `time ${i + 1}`}`}
                    className="grid size-12 place-items-center rounded-lg"
                    onClick={() => setNomes(nomes.filter((_, k) => k !== i))}
                  >
                    <X aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
            {nomes.length < MAX_TIMES && (
              <button
                type="button"
                className="flex min-h-12 items-center gap-2 self-start rounded-lg pr-3 text-lg"
                onClick={() => setNomes([...nomes, `Time ${nomes.length + 1}`])}
              >
                <Plus aria-hidden="true" /> Adicionar time
              </button>
            )}
          </div>
        </fieldset>

        <label className="flex items-center justify-between gap-4 rounded-lg">
          <span>
            <span className="letreiro block text-2xl">Modo fácil</span>
            <span id="modo-facil-explicacao" className="block leading-snug">
              Para jogar com crianças: as cartas difíceis ficam de fora.
            </span>
          </span>
          <input
            type="checkbox"
            role="switch"
            aria-label="Modo fácil"
            aria-describedby="modo-facil-explicacao"
            className="peer sr-only"
            checked={config.facil}
            onChange={(e) => setConfig({ ...config, facil: e.target.checked })}
          />
          <span
            aria-hidden="true"
            className="border-tinta peer-checked:bg-verde after:bg-tinta h-10 w-18 shrink-0 rounded-full border-[3px] bg-white p-[3px] transition-colors after:block after:size-7 after:rounded-full after:transition-transform peer-checked:after:translate-x-8 motion-reduce:transition-none motion-reduce:after:transition-none"
          />
        </label>

        <Opcoes
          titulo="Segundos por rodada"
          nome="segundos"
          valor={config.segundos}
          opcoes={[30, 60, 90, 120].map((v) => ({ valor: v, texto: String(v) }))}
          aoMudar={(segundos) => setConfig({ ...config, segundos })}
        />
        <Opcoes
          titulo="Pontos para vencer"
          nome="meta"
          valor={config.meta}
          opcoes={[10, 20, 30, 50].map((v) => ({ valor: v, texto: String(v) }))}
          aoMudar={(meta) => setConfig({ ...config, meta })}
        />
        <Opcoes<number | null>
          titulo="Pulos por rodada"
          nome="pulos"
          valor={config.pulos}
          opcoes={[
            { valor: 0, texto: '0' },
            { valor: 1, texto: '1' },
            { valor: 3, texto: '3' },
            { valor: null, texto: 'Livre' },
          ]}
          aoMudar={(pulos) => setConfig({ ...config, pulos })}
        />

        <Botao type="submit" estilo="vermelho" grande>
          Iniciar partida
        </Botao>
        <p role="status">
          {cartasDoModo(cartas, config.facil).length} cartas no baralho.
          {sincronia === 'falhou' &&
            ' Não deu para buscar cartas novas, então o jogo usa as que já estão neste aparelho.'}
        </p>
      </form>
    </Quadro>
  );
}
