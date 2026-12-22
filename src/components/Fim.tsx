import type { Jogo } from '../lib/jogo';
import { Botao } from './Botao';
import { PlacaDoTime } from './PlacaDoTime';
import { Placar } from './Placar';

interface Props {
  jogo: Jogo;
  aoRevanche: () => void;
  aoNovaPartida: () => void;
}

export function Fim({ jogo, aoRevanche, aoNovaPartida }: Props) {
  const maior = Math.max(...jogo.times.map((t) => t.pontos));
  const vencedor = jogo.times.findIndex((t) => t.pontos === maior);
  return (
    <PlacaDoTime time={vencedor}>
      <div className="my-auto">
        <h1 className="text-6xl leading-none font-black tracking-tight break-words">
          {jogo.times[vencedor].nome} venceu!
        </h1>
      </div>
      <Placar times={jogo.times} />
      <Botao estilo="claro" grande onClick={aoRevanche}>
        Jogar revanche
      </Botao>
      <Botao estilo="texto" onClick={aoNovaPartida}>
        Mudar times e regras
      </Botao>
    </PlacaDoTime>
  );
}
