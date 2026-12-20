// Fuente única de datos del negocio. Todo lo que dice la web sale de acá:
// textos de contacto, JSON-LD, sitemap, llms.txt y mensajes de WhatsApp.
//
// REGLA: lo que no está confirmado no se publica. Un campo vacío no rompe nada:
// la sección que lo usaría simplemente no se muestra. Es preferible que falte
// un dato a que la web prometa algo que después no se cumple.
//
// Sin confirmar hoy (al completarlos, aparecen solos donde corresponde):
//   hours       → horario en la home, el footer, /zonas/constitucion y el JSON-LD
//   postalCode  → dirección del JSON-LD
//   priceRange  → nivel de precio del JSON-LD
//   email, geo, social, foundingYear, LEGAL.holder, LEGAL.cuit

/** Dominio principal de la web. Define canonical, sitemap, robots y Open Graph. */
const DOMAIN = 'https://tintoreriaconstitucion.com';

function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  // En las vistas previas de Vercel se usa su propia URL (salen con noindex).
  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return DOMAIN;
}

/** true en producción y en local; false en las vistas previas de Vercel (no se indexan). */
export const IS_PRODUCTION = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';

export const SITE = {
  name: 'Tintorería Constitución',
  legalName: 'Tintorería Constitución', // TODO: razón social si se quiere mostrar
  // Dominio: NEXT_PUBLIC_SITE_URL si está definido; si no, el dominio de producción que informa Vercel.
  url: siteUrl(),
  city: 'Mar del Plata',
  region: 'Buenos Aires',
  country: 'AR',
  tagline: 'Tintorería y lavandería en Mar del Plata',
  description:
    'Tintorería y lavandería en Mar del Plata: trajes, acolchados, camisas, cortinas, alfombras, zapatillas y arreglos de ropa. Pedí por WhatsApp.',
  // Formato internacional sin + ni espacios: 54 9 + característica + número.
  whatsapp: '5492235655898',
  phoneDisplay: '223 565-5898',
  email: '', // TODO: email de contacto (vacío = no se publica)
  address: {
    street: 'Av. Constitución 5491',
    /** Esquina, solo como referencia en el footer. No va en el streetAddress del schema. */
    corner: 'Benito Juárez',
    neighborhood: 'Constitución',
    postalCode: '', // TODO: CP (vacío = no se publica)
  },
  // TODO: coordenadas exactas del local (de la ficha de Google). Vacío = no se publica en el JSON-LD.
  geo: null as { lat: number; lng: number } | null,
  // TODO: horario real. Vacío = no se publica en ninguna parte.
  // Formato, cuando se complete (días en inglés abreviado, horas en 24 h):
  //   { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], label: 'Lunes a viernes', opens: '08:30', closes: '19:30' },
  //   { days: ['Sa'], label: 'Sábados', opens: '09:00', closes: '13:00' },
  hours: [] as { days: string[]; label: string; opens: string; closes: string }[],
  // TODO: medios de pago que acepta el local. Vacío = la fila no aparece en el bloque
  // de datos. No se inventa: en el historial nunca hubo un dato real de esto.
  payments: [] as string[],
  // Mapa y ruta van SIEMPRE por dirección o coordenadas, nunca por el ID de la ficha
  // de Google: el Perfil de Google lo administra todavía la ex franquiciante y la ficha
  // mostraría el nombre anterior. Cuando se recupere el perfil, se reemplazan por la ficha.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Constituci%C3%B3n+5491%2C+Mar+del+Plata',
  /** "Cómo llegar": abre Google Maps con la ruta hasta el local. */
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Av.+Constituci%C3%B3n+5491%2C+Mar+del+Plata',
  social: {
    instagram: 'https://www.instagram.com/tintoreriaconstitucion/',
    facebook: '', // TODO
  },
  foundingYear: null as number | null, // TODO: año de apertura, para "X años en el barrio"
  priceRange: '', // TODO: nivel de precio ($, $$, $$$). Vacío = no se publica.
} as const;

