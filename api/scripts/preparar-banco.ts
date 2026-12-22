// Cria a tabela e acrescenta as cartas de src/lib/cartas.ts que ainda não estão no banco.
// Nas que já estão, atualiza só a marca de fácil. Só apaga as da categoria Ações, que saiu do jogo.
import { readdir, readFile } from 'node:fs/promises';
import { Client } from 'pg';
import { cartas } from '../../src/lib/cartas.ts';

const client = new Client({ connectionString: process.env.DATABASE_URL_UNPOOLED });
await client.connect();
try {
  await client.query('begin');
  const pasta = new URL('../sql/', import.meta.url);
  for (const arquivo of (await readdir(pasta)).sort()) {
    await client.query(await readFile(new URL(arquivo, pasta), 'utf8'));
  }
  const { rows: mudancas } = await client.query(
    `insert into cartas (palavra, proibidas, categoria, facil)
     select c.palavra, c.proibidas, c.categoria, c.facil
     from jsonb_to_recordset($1::jsonb) as c(palavra text, proibidas text[], categoria text, facil boolean)
     on conflict (lower(palavra)) do update set facil = excluded.facil
       where cartas.facil is distinct from excluded.facil
     returning (xmax = 0) as nova`,
    [JSON.stringify(cartas)],
  );
  const { rows } = await client.query(
    'select count(*)::int as total, (count(*) filter (where facil))::int as faceis from cartas',
  );
  const novas = mudancas.filter((m) => m.nova).length;
  await client.query('commit');
  console.log(
    `${novas} acrescentadas, ${mudancas.length - novas} remarcadas; o banco tem ${rows[0].total} cartas, ${rows[0].faceis} fáceis.`,
  );
} catch (erro) {
  await client.query('rollback');
  throw erro;
} finally {
  await client.end();
}
