import { createHash, timingSafeEqual } from 'node:crypto';
import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { cors } from 'hono/cors';
import { createMiddleware } from 'hono/factory';
import { validarCarta } from './validacao.ts';

/** O pedaço do `pg` que a API usa; os testes passam outro banco com a mesma forma. */
export interface Banco {
  query(sql: string, valores?: unknown[]): Promise<{ rows: unknown[] }>;
}

const ORIGENS = ['https://ocalado.github.io', 'http://localhost:5173'];
const COLUNAS = 'id, palavra, proibidas, categoria, facil';
const UUID = '[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}';

const resumo = (texto: string) => createHash('sha256').update(texto).digest();

function palavraRepetida(erro: unknown) {
  return typeof erro === 'object' && erro !== null && 'code' in erro && erro.code === '23505';
}

export function criarApp(banco: Banco, codigoSecreto: string) {
  if (!codigoSecreto) throw new Error('CODIGO_SECRETO não foi definido.');
  const esperado = resumo(codigoSecreto);

  const exigeCodigo = createMiddleware(async (c, next) => {
    const enviado = c.req.header('authorization')?.replace(/^Bearer /, '') ?? '';
    if (!timingSafeEqual(resumo(enviado), esperado)) {
      return c.json({ erro: 'Código secreto incorreto.' }, 401);
    }
    await next();
  });
  const limite = bodyLimit({
    maxSize: 10 * 1024,
    onError: (c) => c.json({ erro: 'Os dados enviados são grandes demais.' }, 413),
  });

  const app = new Hono();
  app.use(
    cors({
      origin: ORIGENS,
      allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowHeaders: ['Authorization', 'Content-Type'],
      maxAge: 86400,
    }),
  );

  app.get('/cartas', async (c) => {
    const { rows } = await banco.query(`select ${COLUNAS} from cartas order by lower(palavra)`);
    return c.json(rows);
  });

  app.post('/cartas', exigeCodigo, limite, async (c) => {
    const carta = validarCarta(await c.req.json().catch(() => null));
    if (typeof carta === 'string') return c.json({ erro: carta }, 400);
    const { rows } = await banco.query(
      `insert into cartas (palavra, proibidas, categoria, facil) values ($1, $2, $3, $4) returning ${COLUNAS}`,
      [carta.palavra, carta.proibidas, carta.categoria, carta.facil],
    );
    return c.json(rows[0], 201);
  });

  app.put(`/cartas/:id{${UUID}}`, exigeCodigo, limite, async (c) => {
    const carta = validarCarta(await c.req.json().catch(() => null));
    if (typeof carta === 'string') return c.json({ erro: carta }, 400);
    const { rows } = await banco.query(
      `update cartas set palavra = $2, proibidas = $3, categoria = $4, facil = $5 where id = $1 returning ${COLUNAS}`,
      [c.req.param('id'), carta.palavra, carta.proibidas, carta.categoria, carta.facil],
    );
    if (rows.length === 0) return c.json({ erro: 'Essa carta não existe mais.' }, 404);
    return c.json(rows[0]);
  });

  app.delete(`/cartas/:id{${UUID}}`, exigeCodigo, async (c) => {
    const { rows } = await banco.query('delete from cartas where id = $1 returning id', [
      c.req.param('id'),
    ]);
    if (rows.length === 0) return c.json({ erro: 'Essa carta não existe mais.' }, 404);
    return c.body(null, 204);
  });

  app.notFound((c) => c.json({ erro: 'Endereço não encontrado.' }, 404));
  app.onError((erro, c) => {
    if (palavraRepetida(erro))
      return c.json({ erro: 'Já existe uma carta com essa palavra.' }, 409);
    console.error(erro);
    return c.json({ erro: 'Algo deu errado no servidor. Tente de novo.' }, 500);
  });

  return app;
}
