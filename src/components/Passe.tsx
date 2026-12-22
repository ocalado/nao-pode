import type { Jogo } from '../lib/jogo';
import { Botao } from './Botao';
import { PlacaDoTime } from './PlacaDoTime';
import { Placar } from './Placar';

interface Props {
  jogo: Jogo;
  aoComecar: () => void;
  aoSair: () => void;
}

export function Passe({ jogo, aoComecar, aoSair }: Props) {
  return (
    <PlacaDoTime time={jogo.vez}>
      <div className="my-auto">
        <p className="text-2xl font-bold">Agora é a vez de</p>
        <h1 className="mt-1 text-6xl leading-none font-black tracking-tight break-words">
          {jogo.times[jogo.vez].nome}
        </h1>
        <p className="mt-5 text-xl leading-snug">
          Passe o celular para quem vai explicar. Um adversário fica de olho nas palavras proibidas.
        </p>
      </div>
      <Placar times={jogo.times} />
      <p>
        Vence quem chegar a {jogo.config.meta} pontos.
        {jogo.config.facil && ' O modo fácil está ligado.'}
      </p>
      <Botao estilo="claro" grande onClick={aoComecar}>
        Começar rodada
      </Botao>
      <Botao estilo="texto" onClick={aoSair}>
        Abandonar partida
      </Botao>
    </PlacaDoTime>
  );
}
