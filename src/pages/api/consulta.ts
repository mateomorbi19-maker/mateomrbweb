import type { APIRoute } from 'astro';
import { armarAviso, enviarAviso } from '../../lib/aviso';
import { guardarConsulta, marcarAvisada } from '../../lib/base';
import { obtenerBase } from '../../lib/conexion';
import { obtenerEnviador } from '../../lib/correo';
import { recibirConsulta, type Dependencias } from '../../lib/recibir-consulta';

export const prerender = false;

const dependencias: Dependencias = {
  guardar: async (c) => guardarConsulta(await obtenerBase(), c),
  avisar: async (c) =>
    enviarAviso(armarAviso(c), {
      para: process.env.AVISO_PARA,
      enviar: await obtenerEnviador(),
    }),
  marcarAvisada: async (id) => marcarAvisada(await obtenerBase(), id),
  registrar: (mensaje, error) => console.error(mensaje, error ?? ''),
};

const json = (cuerpo: unknown, status: number) =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

async function leerCuerpo(request: Request): Promise<Record<string, unknown> | null> {
  try {
    if ((request.headers.get('content-type') ?? '').includes('application/json')) {
      const cuerpo: unknown = await request.json();
      if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) return null;
      return cuerpo as Record<string, unknown>;
    }
    return Object.fromEntries(await request.formData());
  } catch {
    return null;
  }
}

export const POST: APIRoute = async ({ request, redirect }) => {
  // El formulario con JavaScript pide JSON. Sin JavaScript llega como formulario
  // común y se responde con una redirección. Ninguna redirección lleva datos.
  const quiereJson = (request.headers.get('accept') ?? '').includes('application/json');

  const entrada = await leerCuerpo(request);
  if (!entrada) {
    return quiereJson ? json({ estado: 'error' }, 400) : redirect('/no-se-envio', 303);
  }

  const salida = await recibirConsulta(entrada, dependencias);

  if (quiereJson) {
    const status = salida.estado === 'ok' ? 200 : salida.estado === 'invalida' ? 422 : 500;
    return json(salida, status);
  }
  return redirect(salida.estado === 'ok' ? '/gracias' : '/no-se-envio', 303);
};
