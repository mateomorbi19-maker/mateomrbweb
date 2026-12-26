import { describe, expect, it, vi } from 'vitest';
import { recibirConsulta, type Dependencias } from '../src/lib/recibir-consulta';

const valida = {
  rubro: 'Taller mecánico',
  origenConsultas: 'recomendacion',
  trabajoPromedio: 'alto',
  urgencia: 'ya',
  nombre: 'Ana Pérez',
  whatsapp: '11 2345-6789',
  mail: 'ana@ejemplo.com',
  negocioLink: 'https://maps.app.goo.gl/abc',
  sitio_web: '',
};

const deps = (cambios: Partial<Dependencias> = {}): Dependencias => ({
  guardar: vi.fn().mockResolvedValue(7),
  avisar: vi.fn().mockResolvedValue(true),
  marcarAvisada: vi.fn().mockResolvedValue(undefined),
  registrar: vi.fn(),
  ...cambios,
});

describe('recibirConsulta', () => {
  it('guarda, avisa y marca la consulta como avisada', async () => {
    const d = deps();
    expect(await recibirConsulta(valida, d)).toEqual({ estado: 'ok' });
    expect(d.guardar).toHaveBeenCalledWith(
      expect.objectContaining({ whatsapp: '5491123456789', prioridad: 'alta' }),
    );
    expect(d.avisar).toHaveBeenCalledTimes(1);
    expect(d.marcarAvisada).toHaveBeenCalledWith(7);
  });

  it('si el campo trampa viene lleno, responde ok sin guardar ni avisar', async () => {
    const d = deps();
    expect(await recibirConsulta({ ...valida, sitio_web: 'http://spam' }, d)).toEqual({
      estado: 'ok',
    });
    expect(d.guardar).not.toHaveBeenCalled();
    expect(d.avisar).not.toHaveBeenCalled();
  });

  it('devuelve los errores y no guarda si la consulta no es válida', async () => {
    const d = deps();
    const salida = await recibirConsulta({ ...valida, nombre: '' }, d);
    expect(salida).toEqual({ estado: 'invalida', errores: { nombre: expect.any(String) } });
    expect(d.guardar).not.toHaveBeenCalled();
  });

  it('devuelve error si no se pudo guardar, y no avisa', async () => {
    const d = deps({ guardar: vi.fn().mockRejectedValue(new Error('base caída')) });
    expect(await recibirConsulta(valida, d)).toEqual({ estado: 'error' });
    expect(d.avisar).not.toHaveBeenCalled();
    expect(d.registrar).toHaveBeenCalled();
  });

  it('si el aviso falla, la consulta queda guardada y la persona ve ok', async () => {
    const d = deps({ avisar: vi.fn().mockResolvedValue(false) });
    expect(await recibirConsulta(valida, d)).toEqual({ estado: 'ok' });
    expect(d.marcarAvisada).not.toHaveBeenCalled();
    expect(d.registrar).toHaveBeenCalledWith(expect.stringContaining('7'));
  });

  it('si falla marcarla como avisada, la persona igual ve ok', async () => {
    const d = deps({ marcarAvisada: vi.fn().mockRejectedValue(new Error('x')) });
    expect(await recibirConsulta(valida, d)).toEqual({ estado: 'ok' });
  });
});
