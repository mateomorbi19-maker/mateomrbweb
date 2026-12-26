# mateomrb.com

Sitio de una página con un formulario. Cada consulta se guarda en una base Postgres y dispara un aviso por mail.

Hecho con Astro y Node. Las páginas se generan al compilar; solo `/api/consulta` y `/api/salud` corren en el servidor.

## Correrlo en tu máquina

Hace falta Node 22.23 o más nuevo.

```
npm install
npm run dev
```

Sin configurar nada usa una base en memoria que se borra al cerrar, y no manda mails. Sirve para ver la página y probar el formulario sin cargar datos reales en ningún lado.

Otros comandos:

| Comando | Qué hace |
|---|---|
| `npm test` | Corre las pruebas automáticas |
| `npm run build` | Compila el sitio en `dist/` |
| `npm start` | Corre el sitio ya compilado |
| `npm run verificar-publicacion` | Falla si queda algún dato «A COMPLETAR» |

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Textos, precio, plazos y datos de contacto | `src/datos/sitio.ts` |
| Opciones de las preguntas del formulario | `src/datos/formulario.ts` |
| Colores | El bloque `:root` de `src/styles/base.css` |

En `src/datos/formulario.ts` se puede cambiar el texto de una opción, pero no su `id`: es lo que queda guardado en la base.

Los datos que faltan están escritos como `A COMPLETAR: ...`. Se ven marcados en amarillo en la página, para que no pasen inadvertidos.

## Variables de entorno

| Variable | Para qué | Si falta |
|---|---|---|
| `DATABASE_URL` | Conexión al Postgres | En producción el formulario no puede guardar: la persona ve el botón para escribir por WhatsApp |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Cuenta de correo saliente | Las consultas se guardan igual, pero no llega el aviso |
| `SMTP_FROM` | Remitente que se muestra (opcional) | Se usa `SMTP_USER` |
| `AVISO_PARA` | Dirección que recibe los avisos | Las consultas se guardan igual, pero no llega el aviso |

Con el puerto 465 la conexión va cifrada desde el inicio; con cualquier otro puerto (por ejemplo 587) se cifra después de conectar.

Para enviar con una cuenta de Gmail: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER` con la dirección, y `SMTP_PASS` con una contraseña de aplicación. Google solo deja crear contraseñas de aplicación en cuentas con la verificación en dos pasos activada; la contraseña normal de la cuenta no sirve.

Ninguna clave va en el código. En tu máquina van en un archivo `.env` (hay un modelo en `.env.example`), que git ignora.

## Desplegar con Docker en EasyPanel

1. Crear un servicio de Postgres y copiar su dirección de conexión interna.
2. Crear una aplicación a partir de este repositorio, construida con el `Dockerfile` de la raíz.
3. Cargar las variables de entorno de la tabla de arriba.
4. Indicar que la aplicación escucha en el puerto **3000**.
5. Asociar el dominio.

La tabla `consultas` se crea sola la primera vez que la aplicación llega a la base.

Si el sitio se sirve desde un dominio distinto de `mateomrb.com` o `www.mateomrb.com`, hay que agregarlo en `security.allowedDomains` de `astro.config.mjs`. Sin eso, el formulario enviado sin JavaScript se rechaza.

### Comprobar el despliegue

1. Abrir `https://tu-dominio/api/salud`. Tiene que responder `{"base":true}`. Si responde `{"base":false}`, la aplicación no llega a la base: revisar `DATABASE_URL` y el registro de la aplicación.
2. Completar el formulario desde el celular con datos propios.
3. Confirmar que se llega a la página de gracias, que llegó el mail y que la fila está en la tabla:

   ```sql
   SELECT id, creada_en, prioridad, nombre, aviso_enviado FROM consultas ORDER BY id DESC LIMIT 5;
   ```

4. Borrar la fila de prueba: `DELETE FROM consultas WHERE id = <el id de la prueba>;`

Si la fila está pero `aviso_enviado` quedó en `false`, falló el envío del mail: revisar las variables `SMTP_*` y `AVISO_PARA`. El registro de la aplicación deja una línea por cada aviso que no salió.

## La tabla `consultas`

| Columna | Contenido |
|---|---|
| `id`, `creada_en` | Número y fecha de la consulta |
| `estado` | `nueva`, `contactada`, `agendada` o `descartada`. Arranca en `nueva` |
| `prioridad` | `alta`, `media` o `baja`, calculada con las respuestas |
| `rubro`, `origen_consultas`, `trabajo_promedio`, `urgencia` | Las cuatro respuestas |
| `nombre`, `whatsapp`, `mail`, `negocio_link` | Los datos de contacto. El WhatsApp queda con el formato `549` + código de área + número |
| `aviso_enviado` | Si el mail de aviso salió |

Los respaldos de la base no están automatizados en este proyecto.

## Antes de publicar

```
npm run verificar-publicacion
```

Lista cada dato que todavía dice «A COMPLETAR». Mientras quede alguno, el sitio no está listo.

## Límites conocidos

- El formulario tiene una trampa para robots y un tope de 64 KB por pedido, pero no limita cuántas veces puede enviarlo un mismo visitante.
- La política de privacidad es un borrador y lo dice arriba de todo. Hay que revisarla con un profesional.
- La imagen de Docker no se construyó en la máquina donde se desarrolló el sitio. La primera construcción se hace en el servidor.
