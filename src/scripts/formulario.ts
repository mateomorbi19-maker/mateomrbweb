// Mejora el formulario en el navegador: lo muestra de a una pregunta, valida antes
// de avanzar y lo envía sin recargar la página. Si este archivo no carga, el
// formulario se ve entero y se envía igual.

import { normalizarWhatsapp } from '../lib/consulta';
import { enlaceMail, mensajeDeRespaldo } from '../lib/respaldo';

const formulario = document.querySelector<HTMLFormElement>('form[data-formulario]');
if (formulario) iniciar(formulario);

function iniciar(form: HTMLFormElement) {
  const pasos = [...form.querySelectorAll<HTMLElement>('[data-paso]')];
  const volver = form.querySelector<HTMLButtonElement>('[data-volver]')!;
  const siguiente = form.querySelector<HTMLButtonElement>('[data-siguiente]')!;
  const enviar = form.querySelector<HTMLButtonElement>('[data-enviar]')!;
  const progreso = form.querySelector<HTMLElement>('[data-progreso]')!;
  const fallo = form.querySelector<HTMLElement>('[data-fallo]')!;
  const enlaceFallo = form.querySelector<HTMLAnchorElement>('[data-fallo-enlace]')!;
  const textoEnviar = enviar.textContent ?? '';
  const ultimo = pasos.length - 1;
  let actual = 0;

  // La validación la hace este archivo, con mensajes propios.
  form.noValidate = true;
  mostrar(0, false);

  volver.addEventListener('click', () => mostrar(actual - 1, true));
  siguiente.addEventListener('click', avanzar);

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    // Enter en una pregunta intermedia avanza, no envía.
    if (actual < ultimo) return avanzar();
    if (!validarPaso(actual)) return;

    const respuestas = Object.fromEntries(new FormData(form)) as Record<string, string>;
    fallo.hidden = true;
    enviar.disabled = true;
    enviar.textContent = form.dataset.enviando ?? textoEnviar;

    try {
      const respuesta = await fetch(form.action, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(respuestas),
      });
      const cuerpo = await respuesta.json().catch(() => null);

      if (respuesta.ok && cuerpo?.estado === 'ok') {
        try {
          sessionStorage.setItem('nombre', respuestas.nombre.trim());
        } catch {
          // Sin almacenamiento, la página de gracias saluda sin el nombre.
        }
        window.location.assign('/gracias');
        return;
      }
      if (respuesta.status === 422 && cuerpo?.errores) {
        mostrarErrores(cuerpo.errores as Record<string, string>);
        return;
      }
      mostrarFallo(respuestas);
    } catch {
      mostrarFallo(respuestas);
    } finally {
      enviar.disabled = false;
      enviar.textContent = textoEnviar;
    }
  });

  function mostrar(indice: number, enfocar: boolean) {
    actual = Math.max(0, Math.min(indice, ultimo));
    pasos.forEach((paso, n) => (paso.hidden = n !== actual));
    volver.hidden = actual === 0;
    siguiente.hidden = actual === ultimo;
    enviar.hidden = actual !== ultimo;
    progreso.hidden = false;
    progreso.textContent = `Pregunta ${actual + 1} de ${pasos.length}`;
    if (enfocar) {
      const marcada = pasos[actual].querySelector<HTMLInputElement>('input:checked');
      (marcada ?? pasos[actual].querySelector<HTMLInputElement>('input'))?.focus();
    }
  }

  function avanzar() {
    if (validarPaso(actual)) mostrar(actual + 1, true);
  }

  function campoValido(campo: HTMLInputElement): boolean {
    if (campo.name === 'whatsapp') return normalizarWhatsapp(campo.value) !== null;
    if (campo.type !== 'radio') campo.value = campo.value.trim();
    return campo.checkValidity();
  }

  function validarPaso(indice: number): boolean {
    const campos = [...pasos[indice].querySelectorAll<HTMLInputElement>('input')];
    let primero: HTMLInputElement | null = null;
    const vistos = new Set<string>();

    for (const campo of campos) {
      if (vistos.has(campo.name)) continue;
      vistos.add(campo.name);
      const valido = campoValido(campo);
      ponerError(campo.name, valido ? '' : (campo.dataset.mensaje ?? 'Revisá este dato.'));
      if (!valido) primero ??= campo;
    }
    primero?.focus();
    return primero === null;
  }

  function ponerError(nombre: string, mensaje: string) {
    const lugar = form.querySelector<HTMLElement>(`[data-error="${nombre}"]`);
    if (lugar) {
      lugar.textContent = mensaje;
      lugar.hidden = mensaje === '';
    }
    form
      .querySelectorAll<HTMLInputElement>(`input[name="${nombre}"]`)
      .forEach((campo) => campo.setAttribute('aria-invalid', mensaje === '' ? 'false' : 'true'));
  }

  // Errores que devolvió el servidor: se muestran y se va a la primera pregunta con error.
  function mostrarErrores(errores: Record<string, string>) {
    let primerPaso = -1;
    for (const [nombre, mensaje] of Object.entries(errores)) {
      ponerError(nombre, mensaje);
      const paso = pasos.findIndex((p) => p.querySelector(`input[name="${nombre}"]`));
      if (paso !== -1 && (primerPaso === -1 || paso < primerPaso)) primerPaso = paso;
    }
    if (primerPaso === -1) return mostrarFallo({});
    mostrar(primerPaso, false);
    pasos[primerPaso].querySelector<HTMLInputElement>('input[aria-invalid="true"]')?.focus();
  }

  // No se pudo enviar: se ofrece seguir por mail con lo que ya contestó.
  function mostrarFallo(respuestas: Record<string, string>) {
    const mail = form.dataset.mail ?? '';
    if (mail.includes('@')) {
      enlaceFallo.href = enlaceMail(
        mail,
        form.dataset.asunto ?? '',
        mensajeDeRespaldo(form.dataset.saludo ?? '', respuestas),
      );
    }
    fallo.hidden = false;
    enlaceFallo.focus();
  }
}
