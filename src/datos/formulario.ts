// Opciones de las preguntas que califican. Los `id` se guardan en la base:
// se puede cambiar el texto, pero no el id.

export const OPCIONES_ORIGEN = [
  { id: 'recomendacion', texto: 'Por recomendación' },
  { id: 'google', texto: 'Por Google' },
  { id: 'redes', texto: 'Por redes sociales' },
  { id: 'pocas', texto: 'Casi no me llegan' },
] as const;

// El rango «bajo» es el que no cubre el plan con uno o dos trabajos.
export const OPCIONES_TRABAJO = [
  { id: 'bajo', texto: 'Menos de $200.000' },
  { id: 'medio', texto: 'De $200.000 a $500.000' },
  { id: 'alto', texto: 'De $500.000 a $1.500.000' },
  { id: 'muy-alto', texto: 'Más de $1.500.000' },
] as const;

export const OPCIONES_URGENCIA = [
  { id: 'ya', texto: 'Cuanto antes' },
  { id: 'mes', texto: 'Este mes' },
  { id: 'mirando', texto: 'Por ahora estoy mirando' },
] as const;
