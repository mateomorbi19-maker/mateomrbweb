import { OPCIONES_ORIGEN, OPCIONES_TRABAJO, OPCIONES_URGENCIA } from '../datos/formulario';
import type { Consulta } from './consulta';

export interface Aviso {
  asunto: string;
  texto: string;
}

/** Lo mínimo que hace falta para mandar un mail. En producción lo cumple nodemailer. */
export type Enviar = (mail: { to: string; subject: string; text: string }) => Promise<unknown>;

const etiqueta = (lista: readonly { id: string; texto: string }[], id: string) =>
  lista.find((o) => o.id === id)?.texto ?? id;

// Un asunto no puede tener saltos de línea: permitirían agregar encabezados al mail.
const enUnaLinea = (texto: string) => texto.replace(/[\r\n]+/g, ' ');

export function armarAviso(c: Consulta): Aviso {
  return {
    asunto: enUnaLinea(
      `Consulta nueva (prioridad ${c.prioridad.toUpperCase()}): ${c.nombre}, ${c.rubro}`,
    ),
    texto: [
      `Nombre: ${c.nombre}`,
      `Escribirle por WhatsApp: https://wa.me/${c.whatsapp}`,
      `Mail: ${c.mail}`,
      '',
      `Negocio: ${c.rubro}`,
      `Link: ${c.negocioLink}`,
      `Cómo le llegan las consultas: ${etiqueta(OPCIONES_ORIGEN, c.origenConsultas)}`,
      `Trabajo promedio: ${etiqueta(OPCIONES_TRABAJO, c.trabajoPromedio)}`,
      `Para cuándo lo quiere: ${etiqueta(OPCIONES_URGENCIA, c.urgencia)}`,
      '',
      `Prioridad: ${c.prioridad}`,
    ].join('\n'),
  };
}

/** Devuelve true solo si el mail salió. Nunca lanza: un aviso fallido no rompe el pedido. */
export async function enviarAviso(
  aviso: Aviso,
  cfg: { para?: string; enviar?: Enviar },
): Promise<boolean> {
  if (!cfg.para || !cfg.enviar) return false;
  try {
    await cfg.enviar({ to: cfg.para, subject: aviso.asunto, text: aviso.texto });
    return true;
  } catch {
    return false;
  }
}
