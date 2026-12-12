import { DeliveryBand, PageHero } from '../Blocks';
import { Icon } from '../Icon';
import { Img } from '../Img';
import { Motion } from '../Motion';
import { pageMetadata } from '../seo';
import { DELIVERY, GREETING, SERVICES, SITE, absoluteUrl, placeName } from '../site';
import { ZONES } from '../zonas/content';
import { WhatsAppLink } from '../WhatsAppLink';

export const metadata = pageMetadata({
  title: 'Retiro y entrega a domicilio',
  description:
    'Retiro y entrega de tintorería y lavandería a domicilio en 15 barrios de Mar del Plata, con foco en la zona norte. Pedilo por WhatsApp.',
  path: DELIVERY.href,
  image: 'entrega',
  imageAlt: 'Repartidor entregando un pedido de ropa limpia en la puerta de una casa',
});

const ORDER = `${GREETING} Quiero consultar por el retiro a domicilio.`;

// TODO: confirmar las zonas exactas, horarios de retiro y costo del servicio.
const FAQS = [
  {
    q: '¿En qué zonas retiran?',
    a: `Retiramos y entregamos en ${DELIVERY.areas.length} barrios de ${SITE.city}, con foco en la zona norte. Pasanos tu dirección por WhatsApp y coordinamos el día y el horario.`,
  },
  {
    q: '¿Y si estoy fuera de esas zonas?',
    a: `Escribinos igual y lo vemos. Si no llegamos, podés acercar tus prendas al local, en ${SITE.address.street}.`,
  },
  { q: '¿Cuánto cuesta el retiro?', a: 'Consultanos por WhatsApp junto con tu pedido y te lo decimos antes de pasar.' },
  { q: '¿Tengo que estar en casa?', a: 'Alguien tiene que entregar y recibir el pedido. Coordinamos el horario que te quede cómodo.' },
  { q: '¿Puedo mezclar servicios en un mismo retiro?', a: 'Sí. Trajes, camisas, acolchados, cortinas o la ropa de lavandería van en el mismo pedido.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: DELIVERY.title,
      serviceType: 'Tintorería con retiro a domicilio',
      description: `${DELIVERY.short} ${DELIVERY.zonesLong}`,
      url: absoluteUrl(DELIVERY.href),
      provider: { '@id': absoluteUrl('/#negocio') },
      areaServed: DELIVERY.areas.map((name) => ({ '@type': 'Place', name: placeName(name) })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Retiro a domicilio', item: absoluteUrl(DELIVERY.href) },
      ],
    },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

export default function Retiro() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="crumbs wrap" aria-label="Ruta de navegación">
        <ol>
          <li>
            <a href="/">Inicio</a>
          </li>
          <li aria-current="page">Retiro a domicilio</li>
        </ol>
      </nav>
      <PageHero
        eyebrow={`Retiro a domicilio · ${SITE.city}`}
        title={
          <>
            Retiro y entrega <span className="thin">a domicilio</span>
          </>
        }
        lead={`Si te queda más cómodo, pasamos a buscar tu ropa y te la devolvemos limpia en tu casa o tu trabajo. Retiramos en ${DELIVERY.areas.length} barrios de ${SITE.city}, con foco en la zona norte.`}
        image="entrega"
        imageAlt="Repartidor entregando un pedido de ropa limpia en la puerta de una casa"
        message={ORDER}
        cta="Consultar el retiro"
      >
        <a href="#zonas" className="btn btn-ghost">
          Ver las zonas
        </a>
      </PageHero>

      <DeliveryBand
        id="como-funciona"
        link={false}
        badge="Paso a paso"
        title={
          <>
            Cómo <span className="thin">funciona</span>
          </>
        }
      />

      {/* Zonas: la duda principal de quien llega a esta página */}
      <section id="zonas" className="section">
        <div className="wrap">
          <div className="section-head">
            <Motion>
              <span className="eyebrow">Dónde llegamos</span>
              <h2 className="h-l">
                Las zonas <span className="thin">de retiro</span>
              </h2>
            </Motion>
            <Motion as="p" className="lead" delay={100}>
              {DELIVERY.zonesLong}
            </Motion>
          </div>
          <div className="guide-grid">
            {ZONES.map((z, i) => (
              <Motion as="article" key={z.slug} className="guide-card" delay={i * 90}>
                <a href={`/zonas/${z.slug}`} className="guide-card-media" tabIndex={-1} aria-hidden="true">
                  <Img name={z.image} alt="" sizes="(min-width: 900px) 420px, 100vw" />
                </a>
                <div className="guide-card-body">
                  <span className="guide-tag">{z.hasLocal ? 'Local y retiro' : 'Retiro a domicilio'}</span>
                  <h3>
                    <a href={`/zonas/${z.slug}`}>{z.name}</a>
                  </h3>
                  <p>{z.lead}</p>
                  <span className="link-arrow">Ver la zona</span>
                </div>
              </Motion>
            ))}
          </div>
        </div>
      </section>

      {/* Qué podés mandar */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Motion>
              <span className="eyebrow">En el mismo retiro</span>
              <h2 className="h-l">
                Todo lo que <span className="thin">podés mandar</span>
              </h2>
            </Motion>
          </div>
          <div className="svc-related svc-index">
            {SERVICES.map((s, i) => (
              <Motion as="a" key={s.slug} href={`/servicios/${s.slug}`} className="svc-card" delay={(i % 3) * 90}>
                <div className="svc-card-media">
                  <Img name={s.image} alt="" sizes="(min-width: 860px) 360px, 100vw" />
                  <span className="garment-icon">
                    <Icon name={s.icon} />
                  </span>
                </div>
                <div className="svc-card-body">
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <span className="link-arrow">Ver servicio</span>
                </div>
              </Motion>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className="section section-tint">
        <div className="wrap faq-grid">
          <Motion>
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="h-l">
              Zonas, pagos <span className="thin">y horarios</span>
            </h2>
            <div className="hero-ctas">
              <WhatsAppLink message={ORDER} placement="retiro_faq">
                Consultar mi zona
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
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
