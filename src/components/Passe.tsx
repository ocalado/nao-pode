import { coresDosTimes } from '../lib/cores';
import type { Jogo } from '../lib/jogo';
import { Balao } from './Balao';
import { Botao } from './Botao';
import { Placar } from './Placar';
import { Quadro } from './Quadro';

interface Props {
  jogo: Jogo;
  aoComecar: () => void;
  aoSair: () => void;
}

export function Passe({ jogo, aoComecar, aoSair }: Props) {
  return (
    <Quadro cor={coresDosTimes[jogo.vez]}>
      <Balao className="my-auto">
        <p className="text-xl">Agora é a vez de</p>
        <h1 className="letreiro baixa:text-4xl mt-1 text-6xl leading-none break-words">
          {jogo.times[jogo.vez].nome}
        </h1>
        <p className="baixa:mt-2 baixa:text-base mt-4 text-lg leading-snug">
          Passe o celular para quem vai explicar. Um adversário fica de olho nas palavras proibidas.
        </p>
      </Balao>
      <Placar times={jogo.times} />
      <p>
        Vence quem chegar a {jogo.config.meta} pontos.
        {jogo.config.facil && ' O modo fácil está ligado.'}
      </p>
      <Botao grande onClick={aoComecar}>
        Começar rodada
      </Botao>
      <Botao estilo="texto" onClick={aoSair}>
        Abandonar partida
      </Botao>
    </Quadro>
  );
}
