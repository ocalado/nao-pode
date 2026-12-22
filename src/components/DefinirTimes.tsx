import { Plus, X } from 'lucide-react';
import { coresDosTimes } from '../lib/cores';
import { MAX_TIMES, MIN_TIMES } from '../lib/jogo';
import { Botao } from './Botao';
import { Preparo } from './Preparo';

interface Props {
  nomes: string[];
  setNomes: (nomes: string[]) => void;
  aoAvancar: () => void;
}

export function DefinirTimes({ nomes, setNomes, aoAvancar }: Props) {
  return (
    <Preparo passo="times" titulo="Definir times" aoEnviar={aoAvancar}>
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
      <Botao type="submit" estilo="vermelho" grande className="mt-auto">
        Definir regras
      </Botao>
    </Preparo>
  );
}
