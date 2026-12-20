// Guías y consejos (/guias). Acá se agregan las notas nuevas: es el contenido con
// el que la web pelea búsquedas que no son "tintorería en Mar del Plata".
//
// Para sumar una guía: copiá un objeto de GUIDES, cambiá el slug (va en la URL y no
// se cambia después) y escribí el cuerpo con los bloques de abajo. No hace falta
// tocar el sitemap ni el menú: salen solos de esta lista.
//
// CHECKLIST DE CADA GUÍA NUEVA (lo que hay que validar antes de publicar):
//   0. Localizada en Mar del Plata:
//      - "Mar del Plata" en el metaTitle o en el title, cuando la frase lo permita.
//      - Al menos un párrafo de contexto local: humedad y salitre, temporada, playa, clima.
//      - Un caso o ejemplo del local de Av. Constitución.
//      - El schema Article con `about` y `spatialCoverage` "Mar del Plata" lo pone sola
//        la plantilla (app/guias/[slug]/page.tsx), igual que el bloque de zona norte.
//   1. El primer párrafo responde la pregunta en 2 o 3 oraciones.
//   2. Enlaza en el cuerpo a 1 servicio principal (anchor = nombre del servicio) y a
//      /retiro-a-domicilio.
//   3. Enlaza a 2 guías relacionadas (campo `related`).
//   4. El bloque corto "Retiro en zona norte" lo agrega la plantilla.
//   5. El sitemap y /guias la toman solos de esta lista; `npm test` lo verifica.
//   6. Declará el servicio principal en `services`: así la página de ese servicio
//      enlaza la guía de vuelta, sin tocar nada más.
//
// Las guías de antes de 2027 se van adaptando a este formato de a dos por semana.
//
// REGLAS DE CONTENIDO: no se nombra la ex franquicia, no se publican precios y no se
// escribe "hacelo en casa" ni "no se puede": se muestra el riesgo de dañar la prenda
// y se lleva al local.
//
// Bloques disponibles:
//   { t: 'p',     text }                        párrafo
//   { t: 'h2',    text }                        subtítulo (sin punto final)
//   { t: 'h3',    text }                        sub-subtítulo
//   { t: 'ul',    items: [] }                   lista con viñetas
//   { t: 'ol',    items: [] }                   lista numerada
//   { t: 'steps', items: [{ title, text }] }    pasos numerados y destacados
//   { t: 'note',  title, text }                 recuadro de aviso
//   { t: 'table', head: [], rows: [[]] }        tabla
//
// Dentro del texto de cualquier bloque se pueden usar dos marcas:
//   **negrita**        → <strong>
//   [texto](/ruta)     → enlace interno
// Son para enlazar desde el cuerpo de la nota a /servicios y a otras guías: un
// enlace en el texto pesa más que uno en el bloque del pie.

import { stripInline } from '../inline';

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'steps'; items: { title: string; text: string }[] }
  | { t: 'note'; title: string; text: string }
  | { t: 'table'; head: string[]; rows: string[][] };

