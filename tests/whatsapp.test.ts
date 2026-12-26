import { describe, expect, it } from 'vitest';
import { enlaceWhatsapp, mensajeDeRespaldo } from '../src/lib/whatsapp';

describe('enlaceWhatsapp', () => {
  it('arma el enlace con el mensaje codificado', () => {
    expect(enlaceWhatsapp('5491100000000', 'Hola, ¿qué tal?')).toBe(
      'https://wa.me/5491100000000?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F',
    );
  });
});

describe('mensajeDeRespaldo', () => {
  const saludo = 'Hola, quise pedir mi demo y mi diagnóstico desde la web.';

  it('incluye lo que la persona ya contestó y omite lo vacío', () => {
    const m = mensajeDeRespaldo(saludo, { nombre: ' Ana ', rubro: 'Taller', negocioLink: '', mail: '' });
    expect(m).toBe(`${saludo}\nSoy: Ana\nMi negocio: Taller`);
  });

  it('si no contestó nada, queda solo el saludo', () => {
    expect(mensajeDeRespaldo(saludo, {})).toBe(saludo);
  });
});