// Datos del responsable para las páginas legales (la Ley 25.326 pide identificarlo).
// Mientras estén vacíos no se muestran. TODO: razón social o nombre del titular, y CUIT.
export const LEGAL = {
  holder: '',
  cuit: '',
  updated: '21 de octubre de 2026',
};

export const LEGAL_PAGES = [
  { href: '/politica-de-privacidad', label: 'Política de privacidad' },
  { href: '/politica-de-cookies', label: 'Política de cookies' },
  { href: '/terminos-y-condiciones', label: 'Términos y condiciones' },
] as const;

export const GREETING = '¡Hola Tintorería Constitución!';

// Menú del header. Corto a propósito: el botón de WhatsApp es la acción principal.
export const NAV = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/retiro-a-domicilio', label: 'Retiro a domicilio' },
  { href: '/empresas', label: 'Empresas' },
  { href: '/guias', label: 'Guías' },
] as const;

// Enlaces del footer: lo que no entra en el header sigue enlazado desde acá.
// También los usa la 404, que lista las secciones principales.
export const FOOTER_NAV = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/retiro-a-domicilio', label: 'Retiro a domicilio' },
  { href: '/zonas', label: 'Zonas de retiro' },
  { href: '/tintoreria-zona-norte', label: 'Tintorería zona norte' },
  { href: '/empresas', label: 'Empresas y alojamientos' },
  { href: '/abonos', label: 'Abonos mensuales' },
  { href: '/guias', label: 'Guías y consejos' },
  { href: '/#preguntas', label: 'Preguntas frecuentes' },
  { href: '/#contacto', label: 'Contacto' },
] as const;

/** Columna "La tintorería" del footer: las páginas del negocio que no son servicios ni zonas. */
export const ABOUT_NAV = [
  { href: '/retiro-a-domicilio', label: 'Retiro a domicilio' },
  { href: '/empresas', label: 'Empresas y alojamientos' },
  { href: '/abonos', label: 'Abonos mensuales' },
  { href: '/#contacto', label: 'Contacto' },
] as const;

// Zonas donde llega el retiro. ÚNICA fuente: de acá salen el JSON-LD, los textos de
// cobertura y el test que controla que cada página de /zonas corresponda a una zona real.
// Cada entrada necesita además su página en app/zonas/content.ts.
// `name` va a los datos estructurados; `short`, a los textos corridos.
// TODO: confirmar días y horarios de retiro por zona, y si tiene costo.
const AREAS = [
  { name: 'Barrio Constitución', short: 'Constitución' },
  { name: 'Centro de Mar del Plata', short: 'el centro' },
  { name: 'Los Troncos', short: 'Los Troncos' },
  { name: 'Stella Maris', short: 'Stella Maris' },
  { name: 'Playa Grande', short: 'Playa Grande' },
  { name: 'Chauvín', short: 'Chauvín' },
  { name: 'La Perla', short: 'La Perla' },
  { name: 'Güemes', short: 'Güemes' },
  { name: 'Caisamar', short: 'Caisamar' },
  { name: 'Parque Luro', short: 'Parque Luro' },
  { name: 'Santa Mónica', short: 'Santa Mónica' },
  // La zona norte costera comparte una sola página (/zonas/camet), que las declara
  // en su campo `covers`. Acá van igual, una por una, para el JSON-LD.
  { name: 'Félix U. Camet', short: 'Camet' },
  { name: 'Jardín de Alto Camet', short: 'Alto Camet' },
  { name: 'Las Dalias', short: 'Las Dalias' },
  { name: 'Parque Peña', short: 'Parque Peña' },
] as const;

/** Nombre corto de un área de retiro, como se la nombra en los textos corridos. */
export const areaShort = (name: string) => AREAS.find((a) => a.name === name)?.short ?? name;

