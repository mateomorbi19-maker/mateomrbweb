import type { Enviar } from './aviso';

let enviador: Enviar | undefined;

/**
 * Arma el envío de mails con los datos del servidor de correo saliente.
 * Devuelve undefined si faltan: en ese caso las consultas se guardan igual, sin aviso.
 */
export async function obtenerEnviador(): Promise<Enviar | undefined> {
  if (enviador) return enviador;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return undefined;

  const { createTransport } = await import('nodemailer');
  const puerto = Number(SMTP_PORT || 465);
  const transporte = createTransport({
    host: SMTP_HOST,
    port: puerto,
    secure: puerto === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  // Si el servidor de correo no responde en 10 segundos se da por fallido,
  // para no dejar esperando a quien envió el formulario.
  enviador = (mail) =>
    transporte.sendMail({ from: SMTP_FROM || SMTP_USER, ...mail, signal: AbortSignal.timeout(10_000) });
  return enviador;
}
