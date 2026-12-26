// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://mateomrb.com',

  // Las páginas se generan al compilar. Solo las rutas de /api corren en el servidor.
  adapter: node({
    mode: 'standalone',
    // El formulario pesa muy poco: se rechaza cualquier cuerpo mayor a 64 KB.
    bodySizeLimit: 64 * 1024,
  }),

  security: {
    // En producción hay un proxy delante que termina HTTPS. Sin esta lista, Astro
    // ignora el dominio que informa el proxy y rechaza el envío del formulario.
    allowedDomains: [
      { hostname: 'mateomrb.com', protocol: 'https' },
      { hostname: 'www.mateomrb.com', protocol: 'https' },
    ],
  },
});