// Retiro y entrega a domicilio: una opción más del servicio, disponible en algunas zonas.
export const DELIVERY = {
  href: '/retiro-a-domicilio',
  title: 'Retiro y entrega a domicilio',
  short: 'Si te queda más cómodo, pasamos a buscar tu ropa y te la devolvemos limpia en tu casa o tu trabajo.',
  area: 'Mar del Plata',
  /** Barrios donde llega el retiro. Van al JSON-LD como areaServed. */
  areas: AREAS.map((a) => a.name),
  /** Frase corta. Va en la banda de retiro, que aparece en muchas páginas. */
  zones: `Retiramos y entregamos en ${AREAS.length} barrios de Mar del Plata.`,
  /** Para las páginas donde la cobertura es el tema y la lista completa está a la vista. */
  zonesLong: `Retiramos y entregamos en ${AREAS.length} barrios de Mar del Plata. Si no ves el tuyo, pasanos tu dirección por WhatsApp y te confirmamos.`,
  steps: [
    { icon: 'whatsapp', title: 'Pedilo por WhatsApp', text: 'Decinos qué prendas y tu dirección.' },
    { icon: 'truck', title: 'Confirmamos la zona', text: 'Si llegamos, coordinamos día y horario.' },
    { icon: 'check', title: 'Te la devolvemos lista', text: 'Limpia, planchada y en percha.' },
  ],
} as const;

// Zona norte: es la zona donde está el local y donde se concentra el retiro, y la
// landing /tintoreria-zona-norte pelea esa búsqueda. Fuente única: de acá salen la
// landing, el bloque de la home, el banner de /zonas y el enlace de cada barrio del norte.
// TODO: confirmar con la clienta qué barrios considera zona norte y si se suma alguno.
export const NORTH = {
  href: '/tintoreria-zona-norte',
  label: 'Tintorería zona norte',
  /** Slugs de /zonas que forman la zona norte, en el orden en que se muestran. */
  zones: ['constitucion', 'caisamar', 'parque-luro', 'santa-monica', 'camet'] as string[],
} as const;

export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  /** Descripción de la foto (alt). Fuente única: la usan el perchero de la home y la página del servicio. */
  imageAlt: string;
  icon: IconName;
  /** Mensaje que se precarga en WhatsApp al tocar el servicio */
  message: string;
};

export type IconName =
  | 'iron'
  | 'hanger'
  | 'shirt'
  | 'jacket'
  | 'towels'
  | 'washer'
  | 'drop'
  | 'truck'
  | 'basin'
  | 'spray'
  | 'scissors'
  | 'sofa'
  | 'shoe';

