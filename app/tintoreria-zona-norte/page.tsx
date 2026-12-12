import type { Metadata } from 'next';
import { PageHero } from '../Blocks';
import { Icon } from '../Icon';
import { Img } from '../Img';
import { inline, stripInline } from '../inline';
import { Motion } from '../Motion';
import { pageMetadata } from '../seo';
import { GREETING, NORTH, SITE, absoluteUrl, areaShort, placeName } from '../site';
import { WhatsAppLink } from '../WhatsAppLink';
import { ZONES } from '../zonas/content';

// Landing de la búsqueda "tintorería zona norte". Es la única landing transaccional
// nueva: "tintorería mar del plata" ya la trabaja la home y "servicio + Mar del Plata",
// cada página de /servicios. Otra página para lo mismo se canibalizaría con la home.
//
// Ojo: esta página habla de la zona norte entera. El barrio Constitución tiene la suya
// en /zonas/constitucion y los textos no se comparten.

export const metadata: Metadata = pageMetadata({
  title: 'Tintorería en zona norte de Mar del Plata',
  fullTitle: 'Tintorería en zona norte de Mar del Plata | Constitución',
  description:
    'Tintorería de barrio en Av. Constitución 5491: trajes, acolchados, cortinas y uniformes. Retiro y entrega en Constitución, Caisamar, Camet y más.',
  path: NORTH.href,
  image: 'local',
  imageAlt: 'Mostrador de atención de la tintorería con prendas en los percheros del fondo',
});

const ORDER = `${GREETING} Quiero pedir un retiro en la zona norte.`;

/** Los barrios del norte, con su página de zona. El orden lo fija NORTH.zones. */
const BARRIOS = NORTH.zones.map((slug) => ZONES.find((z) => z.slug === slug)!).filter(Boolean);

/** Lo que más entra desde el norte. Cada ítem enlaza a su servicio. */
const TRAEN = [
  '**Trajes y sacos:** limpios, planchados, en percha y con funda. [Ver la limpieza de trajes](/servicios/limpieza-de-trajes)',
  '**Acolchados:** lavados y secados a fondo, listos para guardar o usar. [Cómo limpiamos los acolchados](/servicios/limpieza-de-acolchados)',
  '**Cortinas y blanquería:** de casa, de alquileres temporarios y de hoteles. [Ver cortinas y blanquería](/servicios/limpieza-de-cortinas)',
  '**Ambos y uniformes:** para profesionales y consultorios de la zona. [Ver ambos y uniformes](/servicios/limpieza-de-ambos-y-uniformes)',
  '**Prendas delicadas y vestidos de fiesta:** seda, encaje y pedrería revisados uno por uno. [Ver prendas delicadas](/servicios/limpieza-de-prendas-delicadas)',
];

const PASOS = [
  { title: 'Escribinos', text: `Nos escribís por WhatsApp al ${SITE.phoneDisplay}.` },
  { title: 'Confirmamos tu barrio', text: 'Confirmamos tu barrio y coordinamos día y horario.' },
  { title: 'Te la llevamos', text: 'Te avisamos por WhatsApp cuando está lista y te la llevamos.' },
];

const FAQS = [
  {
    q: '¿Retiran en toda la zona norte?',
    a: 'Sí, en los barrios de arriba. Si estás en otro, escribinos y vemos si llegamos.',
  },
  {
    q: '¿Puedo llevar la ropa directamente al local?',
    a: `Sí, a ${SITE.address.street}.`,
  },
  {
    q: '¿Trabajan con empresas, consultorios y alquileres temporarios?',
    a: 'Sí, con retiro programado. [Mirá el servicio para empresas](/empresas).',
  },
];

/** Barrios que cubre la zona norte, para el areaServed: los propios y los que agrupa /zonas/camet. */
const AREAS_NORTE = BARRIOS.flatMap((z) => [z.name, ...(z.covers ?? [])]);

const url = absoluteUrl(NORTH.href);

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      // Mismo @id que el negocio del layout: es la misma tintorería, no otra ficha.
      // Al compartir @id, Google funde los dos nodos en una sola entidad.
      '@type': 'DryCleaningOrLaundry',
      '@id': absoluteUrl('/#negocio'),
      name: SITE.name,
      url: SITE.url,
      telephone: `+${SITE.whatsapp}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.street,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        ...(SITE.address.postalCode ? { postalCode: SITE.address.postalCode } : {}),
        addressCountry: SITE.country,
      },
      hasMap: SITE.mapsUrl,
      areaServed: AREAS_NORTE.map((n) => ({ '@type': 'Place', name: placeName(n) })),
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#pagina`,
      url,
      name: 'Tintorería en la zona norte de Mar del Plata',
      description: metadata.description as string,
      inLanguage: 'es-AR',
      about: { '@id': absoluteUrl('/#negocio') },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Tintorería zona norte', item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        // El schema va en texto plano: los enlaces son para el HTML.
        acceptedAnswer: { '@type': 'Answer', text: stripInline(f.a) },
      })),
    },
  ],
};

