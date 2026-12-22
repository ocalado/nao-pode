import { useEffect, useState } from 'react';
import { cartas } from '../lib/cartas';
import { jogoInicial, restaurar, type Jogo } from '../lib/jogo';

const CHAVE = 'nao-pode:jogo';
export const idsDasCartas = cartas.map((c) => c.id);
export const cartaPorId = new Map(cartas.map((c) => [c.id, c]));

function ler(): string | null {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

/** Estado da partida, salvo no navegador para sobreviver a um recarregamento. */
export function useJogo() {
  const [jogo, setJogo] = useState<Jogo>(
    () => restaurar(ler(), idsDasCartas, Date.now()) ?? jogoInicial(idsDasCartas),
  );

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(jogo));
    } catch {
      // Sem armazenamento (aba privada, por exemplo) o jogo segue só na memória.
    }
  }, [jogo]);

  return [jogo, setJogo] as const;
}
