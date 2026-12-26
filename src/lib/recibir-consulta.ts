import { validarConsulta, type Consulta, type Errores } from './consulta';

export type Salida =
  | { estado: 'ok' }
  | { estado: 'invalida'; errores: Errores }
  | { estado: 'error' };

export interface Dependencias {
  guardar(c: Consulta): Promise<number>;
  avisar(c: Consulta): Promise<boolean>;
  marcarAvisada(id: number): Promise<void>;
  registrar(mensaje: string, error?: unknown): void;
}

/**
 * Recibe lo que mandó el formulario. Primero guarda y después avisa: si el aviso
 * falla, la consulta ya está en la base y la persona ve la confirmación igual.
 */
export async function recibirConsulta(
  entrada: Record<string, unknown>,
  deps: Dependencias,
): Promise<Salida> {
  // Campo trampa: una persona no lo ve ni lo completa. Si viene lleno es un robot,
  // y se le responde que salió bien para que no insista.
  if (typeof entrada.sitio_web === 'string' && entrada.sitio_web.trim() !== '') {
    return { estado: 'ok' };
  }

  const resultado = validarConsulta(entrada);
  if (!resultado.ok) return { estado: 'invalida', errores: resultado.errores };

  let id: number;
  try {
    id = await deps.guardar(resultado.consulta);
  } catch (error) {
    deps.registrar('No se pudo guardar una consulta.', error);
    return { estado: 'error' };
  }

  try {
    if (await deps.avisar(resultado.consulta)) {
      await deps.marcarAvisada(id);
    } else {
      deps.registrar(`La consulta ${id} se guardó, pero el aviso por mail no salió.`);
    }
  } catch (error) {
    deps.registrar(`La consulta ${id} se guardó, pero falló el registro del aviso.`, error);
  }

  return { estado: 'ok' };
}
