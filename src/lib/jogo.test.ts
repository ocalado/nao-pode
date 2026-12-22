import { describe, expect, it } from 'vitest';
import { cartas } from './cartas';
import * as j from './jogo';

const ids = ['a', 'b', 'c', 'd'];
const config = { segundos: 60, meta: 2, pulos: 1, facil: false };
const nova = () => j.iniciarPartida(j.jogoInicial(ids), ['Azul', ''], config);
const rodada = () => j.comecarRodada(nova(), 1000);

function jogarRodada(jogo: j.Jogo, resultados: j.Resultado[]) {
  let atual = j.comecarRodada(jogo, 0);
  for (const r of resultados) atual = j.registrar(atual, r, ids);
  return j.confirmarRodada(j.encerrarRodada(atual));
}

describe('baralho', () => {
  it('tem 5 proibidas diferentes por carta e nenhuma palavra repetida', () => {
    expect(new Set(cartas.map((c) => c.id)).size).toBe(cartas.length);
    for (const c of cartas) {
      expect(new Set(c.proibidas).size, c.palavra).toBe(5);
      expect(
        c.proibidas.every((p) => p.trim().length > 0),
        c.palavra,
      ).toBe(true);
    }
  });
});

describe('palavras proibidas', () => {
  it('não entregam a própria palavra da carta', () => {
    const partes = (t: string) => t.toLowerCase().split(/[^\p{L}\p{N}]+/u);
    for (const c of cartas) {
      const daCarta = partes(c.palavra).filter((p) => p.length > 2);
      const entregam = c.proibidas.filter((p) => partes(p).some((x) => daCarta.includes(x)));
      expect(entregam, c.palavra).toEqual([]);
    }
  });
});

describe('rodada', () => {
  it('usa um nome padrão quando o time fica em branco', () => {
    expect(nova().times.map((t) => t.nome)).toEqual(['Azul', 'Time 2']);
  });

  it('não repete carta até o baralho acabar e depois embaralha de novo', () => {
    let jogo = { ...rodada(), config: { ...config, pulos: null } };
    const vistas: string[] = [];
    for (let i = 0; i < 4; i++) {
      vistas.push(jogo.baralho[0]);
      jogo = j.registrar(jogo, 'acertou', ids) as typeof jogo;
    }
    expect([...vistas].sort()).toEqual(ids);
    expect(jogo.baralho).toHaveLength(3);
    expect(jogo.baralho).not.toContain(vistas[3]);
  });

  it('respeita o limite de pulos', () => {
    const umPulo = j.registrar(rodada(), 'pulou', ids);
    expect(j.pulosRestantes(umPulo)).toBe(0);
    expect(j.registrar(umPulo, 'pulou', ids)).toBe(umPulo);
  });

  it('pausa e continua sem perder tempo', () => {
    const pausado = j.pausar(rodada(), 11_000);
    expect(pausado.restanteMs).toBe(50_000);
    expect(j.registrar(pausado, 'acertou', ids)).toBe(pausado);
    expect(j.continuar(pausado, 99_000).terminaEm).toBe(149_000);
  });
});

describe('placar', () => {
  it('soma acertos, não tira ponto por palavra proibida e aceita correção', () => {
    let jogo = j.registrar(rodada(), 'acertou', ids);
    jogo = j.registrar(jogo, 'naoPode', ids);
    expect(j.saldo(jogo.jogadas)).toBe(1);
    jogo = j.corrigir(j.encerrarRodada(jogo), 1, 'acertou');
    expect(j.confirmarRodada(jogo).times[0].pontos).toBe(2);
  });

  it('tira um ponto por pulo, mesmo que o placar fique negativo', () => {
    expect(jogarRodada(nova(), ['acertou', 'acertou', 'pulou']).times[0].pontos).toBe(1);
    expect(jogarRodada(nova(), ['naoPode', 'pulou']).times[0].pontos).toBe(-1);
  });

  it('deixa o último time jogar antes de acabar', () => {
    const aposPrimeiro = jogarRodada(nova(), ['acertou', 'acertou']);
    expect(aposPrimeiro.fase).toBe('passe');
    expect(jogarRodada(aposPrimeiro, ['acertou']).fase).toBe('fim');
  });

  it('continua em caso de empate na meta', () => {
    const jogo = jogarRodada(jogarRodada(nova(), ['acertou', 'acertou']), ['acertou', 'acertou']);
    expect(jogo.fase).toBe('passe');
    expect(jogo.vez).toBe(0);
  });
});

describe('trocarCartas', () => {
  const jogo = { ...nova(), baralho: ['c', 'd'] };

  it('não mexe na ordem quando a lista é a mesma', () => {
    expect(j.trocarCartas(jogo, ids, ids).baralho).toEqual(['c', 'd']);
  });

  it('tira as excluídas, inclui as inéditas e não devolve as já vistas', () => {
    const { baralho } = j.trocarCartas(jogo, ids, ['a', 'b', 'd', 'e']);
    expect([...baralho].sort()).toEqual(['d', 'e']);
  });

  it('recomeça o baralho se nada do que restava existe mais', () => {
    expect([...j.trocarCartas(jogo, ids, ['a', 'b']).baralho].sort()).toEqual(['a', 'b']);
  });
});

describe('restaurar', () => {
  it('volta pausado e descarta dados inválidos', () => {
    const salvo = JSON.stringify(rodada());
    expect(j.restaurar(salvo, ids, 21_000)).toMatchObject({ terminaEm: null, restanteMs: 40_000 });
    const { facil: _, ...semModo } = config;
    const antigo = JSON.stringify({ ...rodada(), config: semModo });
    expect(j.restaurar(antigo, ids, 0)?.config.facil).toBe(false);
    expect(j.restaurar(salvo, ['x'], 0)).toBeNull();
    expect(j.restaurar('{quebrado', ids, 0)).toBeNull();
    expect(j.restaurar('{}', ids, 0)).toBeNull();
  });
});
