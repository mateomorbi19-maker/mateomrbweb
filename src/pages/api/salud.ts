import type { APIRoute } from 'astro';
import { obtenerBase } from '../../lib/conexion';

export const prerender = false;

/** Para comprobar el despliegue: dice si la aplicación llega a la base. */
export const GET: APIRoute = async () => {
  let base = false;
  try {
    const consultar = await obtenerBase();
    await consultar('SELECT 1');
    base = true;
  } catch (error) {
    console.error('La aplicación no llega a la base.', error);
  }
  return new Response(JSON.stringify({ base }), {
    status: base ? 200 : 503,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
};
