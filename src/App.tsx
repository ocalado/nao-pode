import { useEffect } from 'react';
import { Configuracao } from './components/Configuracao';
import { Fim } from './components/Fim';
import { Passe } from './components/Passe';
import { Resumo } from './components/Resumo';
import { Rodada } from './components/Rodada';
import { useJogo } from './hooks/useJogo';
import * as regras from './lib/jogo';

export default function App() {
  const { jogo, setJogo, cartaPorId, ids, sincronia } = useJogo();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [jogo.fase]);

  const sair = () => {
    if (window.confirm('Abandonar a partida? O placar será perdido.')) {
      setJogo(regras.voltarAoInicio);
    }
  };

  switch (jogo.fase) {
    case 'config':
      return (
        <Configuracao
          times={jogo.times}
          config={jogo.config}
          totalDeCartas={ids.length}
          sincronia={sincronia}
          aoIniciar={(nomes, config) => setJogo((j) => regras.iniciarPartida(j, nomes, config))}
        />
      );
    case 'passe':
      return (
        <Passe
          jogo={jogo}
          aoComecar={() => setJogo((j) => regras.comecarRodada(j, Date.now()))}
          aoSair={sair}
        />
      );
    case 'rodada':
      return (
        <Rodada
          jogo={jogo}
          carta={cartaPorId.get(jogo.baralho[0])!}
          aoRegistrar={(r) => setJogo((j) => regras.registrar(j, r, ids))}
          aoPausar={() => setJogo((j) => regras.pausar(j, Date.now()))}
          aoContinuar={() => setJogo((j) => regras.continuar(j, Date.now()))}
          aoAcabar={() => setJogo(regras.encerrarRodada)}
          aoSair={sair}
        />
      );
    case 'resumo':
      return (
        <Resumo
          jogo={jogo}
          cartaPorId={cartaPorId}
          aoCorrigir={(i, r) => setJogo((j) => regras.corrigir(j, i, r))}
          aoConfirmar={() => setJogo(regras.confirmarRodada)}
        />
      );
    case 'fim':
      return (
        <Fim
          jogo={jogo}
          aoRevanche={() => setJogo(regras.revanche)}
          aoNovaPartida={() => setJogo(regras.voltarAoInicio)}
        />
      );
  }
}
