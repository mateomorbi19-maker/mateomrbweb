export const MARCA_PENDIENTE = 'A COMPLETAR';

export const esPendiente = (texto: string) => texto.startsWith(MARCA_PENDIENTE);

/** Devuelve la ruta de cada texto que todavía empieza con «A COMPLETAR». */
export function buscarPendientes(valor: unknown, ruta = ''): string[] {
  if (typeof valor === 'string') {
    return esPendiente(valor) ? [ruta] : [];
  }
  if (valor && typeof valor === 'object') {
    return Object.entries(valor).flatMap(([clave, hijo]) =>
      buscarPendientes(hijo, ruta ? `${ruta}.${clave}` : clave),
    );
  }
  return [];
}
