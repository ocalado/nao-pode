import { describe, expect, it } from 'vitest';
import { lerCartas } from './api';
import { cartas } from './cartas';

describe('lerCartas', () => {
  it('reconhece as cartas do banco como as mesmas do site', () => {
    const doBanco = cartas.map((c, i) => ({ ...c, id: `uuid-${i}` }));
    expect(lerCartas(doBanco)).toEqual(cartas);
  });

  it('descarta cartas malformadas e recusa listas sem uso', () => {
    const [a, b] = cartas;
    expect(lerCartas([a, null, { ...b, proibidas: ['só uma'] }, { palavra: 1 }, b])).toEqual([
      a,
      b,
    ]);
    for (const ruim of [null, {}, [], [a], 'texto']) expect(lerCartas(ruim)).toBeNull();
  });
});
