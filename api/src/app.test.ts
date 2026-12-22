import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { cartas } from '../../src/lib/cartas.ts';
import { criarApp } from './app.ts';
import { validarCarta } from './validacao.ts';

const CODIGO = 'codigo-de-teste';
const praia = {
  palavra: 'Praia',
  proibidas: ['Areia', 'Mar', 'Sol', 'Biquíni', 'Onda'],
  categoria: 'Lugares',
  facil: true,
};

let banco: PGlite;
let app: ReturnType<typeof criarApp>;

beforeAll(async () => {
  banco = new PGlite();
  for (const arquivo of ['001-cartas.sql', '002-facil.sql']) {
    await banco.exec(await readFile(new URL(`../sql/${arquivo}`, import.meta.url), 'utf8'));
  }
  app = criarApp(banco, CODIGO);
});
beforeEach(async () => void (await banco.exec('delete from cartas')));
afterAll(() => banco.close());

function pedir(metodo: string, caminho: string, corpo?: unknown, codigo: string | null = CODIGO) {
  return app.request(caminho, {
    method: metodo,
    headers: {
      'Content-Type': 'application/json',
      ...(codigo === null ? {} : { Authorization: `Bearer ${codigo}` }),
    },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
}

describe('cartas', () => {
  it('cria, lista sem código, edita e exclui', async () => {
    const criada = await pedir('POST', '/cartas', { ...praia, palavra: '  Praia ' });
    expect(criada.status).toBe(201);
    const { id, ...dados } = await criada.json();
    expect(dados).toEqual(praia);

    const lista = await pedir('GET', '/cartas', undefined, null);
    expect(await lista.json()).toEqual([{ id, ...praia }]);

    const editada = await pedir('PUT', `/cartas/${id}`, { ...praia, categoria: 'Verão' });
    expect(await editada.json()).toEqual({ id, ...praia, categoria: 'Verão' });

    expect((await pedir('DELETE', `/cartas/${id}`)).status).toBe(204);
    expect((await pedir('DELETE', `/cartas/${id}`)).status).toBe(404);
    expect((await pedir('PUT', `/cartas/${id}`, praia)).status).toBe(404);
  });

  it('considera difícil a carta enviada sem a marca', async () => {
    const { facil: _, ...semMarca } = praia;
    expect((await (await pedir('POST', '/cartas', semMarca)).json()).facil).toBe(false);
    expect((await pedir('POST', '/cartas', { ...praia, facil: 'sim' })).status).toBe(400);
  });

  it('recusa escrita sem o código certo e não altera nada', async () => {
    const { id } = await (await pedir('POST', '/cartas', praia)).json();
    for (const codigo of [null, '', 'errado']) {
      expect((await pedir('POST', '/cartas', praia, codigo)).status).toBe(401);
      expect((await pedir('PUT', `/cartas/${id}`, praia, codigo)).status).toBe(401);
      expect((await pedir('DELETE', `/cartas/${id}`, undefined, codigo)).status).toBe(401);
    }
    expect(await (await pedir('GET', '/cartas')).json()).toHaveLength(1);
  });

  it('recusa palavra repetida, mesmo com outra caixa', async () => {
    await pedir('POST', '/cartas', praia);
    expect((await pedir('POST', '/cartas', { ...praia, palavra: 'PRAIA' })).status).toBe(409);
  });

  it('recusa dados inválidos, corpo grande e id malformado', async () => {
    expect((await pedir('POST', '/cartas')).status).toBe(400);
    expect((await pedir('POST', '/cartas', { ...praia, proibidas: ['Mar'] })).status).toBe(400);
    expect((await pedir('POST', '/cartas', { ...praia, x: 'a'.repeat(20_000) })).status).toBe(413);
    expect((await pedir('DELETE', '/cartas/1')).status).toBe(404);
  });

  it('só libera o navegador para o site do jogo', async () => {
    const origem = async (Origin: string) =>
      (await app.request('/cartas', { headers: { Origin } })).headers.get(
        'access-control-allow-origin',
      );
    expect(await origem('https://ocalado.github.io')).toBe('https://ocalado.github.io');
    expect(await origem('https://outro.example')).toBeNull();
  });

  it('não inicia sem código secreto', () => {
    expect(() => criarApp(banco, '')).toThrow();
  });
});

describe('validarCarta', () => {
  it('aceita todas as cartas iniciais', () => {
    for (const c of cartas) expect(validarCarta(c), c.palavra).toBeTypeOf('object');
  });

  it('recusa proibidas repetidas ou iguais à palavra', () => {
    const com = (p: string) => ({ ...praia, proibidas: [...praia.proibidas.slice(0, 4), p] });
    expect(validarCarta(com('areia'))).toBeTypeOf('string');
    expect(validarCarta(com('PRAIA'))).toBeTypeOf('string');
    expect(validarCarta(com('   '))).toBeTypeOf('string');
  });
});
