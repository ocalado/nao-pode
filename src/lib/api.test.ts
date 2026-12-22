import { describe, expect, it } from 'vitest';
import { cartasDoModo, lerCartas } from './api';
import { cartas } from './cartas';

describe('lerCartas', () => {
  it('reconhece as cartas do banco como as mesmas do site', () => {
    const doBanco = cartas.map((c, i) => ({ ...c, id: `uuid-${i}` }));
    expect(lerCartas(doBanco)).toEqual(cartas);
  });

  it('completa a marca de fácil em cópias antigas', () => {
    expect(lerCartas(cartas.map(({ facil: _, ...c }) => c))).toEqual(cartas);
  });

  it('recusa listas que deixariam o modo fácil sem cartas', () => {
    expect(lerCartas(cartas.map((c) => ({ ...c, facil: false })))).toBeNull();
  });

  it('separa as cartas de cada modo', () => {
    const faceis = cartasDoModo(cartas, true).map((c) => c.id);
    expect(faceis).toContain('Girafa');
    expect(faceis).not.toContain('Cerveja');
    expect(cartasDoModo(cartas, false)).toHaveLength(cartas.length);
  });

  it('descarta cartas malformadas e recusa listas sem uso', () => {
    const [a, b] = cartas.filter((c) => c.facil);
    expect(lerCartas([a, null, { ...b, proibidas: ['só uma'] }, { palavra: 1 }, b])).toEqual([
      a,
      b,
    ]);
    for (const ruim of [null, {}, [], [a], 'texto']) expect(lerCartas(ruim)).toBeNull();
  });
});
