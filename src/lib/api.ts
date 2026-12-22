import type { Carta } from './cartas';

const API = 'https://br-red-pine-bmt7iazh-cartas.compute.c-18.us-east-1.aws.neon.tech';
const LIMITE_MS = 10_000;

/** Com menos de 2 cartas não há como trocar a carta da tela. */
const MINIMO = 2;

const ehTexto = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Confere uma lista vinda da API ou da cópia salva; null se não der para jogar com ela.
 * No jogo, o id é a própria palavra: assim as cartas do site e as do banco são
 * reconhecidas como iguais, e trocar uma lista pela outra não repete carta já vista.
 */
export function lerCartas(dados: unknown): Carta[] | null {
  if (!Array.isArray(dados)) return null;
  const cartas = new Map<string, Carta>();
  for (const item of dados as Partial<Carta>[]) {
    if (!item || !ehTexto(item.palavra) || !ehTexto(item.categoria)) continue;
    const { palavra, categoria, proibidas } = item;
    if (!Array.isArray(proibidas) || proibidas.length !== 5 || !proibidas.every(ehTexto)) continue;
    cartas.set(palavra, { id: palavra, palavra, proibidas, categoria });
  }
  return cartas.size >= MINIMO ? [...cartas.values()] : null;
}

export async function buscarCartas(sinal: AbortSignal): Promise<Carta[]> {
  const resposta = await fetch(`${API}/cartas`, {
    signal: AbortSignal.any([sinal, AbortSignal.timeout(LIMITE_MS)]),
  });
  if (!resposta.ok) throw new Error(`A API respondeu ${resposta.status}.`);
  const cartas = lerCartas(await resposta.json());
  if (!cartas) throw new Error('A API devolveu uma lista de cartas inválida.');
  return cartas;
}
