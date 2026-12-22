// Cria a tabela e, só se ela estiver vazia, carrega as cartas iniciais.
import { readFile } from 'node:fs/promises';
import { Client } from 'pg';
import { cartas } from '../../src/lib/cartas.ts';

const client = new Client({ connectionString: process.env.DATABASE_URL_UNPOOLED });
await client.connect();
try {
  await client.query('begin');
  await client.query(await readFile(new URL('../sql/001-cartas.sql', import.meta.url), 'utf8'));
  const { rows } = await client.query('select count(*)::int as total from cartas');
  if (rows[0].total === 0) {
    for (const c of cartas) {
      await client.query('insert into cartas (palavra, proibidas, categoria) values ($1, $2, $3)', [
        c.palavra,
        c.proibidas,
        c.categoria,
      ]);
    }
    console.log(`${cartas.length} cartas carregadas.`);
  } else {
    console.log(`A tabela já tem ${rows[0].total} cartas; nada foi carregado.`);
  }
  await client.query('commit');
} catch (erro) {
  await client.query('rollback');
  throw erro;
} finally {
  await client.end();
}