export type Guide = {
  /** Va en la URL: /guias/<slug>. Una vez publicado no se cambia. */
  slug: string;
  /** Búsqueda principal de la nota: aparece en el title, el H1 y el primer párrafo. */
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  /** H1 de la nota. Sin punto final. */
  title: string;
  /** Resumen de una o dos líneas para la tarjeta del índice. */
  excerpt: string;
  /** Etiqueta corta para agrupar notas en el índice. */
  category: string;
  /** Fecha de publicación, en formato AAAA-MM-DD. */
  date: string;
  /** Fecha de la última edición, si se actualizó. */
  updated?: string;
  image: string;
  imageAlt: string;
  body: Block[];
  faqs?: { q: string; a: string }[];
  /** Texto del recuadro "¿Preferís que lo hagamos nosotros?". Si falta, se usa el genérico. */
  ctaText?: string;
  /** Slugs de /servicios relacionados: se enlazan al pie de la nota. */
  services: string[];
  /** Slugs de otras guías relacionadas. */
  related: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: 'como-se-limpia-un-traje',
    keyword: 'cómo se limpia un traje',
    metaTitle: 'Cómo se limpia un traje y por qué no va al lavarropas',
    metaDescription:
      'Un traje tiene entretela, hombreras y forro que el agua deforma. Cómo se limpia en la tintorería, cada cuánto y cómo cuidarlo entre usos.',
    title: 'Cómo se limpia un traje (y por qué no conviene el lavarropas)',
    excerpt:
      'Entretela, hombreras y forro: tres capas que reaccionan distinto al agua. Por eso un traje se limpia en seco y se plancha a vapor.',
    category: 'Trajes',
    date: '2026-12-12',
    image: 'traje',
    imageAlt: 'traje planchado en percha en Tintorería Constitución',
    body: [
      {
        t: 'p',
        text: '**Un traje se limpia en seco, no con agua.** Por dentro tiene entretela, hombreras y un forro que se encogen distinto que la tela de afuera. Con agua y centrifugado, el saco pierde la forma del hombro, la solapa se ondula y el forro queda más corto que la tela. En [la tintorería](/servicios/limpieza-de-trajes) se limpia sin agua y después se plancha a vapor, para que vuelva a caer como el primer día.',
      },
      { t: 'h2', text: 'Qué tiene un traje por dentro' },
      {
        t: 'p',
        text: 'Lo que ves es la tela de lana o mezcla. Lo que no ves es lo que le da forma: una entretela pegada o cosida en el frente, hombreras y un forro de otro material. Cada capa reacciona distinto al agua y al calor. Por eso casi todos los sacos tienen en la [etiqueta](/guias/simbolos-de-las-etiquetas-de-la-ropa) un círculo (limpieza en seco) y un balde tachado.',
      },
      { t: 'h2', text: 'Qué pasa si se lava con agua' },
      {
        t: 'ul',
        items: [
          'La entretela se despega y aparecen "burbujas" en el frente del saco.',
          'La lana encoge y el forro no: el saco tira y cuelga raro.',
          'Las hombreras se deforman y ya no vuelven a su lugar.',
          'Si se plancha directo sobre la tela, quedan brillos que no salen.',
        ],
      },
      {
        t: 'p',
        text: 'Es el tipo de daño que vemos en el mostrador todas las semanas, y casi nunca tiene arreglo.',
      },
      { t: 'h2', text: 'Cómo lo limpiamos en la tintorería' },
      {
        t: 'p',
        text: 'Revisamos el traje con vos en el mostrador: manchas, botones, costuras. Las manchas puntuales se tratan antes. Después va a limpieza en seco y a planchado, saco y pantalón por separado, con la raya del pantalón marcada. Te lo entregamos planchado, en percha y con funda, listo para usar.',
      },
      { t: 'h2', text: 'Entre una limpieza y otra' },
      {
        t: 'ul',
        items: [
          'Colgalo en una percha ancha que respete el hombro, nunca en una de alambre.',
          'Dejalo airear una noche antes de guardarlo en el placard.',
          'Cepillalo suave, de arriba hacia abajo, para sacar polvo y pelusa.',
          'Si se manchó, no frotes ni le pongas agua caliente: traelo lo antes posible.',
        ],
      },
      { t: 'h2', text: '¿Y el pantalón de vestir?' },
      {
        t: 'p',
        text: 'Va con el mismo criterio que el saco: misma tela, mismo color. Si limpiás solo el pantalón muchas veces, con el tiempo queda de un tono distinto al saco. Lo ideal es limpiarlos siempre juntos.',
      },
      {
        t: 'note',
        title: 'Traelo o pasamos a buscarlo',
        text: '¿Tenés un traje para las fiestas o para un evento? Traelo a Av. Constitución 5491 o pedí el retiro por WhatsApp.',
      },
    ],
    faqs: [
      {
        q: '¿Cada cuánto conviene limpiar un traje?',
        a: 'Depende del uso. Lo contamos en detalle en [Cada cuánto limpiar un traje y cómo cuidarlo entre limpiezas](/guias/cada-cuanto-limpiar-un-traje).',
      },
      {
        q: '¿Se puede limpiar solo el saco?',
        a: 'Sí, pero conviene hacer el traje completo para que no cambie el tono entre las dos piezas.',
      },
      {
        q: '¿Lo retiran a domicilio?',
        a: 'Sí, retiramos y entregamos en 15 barrios de Mar del Plata, con foco en la zona norte. Escribinos por WhatsApp y coordinamos. [Mirá cómo funciona el retiro](/retiro-a-domicilio).',
      },
    ],
    services: ['limpieza-de-trajes'],
    related: ['cada-cuanto-limpiar-un-traje', 'simbolos-de-las-etiquetas-de-la-ropa', 'como-guardar-la-ropa-de-invierno'],
  },
  {
    slug: 'como-lavar-ambos-medicos',
    keyword: 'cómo lavar ambos médicos',
    metaTitle: 'Cómo lavar ambos médicos para que no se gasten ni manchen',
    metaDescription:
      'Sangre, iodopovidona, transpiración y lavados diarios: qué le pasa a la tela del ambo, qué manchas tratar rápido y cuándo traerlo a la tintorería.',
    title: 'Cómo lavar ambos médicos para que duren y sigan impecables',
    excerpt:
      'Lo que gasta un ambo no es el uso: es el agua caliente sobre la sangre, la lavandina sobre el color y el secado fuerte.',
    category: 'Ambos y uniformes',
    date: '2026-12-12',
    image: 'vaporizado',
    imageAlt: 'ambos médicos limpios y planchados en percha',
    body: [
      {
        t: 'p',
        text: '**Un ambo se lava seguido y con manchas difíciles, y eso es lo que lo gasta.** Lo que más lo arruina no es el uso: es el agua muy caliente sobre manchas de sangre, la lavandina sobre telas de color y el secado fuerte, que achica y apaga la tela. Con cada mancha tratada a tiempo y el lavado justo para su tela, el ambo dura bastante más.',
      },
      { t: 'h2', text: 'De qué está hecho un ambo' },
      {
        t: 'p',
        text: 'La mayoría son de poliéster y algodón, a veces con elastano. El poliéster aguanta los lavados, pero con mucho calor se marca y toma olor; el algodón encoge, y el elastano pierde elasticidad con la secadora. Por eso manda la [etiqueta](/guias/simbolos-de-las-etiquetas-de-la-ropa), y cada marca pide algo distinto.',
      },
      { t: 'h2', text: 'Las manchas que más vemos' },
      {
        t: 'ul',
        items: [
          '**Sangre:** agua fría siempre. El agua caliente la cocina dentro de la fibra y queda para siempre.',
          '**Iodopovidona:** tiñe rápido; cuanto antes se trate, mejor.',
          '**Transpiración y desodorante:** dejan aureolas amarillas en los ambos claros y endurecen la tela en las axilas.',
          '**Birome y marcador:** se expanden con el agua; conviene no mojarlas antes de tratarlas.',
        ],
      },
      {
        t: 'p',
        text: 'En todas, frotar empeora el resultado: abre la mancha y lastima la fibra. El detalle de cada una está en cómo [sacar manchas de la ropa](/guias/como-sacar-manchas-de-la-ropa).',
      },
      { t: 'h2', text: 'Lo que acorta la vida de un ambo' },
      {
        t: 'ul',
        items: [
          'La lavandina en ambos de color: los decolora en manchones.',
          'La secadora a temperatura alta: achica el algodón y estira el elastano.',
          'Lavarlo con toallas o jeans: se llena de pelusa y se desgasta por el roce.',
        ],
      },
      { t: 'h2', text: 'Cuándo traerlo a la tintorería' },
      {
        t: 'p',
        text: 'Cuando la mancha no salió en el primer lavado (si se seca con calor, se fija), cuando el ambo es claro y empieza a amarillear, o cuando necesitás varios limpios y planchados para la semana. [Te tomamos el ambo](/servicios/limpieza-de-ambos-y-uniformes) aunque vengas con uno solo, y si son varios en el consultorio coordinamos el retiro de todo el equipo.',
      },
      {
        t: 'note',
        title: 'Si no te da el tiempo',
        text: '¿Trabajás en salud y no te da el tiempo? Traé tus ambos a Av. Constitución 5491 o pedí el retiro por WhatsApp al 223 565-5898.',
      },
    ],
    faqs: [
      {
        q: '¿Se lava el ambo con el resto de la ropa?',
        a: 'Conviene lavarlo aparte, por las manchas y por la pelusa.',
      },
      {
        q: '¿Le toman el ambo a un profesional que viene solo?',
        a: 'Sí. No hace falta ser un consultorio ni mandar volumen.',
      },
      {
        q: '¿Y si somos varios en el consultorio?',
        a: 'También. Si son varios equipos y querés retiro programado y facturación mensual, mirá el [servicio para empresas](/empresas).',
      },
    ],
    services: ['limpieza-de-ambos-y-uniformes'],
    related: ['como-sacar-manchas-de-la-ropa', 'como-planchar-una-camisa', 'simbolos-de-las-etiquetas-de-la-ropa'],
  },
  {
    slug: 'como-limpiar-un-vestido-de-fiesta',
    keyword: 'cómo limpiar un vestido de fiesta',
    metaTitle: 'Cómo limpiar un vestido de fiesta sin dañar la tela',
    metaDescription:
      'Maquillaje, vino, transpiración y ruedo sucio: qué hacer esa misma noche, qué no tocar y por qué la seda y la pedrería necesitan tintorería.',
    title: 'Cómo limpiar un vestido de fiesta después de la noche',
    excerpt:
      'La seda se marca con el agua y la pedrería se suelta con el movimiento. Qué hacer esa misma noche y qué conviene no tocar.',
    category: 'Prendas delicadas',
    date: '2026-12-12',
    image: 'control-prenda',
    imageAlt: 'vestido de fiesta en funda listo para guardar',
    body: [
      {
        t: 'p',
        text: '**Un vestido de fiesta se limpia según su tela y sus detalles, no según la mancha.** La seda se marca con el agua, el satén pierde brillo si se frota, y la pedrería y los bordados se sueltan con el lavarropas. Lo que hacés esa misma noche define si el vestido vuelve a quedar como nuevo, y la limpieza conviene dejarla en manos de una [tintorería que revise cada detalle](/servicios/limpieza-de-prendas-delicadas).',
      },
      { t: 'h2', text: 'Esa misma noche: lo que sí ayuda' },
      {
        t: 'ul',
        items: [
          'Colgalo apenas llegás, en una percha ancha, para que no se marquen pliegues.',
          'Si hay una mancha de vino o de comida, absorbé con un papel limpio, sin frotar.',
          'Dejalo airear lejos del sol y de la estufa.',
          'Anotá de qué es cada mancha: nos ayuda a elegir cómo tratarla.',
        ],
      },
      { t: 'h2', text: 'Lo que más daña un vestido de fiesta' },
      {
        t: 'ul',
        items: [
          '**Frotar una mancha:** abre la mancha, saca brillo al satén y afloja los apliques.',
          '**El agua sobre la seda:** deja aureolas que después cuestan más que la mancha original.',
          '**Plancharlo para "emprolijarlo":** el calor fija el maquillaje y la transpiración, y puede derretir los apliques.',
          '**Guardarlo sucio:** la transpiración y el azúcar de las bebidas amarillean la tela con los meses.',
        ],
      },
      { t: 'h2', text: 'Cada tela, un cuidado distinto' },
      {
        t: 'ul',
        items: [
          '**Seda y satén:** se marcan con el agua y el roce.',
          '**Encaje y tul:** se enganchan y se deforman si se retuercen.',
          '**Pedrería y bordados:** los apliques pegados se despegan con el calor y el movimiento.',
          '**Ruedo:** es lo que más se ensucia; tiene barro, bebidas y polvo del salón.',
        ],
      },
      { t: 'h2', text: 'Cómo lo limpiamos' },
      {
        t: 'p',
        text: 'Revisamos el vestido con vos al recibirlo, pedrería y bordados incluidos; si algún aplique está flojo, te lo avisamos antes de empezar. Te pasamos el precio antes de tocarlo, te avisamos por WhatsApp cuando está listo y te lo entregamos en funda, para usarlo o guardarlo.',
      },
      { t: 'h2', text: 'Antes de guardarlo' },
      {
        t: 'p',
        text: 'Guardalo siempre limpio, en una funda de tela y no de plástico, colgado o doblado con papel de seda si es muy pesado. Si va a pasar mucho tiempo en el placard, mirá también [cómo guardar la ropa sin que se arruine](/guias/como-guardar-la-ropa-de-invierno).',
      },
      {
        t: 'note',
        title: '¿Quedó con alguna marca?',
        text: '¿Te quedó el vestido de las fiestas con alguna marca? Traelo a Av. Constitución 5491 o pedí el retiro por WhatsApp.',
      },
    ],
    faqs: [
      {
        q: '¿Limpian vestidos con pedrería?',
        a: 'Sí. Si algún aplique está flojo, te lo avisamos al recibirlo.',
      },
      {
        q: '¿Con cuánta anticipación lo traigo para un evento?',
        a: 'Cuanto antes, mejor. Contanos la fecha del evento al dejarlo y te confirmamos si llegamos.',
      },
      {
        q: '¿Lo pueden retirar de mi casa?',
        a: 'Sí, retiramos y entregamos en 15 barrios de Mar del Plata, con foco en la zona norte. Coordinamos por WhatsApp. [Mirá cómo funciona el retiro](/retiro-a-domicilio).',
      },
    ],
    services: ['limpieza-de-prendas-delicadas'],
    related: ['como-sacar-manchas-de-la-ropa', 'como-guardar-la-ropa-de-invierno', 'simbolos-de-las-etiquetas-de-la-ropa'],
  },
  {
    slug: 'como-lavar-cortinas',
    keyword: 'cómo lavar cortinas',
    metaTitle: 'Cómo lavar cortinas sin que encojan ni pierdan la caída',
    metaDescription:
      'Voile, blackout, lino o terciopelo: qué tela aguanta el agua, por qué las cortinas encogen y cada cuánto limpiarlas. Con retiro en Mar del Plata.',
    title: 'Cómo lavar cortinas sin que encojan ni pierdan la caída',
    excerpt:
      'Encogen porque son paños largos que se lavan poco y con mucho calor. Qué aguanta cada tela y cada cuánto conviene limpiarlas.',
    category: 'Cortinas y blanquería',
    date: '2026-12-12',
    image: 'blanqueria',
    imageAlt: 'cortinas limpias y planchadas listas para colgar',
    body: [
      {
        t: 'p',
        text: '**Las cortinas encogen porque son paños largos de tela que se lavan pocas veces y con mucho calor.** Unos centímetros menos en una remera no se notan; en una cortina, queda corta y despegada del piso. El riesgo depende de la tela: el lino y el algodón encogen, el blackout se cuartea y el terciopelo se marca. Por eso conviene saber de qué está hecha antes de lavarla, o dejarla en manos de una [tintorería](/servicios/limpieza-de-cortinas).',
      },
      { t: 'h2', text: 'Cada tela, un cuidado distinto' },
      {
        t: 'ul',
        items: [
          '**Voile y gasas:** livianas, pero se enganchan y se arrugan fácil si se centrifugan.',
          '**Blackout:** el recubrimiento de atrás se cuartea con el calor y el centrifugado, y una vez que se agrieta deja pasar la luz.',
          '**Lino y algodón:** son las que más encogen con agua caliente.',
          '**Terciopelo y telas pesadas:** se marcan y pierden el pelo si se aprietan o se planchan mal.',
        ],
      },
      { t: 'h2', text: 'Cada cuánto limpiarlas' },
      {
        t: 'p',
        text: 'Como referencia, una o dos veces por año. En Mar del Plata, la humedad y el salitre hacen que tomen olor antes, sobre todo cerca de la costa. Las de la cocina y las de los ambientes donde se fuma piden más seguido. Si ya tienen olor a encierro, mirá también [cómo sacar el olor a humedad de la ropa](/guias/como-sacar-el-olor-a-humedad-de-la-ropa).',
      },
      { t: 'h2', text: 'Antes de descolgarlas' },
      {
        t: 'ul',
        items: [
          'Fijate la etiqueta: si tiene un círculo, va a limpieza en seco. Te lo explicamos en [los símbolos de las etiquetas](/guias/simbolos-de-las-etiquetas-de-la-ropa).',
          'Sacá ganchos, argollas y plomos que se puedan quitar.',
          'Si son un juego, traelas juntas: así quedan del mismo tono.',
        ],
      },
      { t: 'h2', text: 'Cómo trabajamos' },
      {
        t: 'p',
        text: 'Las descolgás, nos escribís por WhatsApp y coordinamos el retiro. Te pasamos el precio antes de empezar, te avisamos cuando están listas y te las devolvemos limpias y planchadas, listas para colgar.',
      },
      {
        t: 'note',
        title: 'Cortinas y blanquería para la temporada',
        text: '¿Cortinas o blanquería para la temporada? Pedí el retiro por WhatsApp al 223 565-5898.',
      },
    ],
    faqs: [
      {
        q: '¿Las retiran de mi casa?',
        a: 'Sí, retiramos y entregamos en 15 barrios de Mar del Plata, con foco en la zona norte. Descolgalas y coordinamos por WhatsApp. [Mirá cómo funciona el retiro](/retiro-a-domicilio).',
      },
      {
        q: '¿Trabajan con alquileres temporarios y hoteles?',
        a: 'Sí, con retiro y entrega programados y facturación mensual. Mirá el [servicio para empresas](/empresas).',
      },
      {
        q: '¿Cuánto tardan?',
        a: 'Depende del volumen. Te damos el plazo al recibirlas y te avisamos por WhatsApp.',
      },
    ],
    services: ['limpieza-de-cortinas'],
    related: ['como-sacar-el-olor-a-humedad-de-la-ropa', 'como-guardar-la-ropa-de-invierno', 'simbolos-de-las-etiquetas-de-la-ropa'],
  },
  {
    slug: 'como-lavar-un-acolchado-de-plumas',
    keyword: 'cómo lavar un acolchado de plumas',
    metaTitle: 'Cómo lavar un acolchado de plumas sin arruinarlo',
    metaDescription:
      'Por qué el lavarropas de casa apelmaza la pluma y el secado casero deja el relleno húmedo. Qué le pasa al acolchado y cómo lo lavamos nosotros.',
    title: 'Cómo lavar un acolchado de plumas sin arruinarlo',
    excerpt:
      'El lavado no es el problema: el secado sí. En una ciudad húmeda como Mar del Plata, el relleno queda con humedad adentro y aparece el olor.',
    category: 'Acolchados',
    date: '2026-11-06',
    updated: '2026-12-20',
    image: 'acolchados',
    imageAlt: 'Tres acolchados enrollados en gris, celeste y rosa',
    body: [
      {
        t: 'p',
        text: '**El riesgo de un acolchado de plumas está en el secado, no en el lavado.** La pluma que queda húmeda adentro se apelmaza, pierde el volumen que abriga y toma ese olor a guardado que ya no se va con un lavado más. Por eso el secado necesita calor parejo y horas de movimiento, que es justo lo que hace la [limpieza de acolchados de plumas](/servicios/limpieza-de-acolchados).',
      },
      { t: 'h2', text: 'Qué le pasa adentro de un lavarropas de casa' },
      {
        t: 'ul',
        items: [
          'Para un acolchado de dos plazas hace falta un tambor de 8 kg o más. Si entra apretado, no se lava: se amasa.',
          'Los de carga superior con paleta en el medio enganchan y estiran las costuras internas.',
          'Una costura floja se abre adentro del tambor y termina con plumas por toda la ropa.',
          'El agua caliente desengrasa la pluma y le saca la capacidad de inflarse, que es justamente lo que abriga.',
          'El suavizante la recubre y la apelmaza sin vuelta atrás; la lavandina la quema y la vuelve quebradiza.',
        ],
      },
      { t: 'h2', text: 'Por qué el secado es el problema de verdad' },
      {
        t: 'p',
        text: 'Un acolchado de plumas necesita calor parejo y movimiento durante horas, no un rato. Colgarlo al sol no alcanza: la superficie se seca y el centro queda húmedo durante días. En Mar del Plata, con la humedad que viene del mar, eso no cambia ni en pleno verano. Ese núcleo húmedo es exactamente donde después aparece el olor y donde las plumas se pegan entre sí.',
      },
      {
        t: 'note',
        title: 'Cómo darte cuenta de que quedó húmedo',
        text: 'Apretalo con la mano en varios puntos: si hay una zona más pesada o más fría que el resto, el relleno sigue mojado. Un acolchado que se guarda así vuelve del placard con olor.',
      },
      { t: 'h2', text: 'Las señales de que ya le toca' },
      {
        t: 'ul',
        items: [
          'Perdió volumen y ya no se infla al sacudirlo.',
          'Tiene zonas duras o grumos de pluma apelmazada.',
          'Huele a encierro apenas lo sacás del placard.',
          'Terminó el invierno y lo vas a guardar varios meses.',
          'Quedó manchado, o durmió encima una mascota.',
        ],
      },
      { t: 'h2', text: 'Cada cuánto conviene limpiarlo' },
      {
        t: 'p',
        text: 'Una o dos veces al año: al final del invierno, antes de guardarlo, y al sacarlo si estuvo mucho tiempo en un placard. Si usás funda y la lavás seguido, el acolchado se ensucia bastante menos. Guardalo siempre limpio y seco, y nunca en una bolsa de plástico cerrada, donde la poca humedad que queda no tiene por dónde salir.',
      },
      { t: 'h2', text: 'Cómo lo limpiamos nosotros' },
      {
        t: 'p',
        text: 'Lo revisamos con vos en el mostrador: costuras, manchas y estado del relleno. Va a lavado en equipos industriales, con el espacio y el enjuague que la pluma necesita, y después a un secado largo que llega hasta el centro. Te lo devolvemos seco de punta a punta, inflado y listo para usar o guardar. Te pasamos el precio antes de empezar.',
      },
      {
        t: 'note',
        title: 'Antes de guardarlo hasta el próximo invierno',
        text: '¿Terminó el invierno o lo estás por sacar del placard? Traelo a Av. Constitución 5491 o pedí el retiro por WhatsApp.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo lavarlo en el lavarropas de casa?',
        a: 'Un tambor doméstico casi nunca deja lugar para que el relleno se mueva, y sin un secado que llegue al centro la pluma queda húmeda y se apelmaza. Es la prenda que más vemos arruinada por eso: conviene traerlo.',
      },
      {
        q: '¿Por qué mi acolchado quedó duro y con grumos?',
        a: 'Casi siempre por dos motivos: quedó jabón adentro porque faltó enjuague, o se secó solo por fuera y las plumas se pegaron entre sí. Traelo y en la mayoría de los casos lo recuperamos.',
      },
      {
        q: '¿Lo retiran a domicilio?',
        a: 'Sí, retiramos y entregamos en 15 barrios de Mar del Plata, con foco en la zona norte. [Mirá cómo funciona el retiro](/retiro-a-domicilio).',
      },
    ],
    ctaText: 'Tintorería en la zona norte de Mar del Plata. Te pasamos el precio antes de empezar.',
    services: ['limpieza-de-acolchados', 'limpieza-de-cortinas'],
    related: ['como-sacar-el-olor-a-humedad-de-la-ropa', 'como-guardar-la-ropa-de-invierno', 'como-lavar-cortinas'],
  },

  {
    slug: 'como-sacar-manchas-de-la-ropa',
    keyword: 'cómo sacar manchas de la ropa',
    metaTitle: 'Cómo sacar manchas de la ropa según el tipo',
    metaDescription:
      'Vino, aceite, sangre, transpiración o tinta: qué le hace cada mancha a la tela, qué la vuelve permanente y por qué conviene traer la prenda cuanto antes.',
    title: 'Cómo sacar manchas de la ropa según el tipo',
    excerpt:
      'Casi ninguna prenda se arruina por la mancha: se arruina por el intento de sacarla. Qué hacer en el momento y qué no tocar.',
    category: 'Manchas',
    date: '2026-11-06',
    updated: '2026-12-12',
    image: 'manos-tela',
    imageAlt: 'Manos revisando una tela celeste sobre una mesa de trabajo',
    body: [
      {
        t: 'p',
        text: '**Casi ninguna prenda se arruina por la mancha: se arruina por el intento de sacarla.** Frotar abre la mancha y levanta la fibra, el agua caliente la cocina adentro del tejido y el calor de la plancha o de la secadora la vuelve definitiva. Lo que más define el resultado es cuánto tarda la prenda en llegar al [mostrador](/servicios/limpieza-de-prendas-delicadas).',
      },
      { t: 'h2', text: 'Lo único que conviene hacer en el momento' },
      {
        t: 'ol',
        items: [
          'Absorbé, no frotes: apoyá un paño o un papel limpio y presioná.',
          'Nada de agua caliente. Cocina las manchas de origen animal o vegetal y las fija a la fibra.',
          'Nada de plancha ni de secadora. El calor convierte una mancha tratable en una definitiva.',
          'No pruebes productos encima: cada intento deja un halo más claro que después se nota más que la mancha.',
          'Anotá qué cayó y cuánto hace, y traela cuanto antes.',
        ],
      },
      { t: 'h2', text: 'Qué le hace cada mancha a la tela' },
      {
        t: 'table',
        head: ['Mancha', 'Qué pasa si espera', 'El riesgo'],
        rows: [
          ['Vino tinto', 'El pigmento se fija al tejido', 'Halo violáceo permanente'],
          ['Café y té', 'El tanino tiñe la fibra', 'Mancha marrón que no sale'],
          ['Aceite y grasa', 'Se expande y se oxida', 'Mancha oscura que amarillea'],
          ['Sangre', 'La proteína coagula con el calor', 'Se fija para siempre'],
          ['Transpiración', 'El aluminio se acumula', 'Axilas amarillas y rígidas'],
          ['Tinta y birome', 'Se expande con el agua', 'Mancha más grande que la original'],
          ['Barro y pasto', 'La tierra se incrusta', 'Zona opaca si se frota'],
          ['Maquillaje y base', 'El aceite penetra la fibra', 'Se fija con el calor'],
        ],
      },
      { t: 'h2', text: 'Por qué el calor es lo que la vuelve definitiva' },
      {
        t: 'p',
        text: 'Una mancha fresca todavía está apoyada sobre la fibra. El calor la mete adentro y la fija, y ahí deja de ser una mancha para pasar a ser parte de la tela. Es la razón por la que una prenda que pasó por la secadora o por la plancha llega mucho más difícil que la misma prenda traída el mismo día.',
      },
      { t: 'h2', text: 'Las prendas que conviene no tocar' },
      {
        t: 'ul',
        items: [
          '**Seda, lana, cuero y gamuza:** el agua sola ya les deja marca.',
          '**Con forro, bordados o pedrería:** lo que se moja por fuera no se seca igual por dentro.',
          '**Vestidos y trajes de ceremonia:** mirá [cómo limpiar un vestido de fiesta](/guias/como-limpiar-un-vestido-de-fiesta).',
          '**Ambos y uniformes:** la sangre y la iodopovidona piden tratamiento rápido. Mirá [cómo lavar ambos médicos](/guias/como-lavar-ambos-medicos).',
          '**Manchas que ya pasaron por calor:** el halo aparece justo donde se insistió.',
        ],
      },
      { t: 'h2', text: 'Cómo las tratamos nosotros' },
      {
        t: 'p',
        text: 'Identificamos de qué es la mancha y sobre qué tela está, y elegimos el tratamiento que corresponde en lugar de ir probando. La trabajamos antes del proceso general, con el producto que esa fibra tolera, y revisamos el resultado antes de entregarte la prenda. Si algo tiene riesgo, te lo decimos antes de tocarlo, y te pasamos el precio antes de empezar.',
      },
      {
        t: 'note',
        title: 'Contanos qué cayó',
        text: 'Cuando nos traigas la prenda, decinos qué la manchó y cuánto hace. Con ese dato elegimos el tratamiento correcto desde el principio. Av. Constitución 5491, o pedí el retiro por WhatsApp.',
      },
    ],
    faqs: [
      {
        q: '¿Sirve la lavandina para cualquier mancha?',
        a: 'Al contrario: en prendas de color destiñe y en lana o seda quema la fibra. Incluso en algodón blanco, usada seguido, amarillea la tela. Traela y la vemos.',
      },
      {
        q: '¿Se puede sacar una mancha vieja?',
        a: 'Muchas veces sí, sobre todo las de origen graso. Las que ya pasaron por calor son las más difíciles, pero conviene que las vea alguien antes de darlas por perdidas.',
      },
      {
        q: '¿Qué hago si la mancha ya pasó por el secarropas?',
        a: 'Traela cuanto antes y no le pongas nada encima: el calor la fijó y cada intento adicional suele dejar un halo alrededor.',
      },
    ],
    services: ['limpieza-de-prendas-delicadas', 'limpieza-de-camisas', 'limpieza-de-trajes'],
    related: ['como-limpiar-un-vestido-de-fiesta', 'como-lavar-ambos-medicos', 'simbolos-de-las-etiquetas-de-la-ropa'],
  },

  {
    slug: 'cada-cuanto-limpiar-un-traje',
    keyword: 'cada cuánto limpiar un traje',
    metaTitle: 'Cada cuánto limpiar un traje y cuidarlo entre limpiezas',
    metaDescription:
      'Cada cuántos usos conviene limpiar un saco, por qué limpiar de más también lo desgasta y qué hacer entre limpieza y limpieza para que dure años.',
    title: 'Cada cuánto limpiar un traje y cómo cuidarlo entre limpiezas',
    excerpt:
      'Limpiar poco arruina un traje, pero limpiar de más también. El punto justo depende de cuánto lo usás, y de lo que hagas las otras semanas.',
    category: 'Trajes',
    date: '2026-11-06',
    updated: '2026-12-12',
    image: 'vaporizado',
    imageAlt: 'Vaporizadora de mano pasando sobre una prenda oscura',
    body: [
      {
        t: 'p',
        text: 'La respuesta corta a cada cuánto limpiar un traje: el saco, cada tres o cuatro usos completos, o dos a tres veces por temporada si lo usás poco. El pantalón, bastante más seguido, porque roza, se sienta y toma olor antes. Si todavía no sabés [cómo se limpia un traje](/guias/como-se-limpia-un-traje), empezá por ahí.',
      },
      { t: 'h2', text: 'Por qué no conviene limpiarlo todas las semanas' },
      {
        t: 'p',
        text: 'Cada limpieza, por cuidada que sea, pasa solventes o agua por la lana y mueve las entretelas que le dan forma al saco. Un traje que entra a la tintorería todas las semanas pierde cuerpo en los hombros y brillo en los codos mucho antes que uno que entra cuatro veces al año. La idea no es limpiar seguido, es limpiar cuando hace falta.',
      },
      { t: 'h2', text: 'Las señales de que ya le toca' },
      {
        t: 'ul',
        items: [
          'Guarda olor después de airearlo una noche entera.',
          'El cuello o los puños se ven más oscuros que el resto.',
          'La tela perdió caída y queda arrugada aunque esté colgada.',
          'Hay manchas, por chicas que sean: cuanto más esperan, menos salen.',
          'Termina la temporada y lo vas a guardar varios meses.',
        ],
      },
      {
        t: 'note',
        title: 'Saco y pantalón, siempre juntos',
        text: 'Aunque solo esté sucio uno de los dos. Si los limpiás por separado, con el tiempo toman tonos distintos y el traje deja de verse como un conjunto.',
      },
      { t: 'h2', text: 'Qué hacer entre limpieza y limpieza' },
      {
        t: 'steps',
        items: [
          {
            title: 'Colgalo apenas te lo sacás',
            text: 'En percha ancha, de hombro curvo. Las perchas de alambre finitas deforman el hombro del saco en pocas semanas.',
          },
          {
            title: 'Dejalo airear 24 horas',
            text: 'Fuera del placard, en un lugar ventilado. La mayor parte del olor se va solo, sin ningún producto.',
          },
          {
            title: 'Cepillalo en el sentido de la tela',
            text: 'Un cepillo de cerda suave saca el polvo y las fibras que, acumuladas, son lo que apaga el color de la lana.',
          },
          {
            title: 'Vaporizá en lugar de planchar',
            text: 'El vapor relaja las arrugas sin aplastar la tela. La plancha directa sobre la lana deja brillos que después no se van.',
          },
          {
            title: 'Vaciá los bolsillos antes de colgarlo',
            text: 'Un celular o un manojo de llaves olvidado deforma la caída del saco mientras está guardado.',
          },
        ],
      },
      { t: 'h2', text: 'Cada cuánto, según la prenda' },
      {
        t: 'table',
        head: ['Prenda', 'Cada cuánto', 'Nota'],
        rows: [
          ['Saco de traje', 'Cada 3 o 4 usos', 'Siempre junto al pantalón'],
          ['Pantalón de vestir', 'Cada 2 o 3 usos', 'Se ensucia antes que el saco'],
          ['Camisa', 'Cada uso', 'La transpiración amarillea el cuello'],
          ['Corbata', 'Solo si se mancha', 'Siempre a tintorería'],
          ['Tapado de paño', '1 o 2 veces por temporada', 'Siempre antes de guardarlo'],
        ],
      },
      { t: 'h2', text: 'Antes de guardarlo por varios meses' },
      {
        t: 'p',
        text: 'Esta es la regla que más se saltea: un traje se guarda limpio, siempre. Las manchas que no se ven igual están ahí, y durante el verano se oxidan y aparecen marcadas en marzo. Además, los restos de comida y transpiración son justamente lo que atrae a las polillas. Guardalo en funda de tela, nunca en bolsa de plástico cerrada.',
      },
      {
        t: 'p',
        text: 'Si querés, te lo retiramos, lo limpiamos y te lo devolvemos planchado, en percha y con funda, listo para guardar o para usar.',
      },
    ],
    faqs: [
      {
        q: '¿Qué pasa si un traje se lava con agua?',
        a: 'La lana encoge, las entretelas se despegan y el saco pierde la forma del hombro, y eso no tiene arreglo. Va a limpieza en seco: te contamos [cómo se limpia un traje](/guias/como-se-limpia-un-traje).',
      },
      {
        q: '¿Cuánto tarda la limpieza de un traje?',
        a: 'Te damos el plazo al recibir la prenda y te avisamos por WhatsApp apenas está lista.',
      },
      {
        q: '¿Qué hago si solo se manchó el saco?',
        a: 'Traelo con el pantalón igual. Limpiarlos por separado hace que con el tiempo queden de tonos distintos.',
      },
    ],
    services: ['limpieza-de-trajes', 'limpieza-de-camisas'],
    related: ['como-se-limpia-un-traje', 'como-planchar-una-camisa', 'como-sacar-manchas-de-la-ropa'],
  },

  {
    slug: 'como-guardar-la-ropa-de-invierno',
    keyword: 'cómo guardar la ropa de invierno',
    metaTitle: 'Cómo guardar la ropa de invierno sin que se arruine',
    metaDescription:
      'Qué lavar antes de guardar, cómo evitar el olor a humedad y las polillas, y qué prendas se cuelgan y cuáles se doblan. Pensado para el clima de la costa.',
    title: 'Cómo guardar la ropa de invierno sin que se arruine',
    excerpt:
      'La ropa casi nunca se arruina en invierno: se arruina guardada. Humedad, manchas invisibles y polillas hacen el trabajo mientras no la mirás.',
    category: 'Guardado',
    date: '2026-11-06',
    image: 'perchas',
    imageAlt: 'Prendas en fundas plásticas colgadas en perchas de madera',
    body: [
      {
        t: 'p',
        text: 'Cuando alguien pregunta cómo guardar la ropa de invierno, casi siempre está pensando en dónde ponerla. Pero lo que define si en abril la vas a encontrar impecable o con manchas amarillas y olor a encierro pasa antes de guardarla.',
      },
      { t: 'h2', text: 'Primera regla: todo limpio, sin excepciones' },
      {
        t: 'p',
        text: 'Una prenda guardada sucia no se queda igual: empeora. Los restos de transpiración, perfume y comida se oxidan con los meses y aparecen como manchas amarillentas que no estaban cuando la guardaste, y que después salen mucho peor. Y son justo esos restos, no la lana en sí, lo que atrae a las polillas.',
      },
      {
        t: 'note',
        title: 'Ojo con la prenda que usaste una sola vez',
        text: 'Es la que más se guarda sin lavar, porque "está casi nueva". También es la que más veces aparece manchada en la primera semana de frío.',
      },
      { t: 'h2', text: 'Segunda regla: completamente seca' },
      {
        t: 'p',
        text: 'Acá en Mar del Plata esto pesa más que en otros lados. El aire de la costa es húmedo todo el año, y una campera que se guarda apenas húmeda pasa seis meses en un placard cerrado fermentando ese poquito de agua. El resultado es el olor a humedad, y en el peor caso, manchas de moho que ya no salen.',
      },
      {
        t: 'p',
        text: 'Antes de guardar cualquier abrigo voluminoso, dejalo un día entero extendido en un lugar ventilado, aunque venga de la secadora. El relleno tarda mucho más que la tela de afuera.',
      },
      { t: 'h2', text: 'Qué se cuelga y qué se dobla' },
      {
        t: 'table',
        head: ['Prenda', 'Cómo', 'Por qué'],
        rows: [
          ['Sweaters y lana', 'Doblados', 'Colgados se estiran del hombro y quedan deformes'],
          ['Sacos y tapados', 'Colgados', 'Percha ancha, para que no se marque el hombro'],
          ['Camperas de pluma', 'Colgadas o sueltas', 'Nunca comprimidas: la pluma pierde volumen'],
          ['Bufandas y gorros', 'Doblados', 'En caja o cajón, lejos de la luz'],
          ['Acolchados', 'Sueltos en funda de tela', 'Al vacío por meses, el relleno se apelmaza'],
        ],
      },
      { t: 'h2', text: 'Dónde guardarla' },
      {
        t: 'ul',
        items: [
          'Seco, oscuro y con algo de ventilación. La luz directa decolora y el encierro total concentra la humedad.',
          'Nunca en el piso ni contra una pared exterior: son los dos puntos donde más condensa.',
          'Fundas de tela o algodón, no bolsas de plástico cerradas. El plástico no deja salir la humedad y la encierra contra la prenda.',
          'Si usás cajas, que sean de cartón o tela, y no las llenes hasta arriba.',
        ],
      },
      { t: 'h2', text: 'Polillas, sin arruinar la ropa' },
      {
        t: 'p',
        text: 'Las bolsitas de lavanda y las maderitas de cedro funcionan bien y no dejan olor desagradable, pero hay que renovarlas: a los pocos meses pierden efecto. La naftalina es efectiva pero deja un olor que cuesta sacar, así que si la usás, que nunca toque la tela directamente. Y si encontrás un agujerito, revisá todo el placard: nunca viene solo.',
      },
      { t: 'h2', text: 'A mitad de temporada, revisá' },
      {
        t: 'p',
        text: 'Una vez en el verano, abrí, mirá y ventilá media hora. Es poco trabajo y es la diferencia entre encontrar un problema a tiempo y encontrarlo cuando ya no tiene arreglo.',
      },
      {
        t: 'p',
        text: 'Si querés sacarte de encima la parte del lavado, podés mandarnos todo junto antes de guardar: acolchados, camperas, tapados y sweaters van en el mismo pedido y te los devolvemos limpios, secos y en funda.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo guardar la ropa en bolsas de plástico al vacío?',
        a: 'Para ropa de algodón y sintéticos, por poco tiempo, sí. Para plumas y lana no conviene: la compresión hace que el relleno pierda volumen y no siempre lo recupera.',
      },
      {
        q: '¿Cómo saco el olor a guardado?',
        a: 'Si es leve, ventilar unas horas suele alcanzar. Si persiste, es humedad que quedó en la fibra y hace falta un lavado y secado completo.',
      },
      {
        q: '¿Hay que limpiar los abrigos antes de guardarlos aunque se vean limpios?',
        a: 'Sí. Las manchas de transpiración y perfume no se ven, pero se oxidan durante el verano y aparecen marcadas al sacarlos.',
      },
    ],
    services: ['limpieza-de-camperas', 'limpieza-de-acolchados', 'limpieza-de-trajes'],
    related: ['como-limpiar-un-vestido-de-fiesta', 'como-lavar-lana-sin-que-encoja', 'como-lavar-un-acolchado-de-plumas'],
  },

  {
    slug: 'simbolos-de-las-etiquetas-de-la-ropa',
    keyword: 'símbolos de las etiquetas de la ropa',
    metaTitle: 'Símbolos de las etiquetas de la ropa: tabla y significado',
    metaDescription:
      'Qué significa cada símbolo de lavado, secado, planchado y limpieza en seco, en una tabla. Y qué prendas conviene llevar directo a la tintorería.',
    title: 'Símbolos de las etiquetas de la ropa y qué significa cada uno',
    excerpt:
      'Son cinco figuras y una sola lógica. Una vez que la entendés, cualquier etiqueta del mundo se lee en diez segundos.',
    category: 'Etiquetas',
    date: '2026-11-06',
    updated: '2026-12-20',
    image: 'control-prenda',
    imageAlt: 'Mujer revisando un vestido claro dentro de su funda',
    body: [
      {
        t: 'p',
        text: 'Los símbolos de las etiquetas de la ropa parecen muchos, pero son cinco figuras, siempre en el mismo orden, y tres modificadores que se repiten en todas. Con eso ya alcanza.',
      },
      { t: 'h2', text: 'Las cinco figuras' },
      {
        t: 'table',
        head: ['Símbolo', 'Qué indica', 'Qué significa para la prenda'],
        rows: [
          [
            'Balde con agua',
            'Lavado: si acepta agua y a qué temperatura máxima.',
            'Si el balde está tachado, el agua le hace perder la forma o encoger. Es el caso de los [trajes y sacos](/servicios/limpieza-de-trajes), que van a limpieza profesional.',
          ],
          [
            'Triángulo',
            'Blanqueo: si tolera lavandina.',
            'Tachado, la lavandina le quema la fibra y le deja manchas amarillas que después no se van. En las telas de color, además, abre el tono.',
          ],
          [
            'Cuadrado',
            'Secado: al aire, en plano o en secarropas.',
            'El calor y el tambor son los que deforman. Con el círculo de adentro tachado, la secadora le encoge la tela; con una raya horizontal, colgada se estira con su propio peso.',
          ],
          [
            'Plancha',
            'Planchado: a qué temperatura, y si acepta vapor.',
            'De más, la plancha deja brillos y marcas que no salen, y en los sintéticos funde la fibra. Las prendas con forro o entretela se planchan a vapor, no por apoyo.',
          ],
          [
            'Círculo',
            'Limpieza profesional: el proceso que soporta.',
            'Es el símbolo escrito para la tintorería. La letra de adentro indica el solvente y las rayas de abajo, cuán suave tiene que ser el ciclo: traela y nosotros lo leemos.',
          ],
        ],
      },
      { t: 'h2', text: 'Los tres modificadores' },
      {
        t: 'ul',
        items: [
          'La cruz encima de cualquier figura significa prohibido. Es el símbolo más importante de toda la etiqueta.',
          'Los puntos dentro de la figura indican temperatura: un punto es baja, dos es media, tres es alta. En el balde, a veces el número directamente dice los grados.',
          'Las rayas debajo de la figura piden suavidad: una raya es ciclo delicado, dos rayas es muy delicado.',
        ],
      },
      { t: 'h3', text: 'El balde, en detalle' },
      {
        t: 'ul',
        items: [
          'Balde con un número (30, 40, 60): temperatura máxima del agua en grados.',
          'Balde con una mano adentro: solo lavado a mano, con agua tibia o fría.',
          'Balde tachado: no se lava con agua. Casi siempre viene acompañado de un círculo.',
        ],
      },
      { t: 'h3', text: 'El cuadrado, en detalle' },
      {
        t: 'ul',
        items: [
          'Cuadrado con un círculo adentro: se puede usar secarropas. Los puntos indican la temperatura.',
          'Cuadrado con una raya horizontal: secar en plano. Es el de los sweaters de lana, que colgados se estiran.',
          'Cuadrado con una raya diagonal en la esquina: secar a la sombra.',
          'Cuadrado con el círculo tachado: no va a la secadora.',
        ],
      },
      { t: 'h3', text: 'El círculo, en detalle' },
      {
        t: 'p',
        text: 'Este es el que te habla directamente a nosotros. Un círculo con una letra adentro le indica a la tintorería qué solvente usar: la P y la F son para limpieza en seco con distintos productos, y la W es para limpieza al agua controlada. Las rayas debajo piden un ciclo más suave. Un círculo tachado significa que la prenda no acepta ningún proceso profesional. Es el símbolo que traen casi todos los [trajes y sacos](/servicios/limpieza-de-trajes), y también la seda, el encaje y las [prendas delicadas](/servicios/limpieza-de-prendas-delicadas).',
      },
      {
        t: 'note',
        title: 'No hace falta que la descifres',
        text: 'Si la prenda tiene círculo, traenos la etiqueta puesta y listo: esas letras están escritas para nosotros, no para vos.',
      },
      { t: 'h2', text: 'Tres cosas que la etiqueta no te dice' },
      {
        t: 'ol',
        items: [
          'La etiqueta marca el máximo, no lo recomendable. Si dice 40 °C, lavar a 30 siempre es más seguro.',
          'No contempla los accesorios. Una prenda "lavable" con botones de nácar o apliques pegados puede perderlos igual.',
          'No habla de lo que ya le pasó a la prenda. Una tela debilitada por el sol o por años de uso aguanta menos de lo que dice su etiqueta.',
        ],
      },
      { t: 'h2', text: 'Si la prenda no tiene etiqueta' },
      {
        t: 'p',
        text: 'Pasa seguido: se cortó porque molestaba, o se borró con los lavados. En ese caso, la regla práctica es tratar la prenda por lo más delicado que parezca: agua fría, ciclo suave, secado al aire y plancha tibia desde el revés. Y si es una prenda que te importa, mejor que la vea alguien antes del primer lavado.',
      },
    ],
    faqs: [
      {
        q: '¿Qué significa el círculo en la etiqueta?',
        a: 'El círculo indica limpieza profesional y la letra de adentro, el tipo de proceso que soporta la prenda: la P y la F son solventes de limpieza en seco y la W, limpieza al agua controlada. Las rayas de abajo piden un ciclo más suave, y un círculo tachado avisa que la prenda no tolera ningún proceso. Traela con la etiqueta puesta y la leemos nosotros: es lo que hacemos en la [limpieza de prendas delicadas](/servicios/limpieza-de-prendas-delicadas).',
      },
      {
        q: '¿Puedo lavar igual una prenda que dice "solo limpieza en seco"?',
        a: 'Podés, pero el riesgo es tuyo y suele terminar en encogimiento o pérdida de forma, sobre todo en lana, seda y prendas con entretela.',
      },
      {
        q: '¿Qué hago si la prenda no tiene etiqueta?',
        a: 'Tratala como la más delicada: agua fría, ciclo suave y secado al aire. Si te importa la prenda, consultanos antes.',
      },
    ],
    services: ['limpieza-de-prendas-delicadas', 'limpieza-de-trajes', 'valet-de-ropa'],
    related: ['como-se-limpia-un-traje', 'como-lavar-lana-sin-que-encoja', 'como-sacar-manchas-de-la-ropa'],
  },

  {
    slug: 'como-sacar-el-olor-a-humedad-de-la-ropa',
    keyword: 'cómo sacar el olor a humedad de la ropa',
    metaTitle: 'Cómo sacar el olor a humedad de la ropa',
    metaDescription:
      'Por qué la ropa huele a humedad en Mar del Plata, por qué el perfume y el suavizante no lo sacan, y qué prendas necesitan secado industrial.',
    title: 'Cómo sacar el olor a humedad de la ropa',
    excerpt:
      'En Mar del Plata es la consulta número uno. El olor no está en la tela: está en lo que creció adentro de la tela, y por eso el perfume no lo resuelve.',
    category: 'Humedad',
    date: '2026-11-06',
    updated: '2026-12-12',
    image: 'sala',
    imageAlt: 'Sillón y mesa baja con percheros de ropa al fondo',
    body: [
      {
        t: 'p',
        text: '**El olor a humedad no es suciedad: son hongos y bacterias que crecieron en la fibra mientras la prenda estaba húmeda y encerrada.** Por eso el suavizante y el perfume no lo sacan: lo tapan unas horas y vuelve. Vivir cerca del mar tiene un costo textil, porque acá el aire tiene humedad todo el año y la ropa la absorbe.',
      },
      { t: 'h2', text: 'De dónde sale el olor' },
      {
        t: 'ul',
        items: [
          'Ropa guardada antes de estar del todo seca, que es la causa más común.',
          'El lavarropas: el agua que queda en la goma de la puerta y en el cajón del detergente.',
          'Placards contra una pared exterior, donde condensa la humedad del ambiente.',
          'Ropa limpia que quedó demasiadas horas dentro del tambor después del ciclo.',
          'Exceso de detergente o suavizante, que deja residuo, y el residuo retiene humedad.',
        ],
      },
      { t: 'h2', text: 'Por qué un lavado más no lo saca' },
      {
        t: 'p',
        text: 'El olor vive en el interior de la fibra, y en acolchados, almohadas y cortinas directamente en el relleno o en el espesor de la tela. Si la prenda no se seca hasta el centro, el olor vuelve en una semana. Un secado doméstico deja el núcleo húmedo justo donde todo empezó, así que el ciclo se repite.',
      },
      {
        t: 'note',
        title: 'El calor fija el olor',
        text: 'Si la prenda todavía huele, pasarla por la secadora o plancharla fija el olor en la fibra y después cuesta bastante más sacarlo.',
      },
      { t: 'h2', text: 'Lo que ayuda a que no vuelva' },
      {
        t: 'ul',
        items: [
          'Sacá la ropa del lavarropas apenas termina el ciclo.',
          'Usá la dosis de detergente que indica el envase: el exceso deja residuo y el residuo retiene humedad.',
          'Ventilá el placard y no lo llenes hasta el tope: la ropa necesita aire entre prenda y prenda.',
          'No apoyes cajas ni ropa directamente contra una pared exterior.',
          'Guardá siempre limpio y seco, y si tenés dudas, dejá la prenda un día más al aire.',
        ],
      },
      { t: 'h2', text: 'Cuándo traerla' },
      {
        t: 'p',
        text: 'Cuando el olor ya es moho visible, con puntitos negros o grises. Cuando aparece en [acolchados](/servicios/limpieza-de-acolchados), almohadas o cortinas, donde está en el relleno y no en la tela. Cuando es seda o lana, que no toleran las pruebas. Y cuando ya lavaste la prenda y el olor volvió igual: ahí el problema es el secado, no el lavado.',
      },
      { t: 'h2', text: 'Cómo lo resolvemos nosotros' },
      {
        t: 'p',
        text: 'Lavamos y secamos en equipos industriales, con calor parejo y movimiento sostenido, que es lo que llega al centro de la fibra y del relleno. Te devolvemos la prenda seca de punta a punta, que es la única forma de que el olor no vuelva al mes. Te pasamos el precio antes de empezar.',
      },
      {
        t: 'note',
        title: 'Si la sacaste del placard y huele a encierro',
        text: 'Traela a Av. Constitución 5491 o pedí el retiro por WhatsApp. Cuanto menos tiempo pase con moho, más tela se recupera.',
      },
    ],
    faqs: [
      {
        q: '¿El suavizante tapa el olor a humedad?',
        a: 'Lo tapa unas horas y después vuelve, porque la causa sigue en la fibra. Peor todavía: el residuo de suavizante retiene humedad y empeora el problema.',
      },
      {
        q: '¿Por qué mi acolchado huele aunque lo lavé?',
        a: 'Porque el olor está en el relleno y el secado casero no llega al centro. Necesita secado industrial: traelo y lo resolvemos.',
      },
      {
        q: '¿Y si es una prenda de seda o de lana?',
        a: 'Son las que menos toleran las pruebas: el agua sola ya les puede dejar marca. Traelas y las tratamos con el proceso que les corresponde.',
      },
    ],
    services: ['valet-de-ropa', 'limpieza-de-acolchados', 'limpieza-de-alfombras'],
    related: ['como-lavar-cortinas', 'como-guardar-la-ropa-de-invierno', 'como-lavar-un-acolchado-de-plumas'],
  },

  {
    slug: 'como-planchar-una-camisa',
    keyword: 'cómo planchar una camisa',
    metaTitle: 'Cómo planchar una camisa sin marcarla ni darle brillo',
    metaDescription:
      'Por qué aparecen los brillos, las marcas y el amarillo del cuello al planchar una camisa, qué arriesga cada tela y cuándo conviene dejarlas en percha.',
    title: 'Cómo planchar una camisa sin marcarla ni darle brillo',
    excerpt:
      'El brillo del cuello y las marcas de los puños aparecen por temperatura, no por pulso. Qué arriesga cada tela y cuándo conviene dejarlas.',
    category: 'Planchado',
    date: '2026-11-06',
    updated: '2026-12-12',
    image: 'vaporizado',
    imageAlt: 'Vaporizadora de mano pasando sobre una prenda oscura',
    body: [
      {
        t: 'p',
        text: '**El brillo y las marcas de una camisa no son un problema de pulso: son de temperatura y de tela.** El calor de algodón sobre una camisa con poliéster funde levemente la fibra y deja un brillo que ya no sale. Una plancha apoyada sobre un botón o un bordado los marca para siempre. Y una camisa planchada sucia queda con la mancha fijada adentro. Nosotros las [lavamos y las planchamos](/servicios/limpieza-de-camisas) y te las entregamos en percha.',
      },
      { t: 'h2', text: 'Lo que deja marca para siempre' },
      {
        t: 'ol',
        items: [
          'Planchar una camisa sucia: el calor fija la mancha y la vuelve permanente.',
          'Apoyar la plancha caliente directo sobre un bordado, un botón o un estampado.',
          'Usar temperatura de algodón sobre una camisa con poliéster: es lo que deja el brillo imposible de sacar.',
          'Plancharla seca: cuesta el doble y queda la marca de cada pasada.',
          'Dejarla doblada mientras todavía está tibia: se marca y se pierde el trabajo.',
        ],
      },
      { t: 'h2', text: 'Cada tela aguanta algo distinto' },
      {
        t: 'table',
        head: ['Tela', 'Lo que la arruina', 'Cómo se nota'],
        rows: [
          ['Algodón', 'Demasiado tiempo en un punto', 'El cuello amarillea'],
          ['Lino', 'Plancharlo seco', 'La arruga no sale y se marca'],
          ['Poliéster y mezclas', 'La temperatura alta', 'Brillo que no se saca'],
          ['Seda', 'El vapor y la plancha directa', 'Aureolas y pérdida de brillo'],
          ['Lana fina', 'Apoyar la plancha sin paño', 'Se aplasta y brilla'],
        ],
      },
      { t: 'h2', text: 'Dónde se nota si quedó bien' },
      {
        t: 'p',
        text: 'El cuello y los puños son lo único que se ve con el saco puesto, y son justamente las partes más difíciles: hay que trabajarlas abiertas, del revés y desde las puntas hacia el centro, rodeando cada botón. Es donde más se nota la diferencia entre una camisa planchada a las apuradas y una planchada con prensa.',
      },
      {
        t: 'note',
        title: 'La etiqueta manda',
        text: 'El símbolo de la plancha dice hasta dónde llega esa tela, y el círculo pide tintorería. Lo contamos en [los símbolos de las etiquetas](/guias/simbolos-de-las-etiquetas-de-la-ropa).',
      },
      { t: 'h2', text: 'Si usás camisa todos los días' },
      {
        t: 'p',
        text: 'Una camisa bien planchada lleva varios minutos, y si usás camisa a diario eso es más de media hora por semana, todas las semanas. Hacemos solo planchado, si ya las lavaste, o lavado y planchado completo, con el cuello y los puños firmes. Te las entregamos en percha, listas para el placard, y te pasamos el precio antes de empezar.',
      },
      {
        t: 'note',
        title: '¿Cuántas tenés esperando?',
        text: 'Traelas a Av. Constitución 5491 o pedí el retiro por WhatsApp al 223 565-5898. Las camisas sueltas también.',
      },
    ],
    faqs: [
      {
        q: '¿Hacen solo planchado?',
        a: 'Sí. Si ya las lavaste, las planchamos y te las entregamos en percha.',
      },
      {
        q: '¿Por qué aparece brillo en las camisas oscuras?',
        a: 'Porque el calor aplasta y funde levemente la fibra sintética. Una vez que está, no se saca: por eso las oscuras y las sintéticas piden temperatura baja.',
      },
      {
        q: '¿Me las entregan en percha?',
        a: 'Sí, planchadas y en percha. Si querés, también con funda.',
      },
    ],
    services: ['limpieza-de-camisas', 'limpieza-de-trajes', 'valet-de-ropa'],
    related: ['como-lavar-ambos-medicos', 'cada-cuanto-limpiar-un-traje', 'simbolos-de-las-etiquetas-de-la-ropa'],
  },

  {
    slug: 'como-lavar-lana-sin-que-encoja',
    keyword: 'cómo lavar lana sin que encoja',
    metaTitle: 'Cómo lavar lana sin que encoja',
    metaDescription:
      'Por qué la lana se afieltra y queda más chica y más dura, qué la arruina sin vuelta atrás y qué prendas de lana conviene traer a la tintorería.',
    title: 'Cómo lavar lana sin que encoja',
    excerpt:
      'La lana no encoge por el agua: encoge por el cambio de temperatura y por el movimiento. Y cuando se afieltra del todo, no vuelve.',
    category: 'Lana',
    date: '2026-11-06',
    updated: '2026-12-12',
    image: 'saco-lana',
    imageAlt: 'Detalle de un abrigo de paño color camel',
    body: [
      {
        t: 'p',
        text: '**Cada fibra de lana está cubierta de escamas microscópicas.** Con calor y fricción esas escamas se abren y se traban entre sí como un velcro: la prenda se afieltra, queda más chica, más dura y ya no vuelve. Lo que la arruina no es el agua fría ni la caliente, es pasar de una a la otra, más el movimiento del tambor. Por eso la lana fina, el cashmere y los tapados de paño van a [limpieza profesional](/servicios/limpieza-de-prendas-delicadas).',
      },
      { t: 'h2', text: 'Lo que afieltra una prenda de lana' },
      {
        t: 'ul',
        items: [
          '**El cambio de temperatura:** lavar en una y enjuagar en otra abre las escamas.',
          '**El movimiento del tambor:** el roce contra las paredes y contra otras prendas es lo que las traba.',
          '**La secadora:** calor y giro a la vez, que es la combinación exacta del afieltrado.',
          '**El detergente común:** tiene enzimas que atacan la proteína de la lana.',
          '**Colgarla mojada:** la lana con agua pesa, y el hombro se estira hasta quedar deformado.',
        ],
      },
      {
        t: 'note',
        title: 'La trampa del "lavable a máquina"',
        text: 'Algunas lanas vienen tratadas y toleran el lavarropas, pero igual no toleran la secadora. El calor del secado es lo que termina de afieltrarlas.',
      },
      { t: 'h2', text: 'Si ya encogió' },
      {
        t: 'p',
        text: 'El afieltrado leve a veces se relaja y la prenda se puede recuperar cerca de su medida. El afieltrado hecho, con la lana dura y apelmazada, es irreversible. La diferencia se ve y se toca, así que antes de dar un sweater por perdido traenoslo: te decimos con qué nos encontramos y, si tiene arreglo, te pasamos el precio antes de empezar.',
      },
      { t: 'h2', text: 'Cómo cuidarla entre limpieza y limpieza' },
      {
        t: 'ul',
        items: [
          'Aireá el sweater una noche: la lana se limpia sola bastante y el olor se va solo en la mayoría de los casos.',
          'Guardala doblada, nunca colgada: en percha el hombro se estira con el propio peso.',
          'Sacale las bolitas con un peine para lana o una afeitadora de pilling.',
          'Si le cayó barro o polvo, dejalo secar y cepillalo suave, sin mojar nada.',
          'Si se manchó, no frotes ni le pongas agua: traela lo antes posible.',
        ],
      },
      { t: 'h2', text: 'Cada cuánto conviene limpiarla' },
      {
        t: 'p',
        text: 'Mucho menos de lo que se cree: dos o tres veces por temporada, y siempre antes de guardarla al final del invierno. Una prenda de lana guardada sucia atrae polillas, y las manchas que no se ven se oxidan durante el verano y aparecen marcadas en marzo. Mirá también [cómo guardar la ropa de invierno](/guias/como-guardar-la-ropa-de-invierno).',
      },
      { t: 'h2', text: 'Cómo la tratamos nosotros' },
      {
        t: 'p',
        text: 'Revisamos la prenda con vos, elegimos el proceso según la fibra y la trabajamos sin el movimiento que la afieltra. El secado va en plano, devolviéndole la forma original, y el planchado con paño, nunca con la plancha apoyada sobre la lana. Te la entregamos con su forma y su caída, lista para usar o para guardar.',
      },
      {
        t: 'note',
        title: 'Antes de guardar la lana',
        text: '¿Guardás los sweaters y los tapados hasta el próximo invierno? Que entren al placard limpios. Av. Constitución 5491, o pedí el retiro por WhatsApp.',
      },
    ],
    faqs: [
      {
        q: '¿La lana se puede poner en la secadora?',
        a: 'Es lo que más la afieltra: calor y tambor giratorio a la vez. El secado va en plano y con la forma original, y es parte de lo que hacemos acá.',
      },
      {
        q: '¿Por qué mi sweater quedó con los hombros estirados?',
        a: 'Porque se secó colgado en percha. La lana mojada pesa mucho y se estira con su propio peso.',
      },
      {
        q: '¿Qué hago con un tapado de paño?',
        a: 'Traelo: tiene entretelas y forro que se deforman con el agua, y va a limpieza profesional. Mirá [la limpieza de camperas y abrigos](/servicios/limpieza-de-camperas).',
      },
    ],
    services: ['limpieza-de-camperas', 'limpieza-de-prendas-delicadas', 'limpieza-de-trajes'],
    related: ['como-guardar-la-ropa-de-invierno', 'como-sacar-el-olor-a-humedad-de-la-ropa'],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Guías de la más nueva a la más vieja. Es el orden del índice. */
export const guidesByDate = () => [...GUIDES].sort((a, b) => b.date.localeCompare(a.date));

/** Texto plano de la nota, para contar palabras. */
function plainText(body: Block[]) {
  return body
    .map((b) => {
      if (b.t === 'ul' || b.t === 'ol') return b.items.join(' ');
      if (b.t === 'steps') return b.items.map((i) => `${i.title} ${i.text}`).join(' ');
      if (b.t === 'note') return `${b.title} ${b.text}`;
      if (b.t === 'table') return [...b.head, ...b.rows.flat()].join(' ');
      return b.text;
    })
    .map(stripInline)
    .join(' ');
}

/** Minutos de lectura, a 200 palabras por minuto. */
export const readingMinutes = (body: Block[]) => Math.max(1, Math.round(plainText(body).split(/\s+/).length / 200));

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** "2026-11-06" → "6 de noviembre de 2026" */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} de ${MONTHS[m - 1]} de ${y}`;
}
