export interface DadosDaCarta {
  palavra: string;
  proibidas: string[];
  categoria: string;
  facil: boolean;
}

const MAXIMO = 40;

function texto(valor: unknown): string | null {
  if (typeof valor !== 'string') return null;
  const limpo = valor.trim().replace(/\s+/g, ' ');
  return limpo.length >= 1 && limpo.length <= MAXIMO ? limpo : null;
}

/** Devolve os dados limpos, ou a mensagem de erro para mostrar a quem está cadastrando. */
export function validarCarta(corpo: unknown): DadosDaCarta | string {
  if (typeof corpo !== 'object' || corpo === null) return 'Envie os dados da carta.';
  const { palavra, proibidas, categoria, facil = false } = corpo as Record<string, unknown>;

  const palavraLimpa = texto(palavra);
  if (!palavraLimpa) return `A palavra precisa ter de 1 a ${MAXIMO} letras.`;

  const categoriaLimpa = texto(categoria);
  if (!categoriaLimpa) return `A categoria precisa ter de 1 a ${MAXIMO} letras.`;

  if (!Array.isArray(proibidas) || proibidas.length !== 5) {
    return 'A carta precisa de exatamente 5 palavras proibidas.';
  }
  const limpas = proibidas.map(texto).filter((p) => p !== null);
  if (limpas.length !== 5) return `Cada palavra proibida precisa ter de 1 a ${MAXIMO} letras.`;

  if (typeof facil !== 'boolean') return 'Informe se a carta é fácil com verdadeiro ou falso.';

  const todas = [palavraLimpa, ...limpas].map((p) => p.toLocaleLowerCase('pt-BR'));
  if (new Set(todas).size !== todas.length) {
    return 'As palavras proibidas não podem se repetir nem ser iguais à palavra da carta.';
  }

  return { palavra: palavraLimpa, proibidas: limpas, categoria: categoriaLimpa, facil };
}
