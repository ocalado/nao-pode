import { useState } from 'react';
import { irPara, usePasso } from '../hooks/usePasso';
import type { Config, Time } from '../lib/jogo';
import { DefinirRegras } from './DefinirRegras';
import { DefinirTimes } from './DefinirTimes';
import { Inicio } from './Inicio';

interface Props {
  times: Time[];
  config: Config;
  aoIniciar: (nomes: string[], config: Config) => void;
}

/** Guarda as escolhas enquanto a pessoa vai e volta entre as telas de preparo. */
export function Configuracao({ times, config: inicial, aoIniciar }: Props) {
  const passo = usePasso();
  const [nomes, setNomes] = useState(() => times.map((t) => t.nome));
  const [config, setConfig] = useState(inicial);

  switch (passo) {
    case 'inicio':
      return <Inicio aoComecar={() => irPara('times')} />;
    case 'times':
      return <DefinirTimes nomes={nomes} setNomes={setNomes} aoAvancar={() => irPara('regras')} />;
    case 'regras':
      return (
        <DefinirRegras
          config={config}
          setConfig={setConfig}
          aoIniciar={() => aoIniciar(nomes, config)}
        />
      );
  }
}