export default function ZonaNorte() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="crumbs wrap" aria-label="Ruta de navegación">
        <ol>
          <li>
            <a href="/">Inicio</a>
          </li>
          <li aria-current="page">Zona norte</li>
        </ol>
      </nav>

      <PageHero
        eyebrow={`Zona norte · ${SITE.city}`}
        title={
          <>
            Tintorería en la <span className="thin">zona norte de Mar del Plata</span>
          </>
        }
        lead={`Somos la tintorería de la zona norte desde hace más de 25 años. Estamos en ${SITE.address.street}: traé tu ropa al local o pedí que la retiremos.`}
        image="local"
        imageAlt="Mostrador de atención de la tintorería con prendas en los percheros del fondo"
        message={ORDER}
        cta="Pedir retiro"
      >
        <a href="/servicios" className="btn btn-ghost">
          Ver servicios
        </a>
      </PageHero>

      {/* Quiénes somos en el norte + los barrios */}
      <section className="section">
        <div className="wrap">
          <Motion className="prose">
            <p>
              Somos la tintorería de la zona norte de {SITE.city} desde hace más de 25 años. Estamos en{' '}
              {SITE.address.street}: podés traer tu ropa al local o pedir que la retiremos y te la llevemos de vuelta,
              lista para usar.
            </p>

            <h2>Barrios de la zona norte donde retiramos</h2>
            <p>
              {BARRIOS.map((z, i) => (
                <span key={z.slug}>
                  {i > 0 && <span aria-hidden="true"> · </span>}
                  <a href={`/zonas/${z.slug}`}>{z.name}</a>
                  {z.covers && z.covers.length > 0 && <> (incluye {z.covers.map(areaShort).join(', ')})</>}
                </span>
              ))}
            </p>

            <h2>Lo que más nos traen del norte</h2>
            <ul>
              {TRAEN.map((t) => (
                <li key={t}>{inline(t)}</li>
              ))}
            </ul>
          </Motion>
        </div>
      </section>

      {/* Cómo funciona el retiro */}
      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <Motion>
              <span className="eyebrow">Retiro a domicilio</span>
              <h2 className="h-l">
                Cómo funciona <span className="thin">el retiro</span>
              </h2>
            </Motion>
          </div>
          <ol className="delivery-steps">
            {PASOS.map((p, i) => (
              <Motion as="li" key={p.title} delay={i * 100}>
                <span className="delivery-n">{i + 1}</span>
                <span className="delivery-icon">
                  <Icon name={i === 2 ? 'check' : i === 1 ? 'truck' : 'whatsapp'} />
                </span>
                <span>
                  <strong>{p.title}</strong>
                  <small>{p.text}</small>
                </span>
              </Motion>
            ))}
          </ol>
          <Motion as="p" className="zones-note" delay={180}>
            <Icon name="truck" /> <a href="/retiro-a-domicilio">Más detalles del retiro a domicilio</a>
          </Motion>
        </div>
      </section>

      {/* Por qué una tintorería de barrio */}
      <section className="section">
        <div className="wrap biz">
          <Motion className="biz-copy">
            <span className="eyebrow">Tintorería de barrio</span>
            <h2 className="h-m">¿Por qué una tintorería de barrio?</h2>
            <p>
              Porque en el mostrador vemos cada prenda con vos: manchas, botones, apliques flojos. Te pasamos el precio
              antes de empezar y, si algo tiene riesgo, te lo decimos antes de tocarlo. Es lo que venimos haciendo en la
              zona desde hace más de 25 años.
            </p>
            <div className="hero-ctas">
              <WhatsAppLink message={ORDER} placement="zona_norte_barrio">
                Pedir retiro
              </WhatsAppLink>
            </div>
          </Motion>
          <div className="biz-media">
            <Img
              name="control-prenda"
              alt="Mujer revisando un vestido claro dentro de su funda en el mostrador"
              sizes="(min-width: 900px) 380px, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className="section section-tint">
        <div className="wrap faq-grid">
          <Motion>
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="h-l">
              Sobre el retiro <span className="thin">en el norte</span>
            </h2>
            <div className="hero-ctas">
              <WhatsAppLink message={ORDER} placement="zona_norte_faq">
                Pedir retiro
              </WhatsAppLink>
            </div>
          </Motion>
          <div className="faq">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{inline(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
