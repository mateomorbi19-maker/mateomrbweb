// Todos los textos del sitio viven acá. Para cambiar un texto, el precio o un
// dato de contacto se toca solo este archivo.
//
// Lo que todavía falta empieza con «A COMPLETAR»: se ve marcado en la página y
// `npm run verificar-publicacion` no pasa mientras quede alguno.

export const sitio = {
  nombre: 'Mateo Morbiducci',
  url: 'https://mateomrb.com',

  meta: {
    titulo: 'Mateo Morbiducci | Más consultas para tu negocio de servicios',
    descripcion:
      'Te muestro gratis cómo quedaría tu negocio para recibir más consultas y no perder presupuestos. Un solo plan, sin contrato y con garantía de 30 días.',
  },

  contacto: {
    // Solo números, con 549 adelante. Ejemplo: 5491123456789
    whatsapp: 'A COMPLETAR: WhatsApp de contacto',
    mail: 'A COMPLETAR: mail de contacto',
    // Sin arroba. Ejemplo: mateomrb
    instagram: 'A COMPLETAR: usuario de Instagram',
    // Ejemplo: Lunes a viernes de 9 a 18
    horario: 'A COMPLETAR: horario laboral',
  },

  titulo: 'Que te lleguen más consultas, y que ninguna se quede sin respuesta.',
  // Va debajo del título, después del precio: «$390.000 por mes. Sin contrato...».
  subtitulo: 'Sin contrato y con garantía de 30 días.',
  // Va al lado del formulario.
  bajada:
    'Primero te muestro gratis cómo quedaría tu negocio. Si después trabajamos juntos, tenés 30 días para probarlo: si no estás conforme, te devuelvo lo que pagaste.',
  paraQuien:
    'Para negocios de servicios de toda Argentina que consiguen trabajo pasando presupuestos o respondiendo consultas.',

  video: {
    url: 'A COMPLETAR: enlace del video',
    // No se ve: es el nombre del video para quien usa lector de pantalla.
    linea: 'Mirá este video corto: te cuento qué hago, para quién es y cuánto sale.',
  },

  boton: {
    texto: 'Quiero mi demo y mi diagnóstico gratis',
    nota: 'Es gratis y no te compromete a nada.',
  },

  comoFunciona: {
    titulo: 'Cómo funciona',
    pasos: [
      {
        titulo: 'Me dejás el link de tu negocio',
        texto: 'El de Google Maps alcanza. Si no tenés ficha, tu Instagram.',
      },
      {
        titulo: 'Te escribo por WhatsApp',
        texto: 'Dentro de la hora, en horario laboral, para coordinar.',
      },
      {
        titulo: 'Te muestro tu diagnóstico y tu demo',
        texto:
          'En una videollamada de 15 minutos, dentro de las 24 horas hábiles: cómo aparece hoy tu negocio y cómo podría quedar.',
      },
    ],
  },

  queCambia: {
    titulo: 'Para qué trabajo',
    items: [
      {
        titulo: 'Para que te encuentren',
        texto: 'Que tu negocio aparezca cuando alguien busca lo que hacés.',
      },
      {
        titulo: 'Para que te elijan',
        texto: 'Que quien te encuentra vea tus trabajos y lo que opinan tus clientes.',
      },
      {
        titulo: 'Para que nadie se quede sin respuesta',
        texto: 'Cada consulta recibe una primera respuesta al instante, aunque estés trabajando.',
      },
      {
        titulo: 'Para que los presupuestos no se enfríen',
        texto: 'Cada presupuesto que pasás tiene su seguimiento, sin que tengas que acordarte.',
      },
      {
        titulo: 'Y después, para que lleguen más',
        texto: 'Con todo eso andando, sumamos anuncios.',
      },
    ],
  },

  precio: {
    monto: '$390.000',
    periodo: 'por mes',
  },

  plan: {
    titulo: 'Un solo plan',
    condiciones: [
      'Sin costo de implementación.',
      'Sin contrato: te vas cuando quieras.',
      'Queda funcionando en una semana.',
      'Se paga por transferencia bancaria.',
    ],
    garantia: {
      titulo: 'Garantía de 30 días',
      texto: 'Si no estás conforme, te devuelvo lo que pagaste.',
    },
    nota: 'La plata de los anuncios, si decidís hacerlos, va aparte.',
  },

  noEsPara: {
    titulo: 'Para quién no es',
    items: [
      'Comercios de mostrador, donde la gente entra y compra.',
      'Negocios que recién arrancan y todavía no tienen clientes.',
      'Quien quiere anuncios desde el primer día, sin armar antes la base.',
      'Negocios donde uno o dos trabajos no cubren lo que sale el plan.',
    ],
  },

  preguntas: {
    titulo: 'Preguntas frecuentes',
    items: [
      {
        pregunta: '¿Sirve para mi rubro?',
        respuesta:
          'Si tu negocio consigue trabajo pasando presupuestos o respondiendo consultas, sí. En la videollamada lo vemos con tu caso.',
      },
      {
        pregunta: 'Ya tengo una página. ¿Me sirve igual?',
        respuesta:
          'Depende de cuántas consultas te trae. En el diagnóstico vemos si te encuentran y qué pasa cuando te escriben.',
      },
      {
        pregunta: '¿Tengo que saber de tecnología?',
        respuesta: 'No. Lo armo y lo mantengo yo.',
      },
      {
        pregunta: '¿Tengo que invertir en publicidad?',
        respuesta:
          'Al principio no. Primero va la base. Los anuncios son opcionales y esa plata va aparte.',
      },
      {
        pregunta: '¿En cuánto tiempo queda funcionando?',
        respuesta: 'En una semana desde que arrancamos.',
      },
      {
        pregunta: '¿Hay contrato o permanencia?',
        respuesta:
          'No. Es mes a mes y te vas cuando quieras. Los primeros 30 días tienen garantía de devolución.',
      },
      {
        pregunta: '¿Cómo se paga?',
        respuesta: 'Por transferencia bancaria, todos los meses.',
      },
    ],
  },

  cierre: {
    texto: 'Mirá cómo quedaría tu negocio antes de decidir nada.',
  },

  pie: {
    lugar: 'Argentina',
    privacidad: 'Política de privacidad',
  },

  formulario: {
    titulo: 'Pedí tu demo y tu diagnóstico',
    rubro: {
      pregunta: '¿A qué se dedica tu negocio?',
      ejemplo: 'Taller mecánico, reformas, limpieza',
    },
    origenConsultas: { pregunta: '¿Cómo te llegan hoy las consultas?' },
    trabajoPromedio: { pregunta: '¿Cuánto sale un trabajo promedio tuyo?' },
    urgencia: { pregunta: '¿Para cuándo lo querés resolver?' },
    datos: {
      titulo: '¿A dónde te escribo?',
      nombre: 'Nombre',
      whatsapp: 'WhatsApp',
      whatsappAyuda: 'Con código de área, sin 0 ni 15.',
      mail: 'Mail',
      negocioLink: 'Link de tu negocio en Google Maps',
      negocioLinkAyuda: 'Si no tenés ficha, pegá tu Instagram.',
    },
    lineaAntesDeEnviar: 'Te escribo por WhatsApp dentro de la hora, en horario laboral.',
    enviar: 'Pedir mi demo y mi diagnóstico',
    enviando: 'Enviando...',
    siguiente: 'Siguiente',
    volver: 'Volver',
    fallo: 'No se pudo enviar. Escribime por WhatsApp y lo vemos ahí.',
    falloBoton: 'Escribirme por WhatsApp',
  },

  gracias: {
    titulo: 'Ya recibí tu pedido.',
    // Cuando se conoce el nombre, el saludo queda «Listo, Ana. Ya recibí tu pedido.»
    saludo: 'Listo',
    comoSeguimos: 'Cómo seguimos',
    pasos: [
      'Te escribo por WhatsApp dentro de la hora, en horario laboral.',
      'Coordinamos una videollamada de 15 minutos, dentro de las 24 horas hábiles.',
      'Te muestro tu diagnóstico y tu demo.',
    ],
    video: 'Si todavía no viste el video, miralo mientras tanto.',
  },

  noSeEnvio: {
    titulo: 'No se pudo enviar tu pedido.',
    texto: 'Escribime por WhatsApp y lo vemos ahí.',
    mensaje: 'Hola, quise pedir mi demo y mi diagnóstico desde la web.',
  },
};

export type Sitio = typeof sitio;
