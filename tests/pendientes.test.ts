import { describe, expect, it } from 'vitest';
import { buscarPendientes } from '../src/lib/pendientes';

describe('buscarPendientes', () => {
  it('devuelve la ruta de cada texto que empieza con A COMPLETAR', () => {
    const datos = {
      titulo: 'Listo',
      precio: { monto: 'A COMPLETAR: precio en pesos' },
      pasos: ['uno', 'A COMPLETAR'],
    };
    expect(buscarPendientes(datos)).toEqual(['precio.monto', 'pasos.1']);
  });

  it('devuelve una lista vacía cuando no falta nada', () => {
    expect(buscarPendientes({ a: 'x', b: [{ c: 'y' }] })).toEqual([]);
  });
});
