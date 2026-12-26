import { describe, expect, it } from 'vitest';
import { calcularPrioridad, normalizarWhatsapp, validarConsulta } from '../src/lib/consulta';

const valida = {
  rubro: 'Taller mecánico',
  origenConsultas: 'recomendacion',
  trabajoPromedio: 'alto',
  urgencia: 'ya',
  nombre: ' Ana Pérez ',
  whatsapp: '11 2345-6789',
  mail: 'ana@ejemplo.com',
  negocioLink: 'https://maps.app.goo.gl/abc',
};

describe('normalizarWhatsapp', () => {
  it('agrega 549 a un número de diez dígitos', () => {
    expect(normalizarWhatsapp('11 2345-6789')).toBe('5491123456789');
  });
  it('quita el 0 inicial del código de área', () => {
    expect(normalizarWhatsapp('011 2345 6789')).toBe('5491123456789');
  });
  it('agrega el 9 cuando viene con +54 y sin 9', () => {
    expect(normalizarWhatsapp('+54 11 2345 6789')).toBe('5491123456789');
  });
  it('deja igual un número que ya viene completo', () => {
    expect(normalizarWhatsapp('+54 9 11 2345 6789')).toBe('5491123456789');
  });
  it('rechaza un número con el 15 intercalado o incompleto', () => {
    expect(normalizarWhatsapp('011 15 2345 6789')).toBeNull();
    expect(normalizarWhatsapp('2345 6789')).toBeNull();
  });
});

describe('calcularPrioridad', () => {
  it('es alta si lo quiere ya y el trabajo no es el más bajo', () => {
    expect(calcularPrioridad('ya', 'medio')).toBe('alta');
  });
  it('es media si lo quiere este mes y el trabajo no es el más bajo', () => {
    expect(calcularPrioridad('mes', 'muy-alto')).toBe('media');
  });
  it('es baja si está mirando o si el trabajo es el más bajo', () => {
    expect(calcularPrioridad('mirando', 'muy-alto')).toBe('baja');
    expect(calcularPrioridad('ya', 'bajo')).toBe('baja');
  });
});

describe('validarConsulta', () => {
  it('acepta una consulta completa, limpia espacios y calcula la prioridad', () => {
    const r = validarConsulta(valida);
    expect(r).toEqual({
      ok: true,
      consulta: {
        ...valida,
        nombre: 'Ana Pérez',
        whatsapp: '5491123456789',
        prioridad: 'alta',
      },
    });
  });
  it('marca cada campo que falta o no sirve', () => {
    const r = validarConsulta({ ...valida, nombre: '', mail: 'sin-arroba', urgencia: 'nunca', whatsapp: '123' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errores).sort()).toEqual(['mail', 'nombre', 'urgencia', 'whatsapp']);
  });
  it('rechaza textos más largos que el límite', () => {
    const r = validarConsulta({ ...valida, rubro: 'x'.repeat(81) });
    expect(r.ok).toBe(false);
  });
  it('no se rompe si los valores no son texto', () => {
    const r = validarConsulta({ rubro: 5, nombre: null });
    expect(r.ok).toBe(false);
  });
});
