import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { sitio } from '../src/datos/sitio';

const enPublic = (ruta: string) => join(process.cwd(), 'public', ruta);

it('el video y su portada están en public, en la ruta que dice sitio.ts', () => {
  const { archivo, portada } = sitio.video;
  expect(archivo).toMatch(/^\/video\/.+\.mp4$/);
  expect(portada).toMatch(/^\/video\/.+\.jpg$/);
  expect(existsSync(enPublic(archivo))).toBe(true);
  expect(existsSync(enPublic(portada))).toBe(true);
});

it('la portada es liviana: se carga con la página, el video no', () => {
  const kb = statSync(enPublic(sitio.video.portada)).size / 1024;
  expect(kb).toBeLessThan(120);
});
