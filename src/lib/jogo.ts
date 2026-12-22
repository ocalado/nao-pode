export type Resultado = 'acertou' | 'naoPode' | 'pulou';
export type Fase = 'config' | 'passe' | 'rodada' | 'resumo' | 'fim';

export interface Time {
  nome: string;
  pontos: number;
}

export interface Config {
  segundos: number;
  meta: number;
  /** null = sem limite */
  pulos: number | null;
  /** Modo fácil: só cartas que crianças conhecem. */
  facil: boolean;
}

export interface Jogada {
  cartaId: string;
  resultado: Resultado;
}

export interface Jogo {
  fase: Fase;
  config: Config;
  times: Time[];
  /** Índice do time da vez. */
  vez: number;
  /** Ids das cartas ainda não vistas; a primeira é a carta na tela. */
  baralho: string[];
  jogadas: Jogada[];
  restanteMs: number;
  /** Momento em que o tempo acaba; null quando o cronômetro está parado. */
  terminaEm: number | null;
}

export const MIN_TIMES = 2;
export const MAX_TIMES = 4;
export const PONTOS: Record<Resultado, number> = { acertou: 1, naoPode: -1, pulou: 0 };

export function embaralhar<T>(itens: readonly T[], sorteio = Math.random): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(sorteio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function jogoInicial(ids: readonly string[]): Jogo {
  return {
    fase: 'config',
    config: { segundos: 60, meta: 20, pulos: 3, facil: false },
    times: [
      { nome: 'Time 1', pontos: 0 },
      { nome: 'Time 2', pontos: 0 },
    ],
    vez: 0,
    baralho: embaralhar(ids),
    jogadas: [],
    restanteMs: 0,
    terminaEm: null,
  };
}

/** O baralho continua de onde parou, para não repetir cartas entre partidas. */
export function iniciarPartida(jogo: Jogo, nomes: string[], config: Config): Jogo {
  return {
    ...jogo,
    fase: 'passe',
    config,
    times: nomes.map((nome, i) => ({ nome: nome.trim() || `Time ${i + 1}`, pontos: 0 })),
    vez: 0,
    jogadas: [],
    terminaEm: null,
  };
}

export function comecarRodada(jogo: Jogo, agora: number): Jogo {
  if (jogo.fase !== 'passe') return jogo;
  const duracao = jogo.config.segundos * 1000;
  return {
    ...jogo,
    fase: 'rodada',
    jogadas: [],
    restanteMs: duracao,
    terminaEm: agora + duracao,
  };
}

export function pausar(jogo: Jogo, agora: number): Jogo {
  if (jogo.fase !== 'rodada' || jogo.terminaEm === null) return jogo;
  return { ...jogo, restanteMs: Math.max(0, jogo.terminaEm - agora), terminaEm: null };
}

export function continuar(jogo: Jogo, agora: number): Jogo {
  if (jogo.fase !== 'rodada' || jogo.terminaEm !== null) return jogo;
  return { ...jogo, terminaEm: agora + jogo.restanteMs };
}

export function pulosRestantes(jogo: Jogo): number | null {
  if (jogo.config.pulos === null) return null;
  const usados = jogo.jogadas.filter((j) => j.resultado === 'pulou').length;
  return Math.max(0, jogo.config.pulos - usados);
}

export function registrar(
  jogo: Jogo,
  resultado: Resultado,
  ids: readonly string[],
  sorteio = Math.random,
): Jogo {
  if (jogo.fase !== 'rodada' || jogo.terminaEm === null) return jogo;
  if (resultado === 'pulou' && pulosRestantes(jogo) === 0) return jogo;

  const [atual, ...resto] = jogo.baralho;
  const jogadas = [...jogo.jogadas, { cartaId: atual, resultado }];
  if (resto.length > 0) return { ...jogo, jogadas, baralho: resto };

  // Baralho acabou: volta tudo, menos o que já saiu nesta rodada (se sobrar algo).
  const vistas = new Set(jogadas.map((j) => j.cartaId));
  const livres = ids.filter((id) => !vistas.has(id));
  const novas = livres.length > 0 ? livres : ids.filter((id) => id !== atual);
  return { ...jogo, jogadas, baralho: embaralhar(novas, sorteio) };
}

/** A carta que estava na tela já foi vista: vai para o fim do baralho, sem pontuar. */
export function encerrarRodada(jogo: Jogo): Jogo {
  if (jogo.fase !== 'rodada') return jogo;
  const [atual, ...resto] = jogo.baralho;
  return {
    ...jogo,
    fase: 'resumo',
    baralho: [...resto, atual],
    restanteMs: 0,
    terminaEm: null,
  };
}

export function corrigir(jogo: Jogo, indice: number, resultado: Resultado): Jogo {
  if (jogo.fase !== 'resumo') return jogo;
  return {
    ...jogo,
    jogadas: jogo.jogadas.map((j, i) => (i === indice ? { ...j, resultado } : j)),
  };
}

export function saldo(jogadas: readonly Jogada[]): number {
  return jogadas.reduce((total, j) => total + PONTOS[j.resultado], 0);
}

/**
 * Soma a rodada e passa a vez. A partida só acaba quando todos os times jogaram
 * o mesmo número de rodadas e há um único líder com a meta atingida.
 */
export function confirmarRodada(jogo: Jogo): Jogo {
  if (jogo.fase !== 'resumo') return jogo;
  const ganho = saldo(jogo.jogadas);
  const times = jogo.times.map((t, i) => (i === jogo.vez ? { ...t, pontos: t.pontos + ganho } : t));
  const maior = Math.max(...times.map((t) => t.pontos));
  const fechouVolta = jogo.vez === times.length - 1;
  const lideres = times.filter((t) => t.pontos === maior).length;
  const acabou = fechouVolta && maior >= jogo.config.meta && lideres === 1;
  return {
    ...jogo,
    times,
    jogadas: [],
    fase: acabou ? 'fim' : 'passe',
    vez: (jogo.vez + 1) % times.length,
  };
}

export function revanche(jogo: Jogo): Jogo {
  return iniciarPartida(
    jogo,
    jogo.times.map((t) => t.nome),
    jogo.config,
  );
}

export function voltarAoInicio(jogo: Jogo): Jogo {
  return { ...jogo, fase: 'config', jogadas: [], terminaEm: null };
}

/** Troca a lista de cartas entre rodadas, sem devolver ao baralho as que já saíram. */
export function trocarCartas(
  jogo: Jogo,
  antigas: readonly string[],
  novas: readonly string[],
  sorteio = Math.random,
): Jogo {
  const existem = new Set(novas);
  const conhecidas = new Set(antigas);
  const restantes = jogo.baralho.filter((id) => existem.has(id));
  const ineditas = novas.filter((id) => !conhecidas.has(id));
  if (ineditas.length > 0) {
    return { ...jogo, baralho: embaralhar([...restantes, ...ineditas], sorteio) };
  }
  return { ...jogo, baralho: restantes.length > 0 ? restantes : embaralhar(novas, sorteio) };
}

/** Recupera um jogo salvo; devolve null se não servir para o baralho atual. */
export function restaurar(
  texto: string | null,
  ids: readonly string[],
  agora: number,
): Jogo | null {
  if (!texto) return null;
  try {
    const jogo = JSON.parse(texto) as Jogo;
    const conhecidos = new Set(ids);
    const valido =
      ['config', 'passe', 'rodada', 'resumo', 'fim'].includes(jogo.fase) &&
      jogo.times.length >= MIN_TIMES &&
      jogo.baralho.length > 0 &&
      jogo.baralho.every((id) => conhecidos.has(id)) &&
      jogo.jogadas.every((j) => conhecidos.has(j.cartaId));
    if (!valido) return null;
    // Partidas salvas antes do modo fácil não têm essa opção.
    const config = { ...jogo.config, facil: jogo.config.facil === true };
    return pausar({ ...jogo, config }, agora);
  } catch {
    return null;
  }
}
