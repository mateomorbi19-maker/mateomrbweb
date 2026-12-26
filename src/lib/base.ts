import type { Consulta } from './consulta';

/** La única forma en que el resto del código habla con la base. */
export type Consultar = (
  sql: string,
  params?: unknown[],
) => Promise<{ rows: Record<string, unknown>[] }>;

export const ESQUEMA = `
CREATE TABLE IF NOT EXISTS consultas (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  creada_en TIMESTAMPTZ NOT NULL DEFAULT now(),
  estado TEXT NOT NULL DEFAULT 'nueva'
    CHECK (estado IN ('nueva', 'contactada', 'agendada', 'descartada')),
  prioridad TEXT NOT NULL CHECK (prioridad IN ('alta', 'media', 'baja')),
  rubro TEXT NOT NULL,
  origen_consultas TEXT NOT NULL,
  trabajo_promedio TEXT NOT NULL,
  urgencia TEXT NOT NULL,
  nombre TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  mail TEXT NOT NULL,
  negocio_link TEXT NOT NULL,
  aviso_enviado BOOLEAN NOT NULL DEFAULT false
)`;

/** Crea la tabla si no existe. Se puede correr todas las veces que haga falta. */
export async function prepararBase(consultar: Consultar): Promise<void> {
  await consultar(ESQUEMA);
}

export async function guardarConsulta(consultar: Consultar, c: Consulta): Promise<number> {
  const { rows } = await consultar(
    `INSERT INTO consultas
       (prioridad, rubro, origen_consultas, trabajo_promedio, urgencia, nombre, whatsapp, mail, negocio_link)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id`,
    [
      c.prioridad,
      c.rubro,
      c.origenConsultas,
      c.trabajoPromedio,
      c.urgencia,
      c.nombre,
      c.whatsapp,
      c.mail,
      c.negocioLink,
    ],
  );
  return Number(rows[0].id);
}

export async function marcarAvisada(consultar: Consultar, id: number): Promise<void> {
  await consultar('UPDATE consultas SET aviso_enviado = true WHERE id = $1', [id]);
}
