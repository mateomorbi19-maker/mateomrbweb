/** Enlace que abre un mail nuevo, ya dirigido y con el asunto y el texto escritos. */
export function enlaceMail(mail: string, asunto: string, mensaje: string): string {
  return `mailto:${mail}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
}

const ROTULOS: [campo: string, rotulo: string][] = [
  ['nombre', 'Soy'],
  ['rubro', 'Mi negocio'],
  ['negocioLink', 'Link'],
];

/**
 * El mensaje que queda escrito en el mail cuando el formulario no se pudo enviar,
 * con lo que la persona ya había contestado.
 */
export function mensajeDeRespaldo(saludo: string, respuestas: Record<string, string>): string {
  const lineas = ROTULOS.filter(([campo]) => respuestas[campo]?.trim()).map(
    ([campo, rotulo]) => `${rotulo}: ${respuestas[campo].trim()}`,
  );
  return [saludo, ...lineas].join('\n');
}
