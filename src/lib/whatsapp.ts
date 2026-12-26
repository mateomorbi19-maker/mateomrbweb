export function enlaceWhatsapp(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

const ROTULOS: [campo: string, rotulo: string][] = [
  ['nombre', 'Soy'],
  ['rubro', 'Mi negocio'],
  ['negocioLink', 'Link'],
];

/**
 * El mensaje que queda escrito en WhatsApp cuando el formulario no se pudo enviar,
 * con lo que la persona ya había contestado.
 */
export function mensajeDeRespaldo(saludo: string, respuestas: Record<string, string>): string {
  const lineas = ROTULOS.filter(([campo]) => respuestas[campo]?.trim()).map(
    ([campo, rotulo]) => `${rotulo}: ${respuestas[campo].trim()}`,
  );
  return [saludo, ...lineas].join('\n');
}
