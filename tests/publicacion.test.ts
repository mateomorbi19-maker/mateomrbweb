import { expect, it } from 'vitest';
import { sitio } from '../src/datos/sitio';
import { buscarPendientes } from '../src/lib/pendientes';

// Se corre con `npm run verificar-publicacion`, antes de publicar.
it('no queda ningún dato a completar antes de publicar', () => {
  expect(buscarPendientes(sitio)).toEqual([]);
});
