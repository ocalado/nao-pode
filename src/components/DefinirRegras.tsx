import type { Config } from '../lib/jogo';
import { Botao } from './Botao';
import { Preparo } from './Preparo';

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
  config: Config;
  setConfig: (config: Config) => void;
  aoIniciar: () => void;
}

export function DefinirRegras({ config, setConfig, aoIniciar }: Props) {
  return (
    <Preparo passo="regras" titulo="Definir regras" aoEnviar={aoIniciar}>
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

      <Botao type="submit" estilo="vermelho" grande className="mt-auto">
        Iniciar partida
      </Botao>
    </Preparo>
  );
}
