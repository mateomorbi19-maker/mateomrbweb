import { describe, expect, it, vi } from 'vitest';
import { armarAviso, enviarAviso } from '../src/lib/aviso';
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

describe('armarAviso', () => {
  it('pone la prioridad, el nombre y el rubro en el asunto', () => {
    expect(armarAviso(consulta).asunto).toBe(
      'Consulta nueva (prioridad ALTA): Ana Pérez, Taller mecánico',
    );
  });

  it('el texto trae los datos, las respuestas legibles y el enlace para escribirle', () => {
    const { texto } = armarAviso(consulta);
    expect(texto).toContain('Ana Pérez');
    expect(texto).toContain('Taller mecánico');
    expect(texto).toContain('https://wa.me/5491123456789');
    expect(texto).toContain('ana@ejemplo.com');
    expect(texto).toContain('https://maps.app.goo.gl/abc');
    expect(texto).toContain('Por recomendación');
    expect(texto).toContain('De $500.000 a $1.500.000');
    expect(texto).toContain('Cuanto antes');
  });

  it('quita los saltos de línea del asunto', () => {
    const { asunto } = armarAviso({ ...consulta, nombre: 'Ana\r\nBcc: otro@ejemplo.com' });
    expect(asunto).not.toMatch(/[\r\n]/);
  });
});

describe('enviarAviso', () => {
  const aviso = { asunto: 'Asunto', texto: 'Texto' };

  it('envía el mail a la dirección configurada', async () => {
    const enviar = vi.fn().mockResolvedValue({});
    expect(await enviarAviso(aviso, { para: 'yo@ejemplo.com', enviar })).toBe(true);
    expect(enviar).toHaveBeenCalledWith({ to: 'yo@ejemplo.com', subject: 'Asunto', text: 'Texto' });
  });

  it('devuelve false y no envía si falta la dirección', async () => {
    const enviar = vi.fn();
    expect(await enviarAviso(aviso, { enviar })).toBe(false);
    expect(enviar).not.toHaveBeenCalled();
  });

  it('devuelve false si no hay con qué enviar', async () => {
    expect(await enviarAviso(aviso, { para: 'yo@ejemplo.com' })).toBe(false);
  });

  it('devuelve false si el envío falla, sin lanzar', async () => {
    const enviar = vi.fn().mockRejectedValue(new Error('servidor de correo caído'));
    expect(await enviarAviso(aviso, { para: 'yo@ejemplo.com', enviar })).toBe(false);
  });
});
