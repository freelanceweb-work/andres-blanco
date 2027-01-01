// Número de WhatsApp pendiente de confirmar por el cliente (formato internacional sin "+", ej. "573001234567").
// Mientras esté vacío, los enlaces abren WhatsApp con el mensaje listo para elegir el contacto.
export const WHATSAPP_NUMBER = '';

export const INSTAGRAM_URL = 'https://www.instagram.com/elandrecouch__/';

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#planes', label: 'Planes' },
  { href: '#metodo', label: 'Método' },
  { href: '#faq', label: 'Preguntas' },
];

export const valueProps = [
  {
    title: 'Certificado, no improvisado',
    text: 'Licenciado en Educación Física y certificado COCED. Cada ejercicio tiene un porqué.',
  },
  {
    title: 'Un plan hecho para ti',
    text: 'Diseñado según tu objetivo, tu nivel y el tiempo real que tienes para entrenar.',
  },
  {
    title: 'Entrenar se disfruta',
    text: 'Risas, pero también te enseño. Si lo disfrutas, lo sostienes, y ahí llegan los resultados.',
  },
];

export const plans = [
  {
    name: 'Arranque',
    tagline: 'Para empezar con bases sólidas',
    features: [
      'Valoración inicial de postura y movilidad',
      'Plan de entrenamiento de 4 semanas',
      'Revisión de técnica en los ejercicios clave',
      'Guía para organizar tu semana',
    ],
    cta: 'Quiero arrancar',
    message: 'Hola Andrés 👋 Quiero información del plan Arranque.',
    featured: false,
  },
  {
    name: 'Entrenamiento personalizado',
    tagline: 'Acompañamiento 1 a 1 en el gimnasio',
    features: [
      'Sesiones presenciales guiadas por mí',
      'Programa 100% adaptado a tu objetivo',
      'Corrección de técnica en cada serie',
      'Seguimiento semanal de tu progreso',
      'Ajustes del plan según tus resultados',
    ],
    cta: 'Quiero entrenar contigo',
    message: 'Hola Andrés 💪 Quiero información del Entrenamiento personalizado.',
    featured: true,
  },
  {
    name: 'Coaching online',
    tagline: 'Entrena donde estés, con guía real',
    features: [
      'Programa mensual personalizado',
      'Feedback de técnica por video',
      'Soporte y dudas por WhatsApp',
      'Check-in de progreso cada semana',
    ],
    cta: 'Quiero el plan online',
    message: 'Hola Andrés 📲 Quiero información del Coaching online.',
    featured: false,
  },
];

export const steps = [
  { title: 'Valoración', text: 'Revisamos tu postura, movilidad, historial y, sobre todo, qué quieres lograr.' },
  { title: 'Tu plan', text: 'Armo un programa a tu medida: ejercicios, cargas y frecuencia según tu nivel.' },
  { title: 'Sesiones guiadas', text: 'Entrenamos con técnica primero, siempre. Aprendes a moverte bien y seguro.' },
  { title: 'Medir y ajustar', text: 'Seguimos tu progreso y ajustamos el plan para que nunca te estanques.' },
];

export const faqs = [
  {
    q: 'Nunca he entrenado, ¿puedo empezar contigo?',
    a: 'Claro que sí. Es justamente donde más puedo ayudarte: empezamos desde tu nivel real, con técnica básica y cargas seguras, sin presión y sin vergüenza.',
  },
  {
    q: '¿Necesito ser afiliado de Smart Fit?',
    a: 'Escríbeme por WhatsApp y te cuento las opciones según la modalidad que elijas. Si entrenas conmigo online, puedes hacerlo en el gimnasio que prefieras.',
  },
  {
    q: '¿Haces acompañamiento online?',
    a: 'Sí. Con el coaching online recibes tu programa personalizado, revisión de técnica por video y soporte directo por WhatsApp.',
  },
  {
    q: '¿En cuánto tiempo veo resultados?',
    a: 'Depende de tu punto de partida y tu constancia, pero en las primeras semanas ya notarás más energía, fuerza y confianza. Lo que sí te garantizo es un plan claro y alguien que te acompaña.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'El valor depende del plan y la frecuencia. Escríbeme por WhatsApp, cuéntame tu objetivo y te envío la propuesta que mejor se ajuste a ti.',
  },
];
