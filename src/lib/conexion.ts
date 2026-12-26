import { prepararBase, type Consultar } from './base';

let lista: Promise<Consultar> | null = null;

/**
 * Devuelve la conexión a la base, creándola la primera vez.
 * Si la conexión falla, se vuelve a intentar en el pedido siguiente.
 */
export function obtenerBase(): Promise<Consultar> {
  lista ??= crear().catch((error) => {
    lista = null;
    throw error;
  });
  return lista;
}

async function crear(): Promise<Consultar> {
  const url = process.env.DATABASE_URL;
  let consultar: Consultar;

  if (url) {
    const { default: pg } = await import('pg');
    const pool = new pg.Pool({ connectionString: url });
    consultar = (sql, params) => pool.query(sql, params as unknown[]);
  } else if (process.env.NODE_ENV !== 'production') {
    // Solo para desarrollo: una base en memoria que se borra al cerrar.
    const { PGlite } = await import('@electric-sql/pglite');
    const db = new PGlite();
    consultar = (sql, params) => db.query(sql, params as unknown[]);
    console.warn('Sin DATABASE_URL: usando una base en memoria, solo para desarrollo.');
  } else {
    throw new Error('Falta la variable de entorno DATABASE_URL.');
  }

  await prepararBase(consultar);
  return consultar;
}