// Orden = prioridad comercial y de búsqueda (lo más buscado primero).
export const SERVICES: Service[] = [
  {
    slug: 'limpieza-de-trajes',
    name: 'Limpieza de trajes',
    short: 'Trajes, sacos, tapados y pantalones de vestir. Planchados y en percha.',
    image: 'traje',
    imageAlt: 'Detalle de un saco de traje azul oscuro con botón',
    icon: 'jacket',
    message: `${GREETING} Quiero pedir la limpieza de un traje.`,
  },
  {
    slug: 'limpieza-de-acolchados',
    name: 'Limpieza de acolchados',
    short: 'Acolchados de pluma o sintéticos, frazadas y mantas. Secos y esponjosos.',
    image: 'acolchados',
    imageAlt: 'Tres acolchados enrollados en gris, celeste y rosa',
    icon: 'towels',
    message: `${GREETING} Quiero pedir la limpieza de un acolchado.`,
  },
  {
    slug: 'limpieza-de-camisas',
    name: 'Limpieza de camisas',
    short: 'Limpias y planchadas, con cuello y puños firmes. En percha.',
    image: 'camisas',
    imageAlt: 'Camisas celestes y blancas colgadas en perchas de madera',
    icon: 'shirt',
    message: `${GREETING} Quiero pedir la limpieza y planchado de camisas.`,
  },
  {
    slug: 'limpieza-de-camperas',
    name: 'Limpieza de camperas',
    short: 'Camperas de pluma, paño e impermeables. Listas para usar.',
    image: 'saco-lana',
    imageAlt: 'Detalle de un abrigo de paño color camel',
    icon: 'hanger',
    message: `${GREETING} Quiero pedir la limpieza de una campera.`,
  },
  {
    slug: 'limpieza-de-prendas-delicadas',
    name: 'Limpieza de prendas delicadas',
    short: 'Vestidos de fiesta y de novia, seda, lana fina y bordados.',
    image: 'control-prenda',
    imageAlt: 'Mujer revisando un vestido claro dentro de su funda',
    icon: 'spray',
    message: `${GREETING} Quiero pedir la limpieza de una prenda delicada.`,
  },
  {
    slug: 'limpieza-de-cortinas',
    name: 'Limpieza de cortinas',
    short: 'Cortinas, manteles, sábanas y almohadones. Para casas y alojamientos.',
    image: 'blanqueria',
    imageAlt: 'Toallas y blanquería blanca dobladas y apiladas junto a una planta',
    icon: 'basin',
    message: `${GREETING} Quiero pedir la limpieza de cortinas.`,
  },
  {
    slug: 'valet-de-ropa',
    name: 'Lavandería y valet de ropa',
    short: 'La ropa de todos los días, limpia, seca y doblada.',
    image: 'toallas',
    imageAlt: 'Ropa limpia doblada y apilada: jeans, remeras y toallas',
    icon: 'washer',
    message: `${GREETING} Quiero pedir el servicio de lavandería y valet de ropa.`,
  },
  {
    slug: 'limpieza-de-ambos-y-uniformes',
    name: 'Limpieza de ambos y uniformes',
    short: 'Ambos médicos, chaquetas, guardapolvos y ropa de trabajo. Limpios y planchados.',
    image: 'vaporizado',
    imageAlt: 'Vaporizadora de mano pasando sobre una prenda oscura',
    icon: 'iron',
    message: `${GREETING} Quiero pedir la limpieza de ambos o uniformes.`,
  },
  {
    slug: 'limpieza-de-alfombras',
    name: 'Limpieza de alfombras y tapizados',
    short: 'Alfombras, carpetas y tapizados de sillones y sillas. Sin olor y secos.',
    image: 'sala',
    imageAlt: 'Sillón claro y mesa baja en una sala, con percheros de ropa al fondo',
    icon: 'sofa',
    message: `${GREETING} Quiero pedir la limpieza de una alfombra o un tapizado.`,
  },
  {
    // TODO: falta una foto de zapatillas. Mientras tanto usa la del taller.
    slug: 'limpieza-de-zapatillas',
    name: 'Limpieza de zapatillas',
    short: 'Lona, running y cuero sintético. Limpias por fuera, por dentro y en la suela.',
    image: 'maquinas',
    imageAlt: 'Lavarropas industriales de carga frontal en el taller',
    icon: 'shoe',
    message: `${GREETING} Quiero pedir la limpieza de unas zapatillas.`,
  },
  {
    slug: 'arreglos-de-ropa',
    name: 'Arreglos y costura',
    short: 'Dobladillos, cierres, botones y ajustes de talle. La prenda que ya tenés, usable de nuevo.',
    image: 'manos-tela',
    imageAlt: 'Manos revisando una tela celeste sobre una mesa de trabajo',
    icon: 'scissors',
    message: `${GREETING} Quiero consultar por un arreglo de ropa.`,
  },
];

