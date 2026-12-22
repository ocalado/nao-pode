import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import type { Sincronia } from '../hooks/useJogo';
import { coresDosTimes } from '../lib/cores';
import { cartasDoModo } from '../lib/api';
import type { Carta } from '../lib/cartas';
import { MAX_TIMES, MIN_TIMES, type Config, type Time } from '../lib/jogo';
import { Botao } from './Botao';

interface OpcoesProps<T> {
  titulo: string;
  nome: string;
  valor: T;
  opcoes: { valor: T; texto: string }[];
  aoMudar: (valor: T) => void;
}

function Opcoes<T extends number | null>({ titulo, nome, valor, opcoes, aoMudar }: OpcoesProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-lg font-bold">{titulo}</legend>
      <div className="flex gap-2">
        {opcoes.map((o) => (
          <label
            key={String(o.valor)}
            className="border-tinta has-checked:bg-tinta grid min-h-12 flex-1 place-items-center rounded-lg border-2 px-1 pt-1 text-center text-lg leading-tight font-bold has-checked:text-white"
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
    <main className="area-segura bg-aviso min-h-dvh">
      <form
        className="mx-auto flex max-w-md flex-col gap-7 px-3 py-6"
        onSubmit={(e) => {
          e.preventDefault();
          aoIniciar(nomes, config);
        }}
      >
        <header>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 64 64" className="size-28 shrink-0" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r="27"
                className="stroke-proibido fill-white"
                strokeWidth="9"
              />
              <path d="M13 13 51 51" className="stroke-proibido" strokeWidth="9" />
            </svg>
            <h1 className="pt-2 text-6xl leading-[0.85] font-black tracking-tight">
              Não <br />
              Pode
            </h1>
          </div>
          <p className="mt-5 text-lg leading-snug">
            Faça seu time adivinhar a palavra sem falar nenhuma das 5 proibidas. Falou, perde ponto.
          </p>
        </header>

        <fieldset>
          <legend className="mb-2 text-lg font-bold">Times</legend>
          <div className="flex flex-col gap-2">
            {nomes.map((nome, i) => (
              <div
                key={i}
                className={`flex items-center rounded-lg text-white ${coresDosTimes[i]}`}
              >
                <input
                  aria-label={`Nome do time ${i + 1}`}
                  className="min-h-12 min-w-0 flex-1 rounded-lg px-4 pt-1 text-xl font-bold placeholder:text-white/80"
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
                className="flex min-h-12 items-center gap-2 self-start rounded-lg pr-3 text-lg font-bold"
                onClick={() => setNomes([...nomes, `Time ${nomes.length + 1}`])}
              >
                <Plus aria-hidden="true" /> Adicionar time
              </button>
            )}
          </div>
        </fieldset>

        <label className="flex items-center justify-between gap-4 rounded-lg">
          <span>
            <span className="block text-lg font-bold">Modo fácil</span>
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
            className="border-tinta peer-checked:bg-liberado after:bg-tinta h-10 w-18 shrink-0 rounded-full border-2 p-1 transition-colors after:block after:size-7 after:rounded-full after:transition-transform peer-checked:after:translate-x-8 peer-checked:after:bg-white motion-reduce:transition-none motion-reduce:after:transition-none"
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

        <Botao type="submit" grande>
          Iniciar partida
        </Botao>
        <p role="status">
          {cartasDoModo(cartas, config.facil).length} cartas no baralho.
          {sincronia === 'falhou' &&
            ' Não deu para buscar cartas novas, então o jogo usa as que já estão neste aparelho.'}
        </p>
      </form>
    </main>
  );
}
