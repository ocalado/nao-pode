import { useEffect, useMemo, useState } from 'react';
import { buscarCartas, cartasDoModo, lerCartas } from '../lib/api';
import { cartas as cartasDoSite, type Carta } from '../lib/cartas';
import {
  iniciarPartida,
  jogoInicial,
  restaurar,
  trocarCartas,
  type Config,
  type Jogo,
} from '../lib/jogo';

const CHAVE_JOGO = 'nao-pode:jogo';
const CHAVE_CARTAS = 'nao-pode:cartas';

export type Sincronia = 'buscando' | 'atualizado' | 'falhou';

interface Estado {
  jogo: Jogo;
  cartas: Carta[];
  /** Cartas recebidas no meio de uma rodada, à espera do fim dela. */
  novas: Carta[] | null;
}

const idsDe = (cartas: Carta[], facil = false) => cartasDoModo(cartas, facil).map((c) => c.id);

function ler(chave: string): string | null {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

function salvar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Sem armazenamento (aba privada, por exemplo) o jogo segue só na memória.
  }
}

function copiaSalva(): Carta[] | null {
  try {
    return lerCartas(JSON.parse(ler(CHAVE_CARTAS) ?? 'null'));
  } catch {
    return null;
  }
}

function estadoInicial(): Estado {
  const cartas = copiaSalva() ?? cartasDoSite;
  const ids = idsDe(cartas);
  return {
    jogo: restaurar(ler(CHAVE_JOGO), ids, Date.now()) ?? jogoInicial(ids),
    cartas,
    novas: null,
  };
}

/** Aplica as cartas novas, a menos que a rodada ou o resumo ainda usem as antigas. */
function assentar(estado: Estado): Estado {
  const { jogo, cartas, novas } = estado;
  if (!novas || jogo.fase === 'rodada' || jogo.fase === 'resumo') return estado;
  const { facil } = jogo.config;
  return {
    jogo: trocarCartas(jogo, idsDe(cartas, facil), idsDe(novas, facil)),
    cartas: novas,
    novas: null,
  };
}

/** Partida e cartas, salvas no navegador para sobreviver a recarregamento e falta de internet. */
export function useJogo() {
  const [estado, setEstado] = useState(estadoInicial);
  const [sincronia, setSincronia] = useState<Sincronia>('buscando');
  const { jogo, cartas } = estado;

  useEffect(() => {
    const controle = new AbortController();
    const buscar = async () => {
      try {
        const novas = await buscarCartas(controle.signal);
        if (controle.signal.aborted) return;
        setEstado((e) => assentar({ ...e, novas }));
        setSincronia('atualizado');
      } catch {
        if (!controle.signal.aborted) setSincronia('falhou');
      }
    };
    void buscar();
    window.addEventListener('online', buscar);
    return () => {
      controle.abort();
      window.removeEventListener('online', buscar);
    };
  }, []);

  // As cartas são salvas junto com o jogo que as usa, nunca antes.
  useEffect(() => salvar(CHAVE_CARTAS, cartas), [cartas]);
  useEffect(() => salvar(CHAVE_JOGO, jogo), [jogo]);

  const cartaPorId = useMemo(() => new Map(cartas.map((c) => [c.id, c])), [cartas]);
  const { facil } = jogo.config;
  const ids = useMemo(() => idsDe(cartas, facil), [cartas, facil]);
  const setJogo = (mudar: (jogo: Jogo) => Jogo) =>
    setEstado((e) => assentar({ ...e, jogo: mudar(e.jogo) }));

  /** Começa a partida; se o modo mudou, o baralho muda junto. */
  const iniciar = (nomes: string[], config: Config) =>
    setEstado((e) => {
      const antes = idsDe(e.cartas, e.jogo.config.facil);
      const depois = idsDe(e.cartas, config.facil);
      return assentar({
        ...e,
        jogo: trocarCartas(iniciarPartida(e.jogo, nomes, config), antes, depois),
      });
    });

  return { jogo, setJogo, iniciar, cartas, cartaPorId, ids, sincronia };
}