// TODO: confirmar plazos, zonas y costo del retiro con el cliente.
export const FAQ = [
  {
    q: '¿Qué servicios hacen?',
    a: 'Tintorería y lavandería: limpieza de trajes, acolchados, camisas, camperas, cortinas y prendas delicadas, más la ropa de todos los días limpia, seca y doblada. También limpiamos alfombras y tapizados, zapatillas, y hacemos arreglos y costura.',
  },
  {
    q: '¿Cuánto tarda?',
    a: 'Depende de la prenda y del trabajo que lleve. Te damos el plazo al recibirla y te avisamos por WhatsApp apenas está lista.',
  },
  {
    q: '¿Cómo sé el precio?',
    a: 'Te lo pasamos por WhatsApp antes de empezar. Si nos mandás una foto de la prenda, es más rápido.',
  },
  {
    q: '¿Dónde están?',
    a: `${SITE.address.street}, barrio ${SITE.address.neighborhood}, ${SITE.city}. Si querés confirmar el horario antes de venir, escribinos por WhatsApp.`,
  },
  {
    // Mientras haya barrios de reparto sin página propia (Alto Camet, Las Dalias y
    // Parque Peña entran en /zonas/camet), la respuesta no los enumera: manda a /zonas.
    q: '¿Hacen retiro y entrega a domicilio?',
    a: 'Sí. Retiramos en toda la ciudad: mirá las [zonas de retiro](/zonas) o consultanos por WhatsApp si no ves tu barrio.',
  },
  {
    q: '¿Trabajan con empresas y alojamientos?',
    a: 'Sí. Blanquería, uniformes y mantelería con retiro y entrega programados y facturación mensual.',
  },
];

/** Mensaje de WhatsApp según la página en la que está la persona (header, botón flotante y footer). */
export function whatsappMessageFor(pathname: string) {
  const service = SERVICES.find((s) => pathname === `/servicios/${s.slug}`);
  if (service) return service.message;
  if (pathname === DELIVERY.href) return `${GREETING} Quiero consultar por el retiro a domicilio.`;
  if (pathname === '/servicios') return `${GREETING} Quiero hacer un pedido.`;
  if (LEGAL_PAGES.some((l) => l.href === pathname)) return `${GREETING} Tengo una consulta sobre la información legal de la web.`;
  return `${GREETING} Quiero hacer un pedido.`;
}

/** "Barrio Constitución" → "Barrio Constitución, Mar del Plata"; si ya nombra la ciudad, la deja igual. */
export const placeName = (area: string) => (area.includes(SITE.city) ? area : `${area}, ${SITE.city}`);

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

/** Título SEO: suma la marca solo si el total entra en 60 caracteres. */
export const seoTitle = (title: string) => {
  const full = `${title} | ${SITE.name}`;
  return full.length <= 60 ? full : title;
};

export const absoluteUrl = (path = '/') => new URL(path, SITE.url).toString();

/**
 * Datos fijos que responden las preguntas que más se repiten, en una sola línea cada uno.
 * De acá salen el bloque citable de servicios y zonas, y el /llms.txt, así que la web y lo
 * que lee un asistente de IA dicen exactamente lo mismo.
 *
 * Lo que no está confirmado no inventa una respuesta: dice cómo se averigua. El horario y
 * los medios de pago aparecen solos en cuanto se completen SITE.hours y SITE.payments.
 */
export const FACTS = {
  get horario() {
    return SITE.hours.length
      ? SITE.hours.map((h) => `${h.label}: ${h.opens} a ${h.closes} h`).join(' · ')
      : 'Consultanos el horario por WhatsApp.';
  },
  plazo: 'Te damos el plazo al recibir la prenda y te avisamos por WhatsApp apenas está lista.',
  get zonas() {
    return `${DELIVERY.zones} Si no ves tu barrio, consultanos.`;
  },
  presupuesto: 'Mandanos una foto de la prenda por WhatsApp y te pasamos el precio antes de empezar.',
  get pagos() {
    return SITE.payments.length ? SITE.payments.join(', ') : '';
  },
} as const;

/** Las filas del bloque de datos. Una fila sin valor no se muestra. */
export const factRows = () =>
  [
    { label: 'Horario', value: FACTS.horario },
    { label: 'Plazo', value: FACTS.plazo },
    { label: 'Zonas de retiro', value: FACTS.zonas },
    { label: 'Medios de pago', value: FACTS.pagos },
    { label: 'Presupuesto', value: FACTS.presupuesto },
  ].filter((f) => f.value);

/** Teléfono en formato internacional legible: "+54 9 223 565-5898". Sale del número de WhatsApp. */
export const phoneIntl = () => `+${SITE.whatsapp.slice(0, 2)} ${SITE.whatsapp.slice(2, 3)} ${SITE.phoneDisplay}`;
