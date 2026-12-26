import { PGlite } from '@electric-sql/pglite';
import { beforeEach, describe, expect, it } from 'vitest';
import { guardarConsulta, marcarAvisada, prepararBase, type Consultar } from '../src/lib/base';
import type { Consulta } from '../src/lib/consulta';

const consulta: Consulta = {
  rubro: 'Taller mecánico',
  origenConsultas: 'recomendacion',
  trabajoPromedio: 'alto',
  urgencia: 'ya',
  nombre: 'Ana Pérez',
  whatsapp: '5491123456789',
  mail: 'ana@ejemplo.com',
  negocioLink: 'https://maps.app.goo.gl/abc',
  prioridad: 'alta',
};

let consultar: Consultar;

beforeEach(async () => {
  const db = new PGlite();
  consultar = (sql, params) => db.query(sql, params as unknown[]);
  await prepararBase(consultar);
});

describe('base de datos', () => {
  it('prepararBase se puede correr dos veces sin error', async () => {
    await expect(prepararBase(consultar)).resolves.toBeUndefined();
  });

  it('guarda la consulta como nueva y sin aviso', async () => {
    const id = await guardarConsulta(consultar, consulta);
    const { rows } = await consultar('SELECT * FROM consultas WHERE id = $1', [id]);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      nombre: 'Ana Pérez',
      whatsapp: '5491123456789',
      origen_consultas: 'recomendacion',
      trabajo_promedio: 'alto',
      negocio_link: 'https://maps.app.goo.gl/abc',
      prioridad: 'alta',
      estado: 'nueva',
      aviso_enviado: false,
    });
    expect(rows[0].creada_en).toBeInstanceOf(Date);
  });

  it('marcarAvisada cambia solo esa consulta', async () => {
    const a = await guardarConsulta(consultar, consulta);
    const b = await guardarConsulta(consultar, consulta);
    await marcarAvisada(consultar, a);
    const { rows } = await consultar('SELECT id, aviso_enviado FROM consultas ORDER BY id');
    expect(rows.map((r) => [Number(r.id), r.aviso_enviado])).toEqual([
      [a, true],
      [b, false],
    ]);
  });

  it('rechaza un estado que no existe', async () => {
    const id = await guardarConsulta(consultar, consulta);
    await expect(
      consultar("UPDATE consultas SET estado = 'otro' WHERE id = $1", [id]),
    ).rejects.toThrow();
  });
});
