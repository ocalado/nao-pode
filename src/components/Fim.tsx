import { coresDosTimes } from '../lib/cores';
import type { Jogo } from '../lib/jogo';
import { Botao } from './Botao';
import { Explosao } from './Explosao';
import { Placar } from './Placar';
import { Quadro } from './Quadro';

interface Props {
  jogo: Jogo;
  aoRevanche: () => void;
  aoNovaPartida: () => void;
}

export function Fim({ jogo, aoRevanche, aoNovaPartida }: Props) {
  const maior = Math.max(...jogo.times.map((t) => t.pontos));
  const vencedor = jogo.times.findIndex((t) => t.pontos === maior);
  return (
    <Quadro cor={coresDosTimes[vencedor]}>
      <Explosao
        cor="fill-proibido"
        className="baixa:min-h-56 -mx-2 my-auto min-h-80 px-14 py-16 text-center"
      >
        <h1 className="letreiro letreiro-contornado baixa:text-4xl -rotate-6 text-5xl leading-none break-words">
          {jogo.times[vencedor].nome} venceu!
        </h1>
      </Explosao>
      <Placar times={jogo.times} />
      <Botao grande onClick={aoRevanche}>
        Jogar revanche
      </Botao>
      <Botao estilo="texto" onClick={aoNovaPartida}>
        Mudar times e regras
      </Botao>
    </Quadro>
  );
}
