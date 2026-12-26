import { describe, expect, it } from 'vitest';
import { enlaceMail, mensajeDeRespaldo } from '../src/lib/respaldo';

describe('enlaceMail', () => {
  it('arma el enlace con el asunto y el mensaje codificados', () => {
    expect(enlaceMail('hola@ejemplo.com', 'Pedido de demo', 'Hola, ¿qué tal?\nSoy: Ana')).toBe(
      'mailto:hola@ejemplo.com?subject=Pedido%20de%20demo&body=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F%0ASoy%3A%20Ana',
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
