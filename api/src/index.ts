import { attachDatabasePool } from '@neon/functions';
import { Pool } from 'pg';
import { criarApp } from './app.ts';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
attachDatabasePool(pool);

export default criarApp(pool, process.env.CODIGO_SECRETO ?? '');
