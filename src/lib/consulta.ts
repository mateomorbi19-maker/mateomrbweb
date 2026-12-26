import { OPCIONES_ORIGEN, OPCIONES_TRABAJO, OPCIONES_URGENCIA } from '../datos/formulario';

export type Prioridad = 'alta' | 'media' | 'baja';

export type Campo =
  | 'rubro'
  | 'origenConsultas'
  | 'trabajoPromedio'
  | 'urgencia'
  | 'nombre'
  | 'whatsapp'
  | 'mail'
  | 'negocioLink';

export type Consulta = Record<Campo, string> & { prioridad: Prioridad };
export type Errores = Partial<Record<Campo, string>>;
export type Resultado = { ok: true; consulta: Consulta } | { ok: false; errores: Errores };

const texto = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const esOpcion = (lista: readonly { id: string }[], v: string) => lista.some((o) => o.id === v);

/**
 * Lleva un celular argentino a la forma que usa WhatsApp: 549 + código de área + número.
 * Devuelve null si no se puede interpretar.
 */
export function normalizarWhatsapp(valor: string): string | null {
  let d = valor.replace(/\D/g, '');
  if (d.startsWith('549') && d.length === 13) return d;
  if (d.startsWith('54') && d.length === 12) return `549${d.slice(2)}`;
  if (d.startsWith('0')) d = d.slice(1);
  return d.length === 10 ? `549${d}` : null;
}

/** A quién se le escribe primero. La regla está explicada en docs/landing.md. */
export function calcularPrioridad(urgencia: string, trabajoPromedio: string): Prioridad {
  if (trabajoPromedio === 'bajo' || urgencia === 'mirando') return 'baja';
  return urgencia === 'ya' ? 'alta' : 'media';
}

export function validarConsulta(entrada: Record<string, unknown>): Resultado {
  const errores: Errores = {};
  const rubro = texto(entrada.rubro);
  const origenConsultas = texto(entrada.origenConsultas);
  const trabajoPromedio = texto(entrada.trabajoPromedio);
  const urgencia = texto(entrada.urgencia);
  const nombre = texto(entrada.nombre);
  const mail = texto(entrada.mail);
  const negocioLink = texto(entrada.negocioLink);
  const whatsapp = normalizarWhatsapp(texto(entrada.whatsapp));

  if (rubro.length < 2 || rubro.length > 80) errores.rubro = 'Contame a qué se dedica tu negocio.';
  if (!esOpcion(OPCIONES_ORIGEN, origenConsultas)) errores.origenConsultas = 'Elegí una opción.';
  if (!esOpcion(OPCIONES_TRABAJO, trabajoPromedio)) errores.trabajoPromedio = 'Elegí una opción.';
  if (!esOpcion(OPCIONES_URGENCIA, urgencia)) errores.urgencia = 'Elegí una opción.';
  if (nombre.length < 2 || nombre.length > 80) errores.nombre = 'Escribí tu nombre.';
  if (!whatsapp) {
    errores.whatsapp = 'Escribí tu WhatsApp con código de área, sin 0 ni 15. Por ejemplo: 11 2345 6789.';
  }
  if (mail.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) errores.mail = 'Revisá el mail.';
  if (negocioLink.length < 3 || negocioLink.length > 300) {
    errores.negocioLink = 'Pegá el link de tu negocio en Google Maps o tu Instagram.';
  }

  if (Object.keys(errores).length > 0 || !whatsapp) return { ok: false, errores };

  return {
    ok: true,
    consulta: {
      rubro,
      origenConsultas,
      trabajoPromedio,
      urgencia,
      nombre,
      whatsapp,
      mail,
      negocioLink,
      prioridad: calcularPrioridad(urgencia, trabajoPromedio),
    },
  };
}
