import type { Metadata, Viewport } from 'next';
import { Sora } from 'next/font/google';
import Script from 'next/script';
import './brand.css';
import './sections.css';
import { CookieConsent, CookieSettingsButton } from './CookieConsent';
import { GA_ID, consentBootstrap } from './ga';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { ABOUT_NAV, DELIVERY, IS_PRODUCTION, LEGAL_PAGES, NAV, NORTH, SERVICES, SITE, absoluteUrl, phoneIntl, placeName } from './site';
import { FooterMap } from './FooterMap';
import { FooterNavSection } from './FooterNavSection';
import { guidesByDate } from './guias/content';
import { ZONES } from './zonas/content';
import { TrackedLink } from './TrackedLink';
import { PageWhatsAppLink } from './PageWhatsAppLink';
import { Waves } from './Blocks';
import { ServicesMenu } from './ServicesMenu';
import { imageUrl } from './imageUrl';

const sora = Sora({
  subsets: ['latin', 'latin-ext'],
  weight: ['200', '400', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Tintorería y lavandería en Mar del Plata`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: SITE.name,
    title: `${SITE.name} | Tintorería y lavandería en Mar del Plata`,
    description: SITE.description,
    images: [
      {
        url: imageUrl('camisas', 1376),
        width: 1376,
        height: 768,
        alt: 'Camisas limpias y planchadas colgadas en perchas de madera',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  // Las vistas previas de Vercel no se indexan.
  robots: IS_PRODUCTION ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#4e2158',
  width: 'device-width',
  initialScale: 1,
};

const DAY: Record<string, string> = {
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
  Su: 'Sunday',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'DryCleaningOrLaundry',
      '@id': absoluteUrl('/#negocio'),
      name: SITE.name,
      alternateName: 'Tintorería y lavandería Constitución',
      description: SITE.description,
      url: SITE.url,
      logo: absoluteUrl('/brand/logo.svg'),
      image: [absoluteUrl(imageUrl('camisas')), absoluteUrl(imageUrl('control-prenda'))],
      telephone: `+${SITE.whatsapp}`,
      ...(SITE.email ? { email: SITE.email } : {}),
      ...(SITE.priceRange ? { priceRange: SITE.priceRange } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.street,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        ...(SITE.address.postalCode ? { postalCode: SITE.address.postalCode } : {}),
        addressCountry: SITE.country,
      },
      ...(SITE.geo ? { geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng } } : {}),
      hasMap: SITE.mapsUrl,
      areaServed: [
        { '@type': 'City', name: SITE.city },
        ...DELIVERY.areas.map((name) => ({ '@type': 'Place', name: placeName(name) })),
      ],
      // Sin horario confirmado no se declara: un horario incorrecto en Google es peor que ninguno.
      ...(SITE.hours.length
        ? {
            openingHoursSpecification: SITE.hours.map((h) => ({
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: h.days.map((d) => `https://schema.org/${DAY[d]}`),
              opens: h.opens,
              closes: h.closes,
            })),
          }
        : {}),
      sameAs: Object.values(SITE.social).filter(Boolean),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios de tintorería y lavandería',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, description: s.short, areaServed: 'Mar del Plata' },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#web'),
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'es-AR',
      publisher: { '@id': absoluteUrl('/#negocio') },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={sora.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {GA_ID && (
          <>
            <script dangerouslySetInnerHTML={{ __html: consentBootstrap }} />
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          </>
        )}
      </head>
      <body>
        <a href="#contenido" className="skip">
          Ir al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <PageWhatsAppLink placement="flotante" className="wa-float" label="Pedir por WhatsApp">
          <span className="wa-float-text">Pedir por WhatsApp</span>
        </PageWhatsAppLink>
        <CookieConsent />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="/" className="header-logo" aria-label={`${SITE.name}, inicio`}>
          <Logo />
        </a>
        <nav className="header-nav" aria-label="Principal">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>{n.href === '/servicios' ? <ServicesMenu /> : <a href={n.href}>{n.label}</a>}</li>
            ))}
          </ul>
        </nav>
        <PageWhatsAppLink placement="header" className="btn btn-wa header-cta" label="Hacer un pedido por WhatsApp">
          <span className="header-cta-long">Pedir por WhatsApp</span>
        </PageWhatsAppLink>
        <details className="menu">
          <summary aria-label="Abrir menú">
            <span />
            <span />
          </summary>
          <nav aria-label="Menú móvil">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  // Las cuatro guías más nuevas salen solas de la lista: no hay una segunda lista que mantener.
  const guias = guidesByDate().slice(0, 4);
  return (
    <footer className="site-footer on-dark">
      <Waves id="ft" color="#fff" opacity={0.05} />

      {/* 1 · Franja CTA */}
      <div className="footer-cta">
        <div className="wrap footer-cta-inner">
          <p className="footer-cta-title">¿Tenés una prenda que no querés arriesgar? Traela o te la retiramos.</p>
          <div className="hero-ctas">
            <PageWhatsAppLink placement="footer" />
            <TrackedLink
              href={SITE.directionsUrl}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost"
              event="map_click"
              params={{ placement: 'footer_ruta' }}
            >
              <Icon name="pin" /> Cómo llegar
            </TrackedLink>
          </div>
        </div>
      </div>

      {/* 2 · Dónde estamos: NAP en HTML real (idéntico al schema y a app/site.ts) + mapa liviano */}
      <div className="wrap footer-where">
        <div className="footer-nap">
          <Logo iso="var(--orange)" word="#fff" />
          <h2 className="footer-h">Dónde estamos</h2>
          <address>
            <span className="footer-nap-name">{SITE.name}</span>
            <span>
              <Icon name="pin" />
              <span>
                {SITE.address.street}
                {SITE.address.corner ? ` (esquina ${SITE.address.corner})` : ''}, {SITE.city}
              </span>
            </span>
            <span>
              <Icon name="whatsapp" />
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">
                WhatsApp {phoneIntl()}
              </a>
            </span>
            <span>
              <Icon name="clock" />
              <span>
                {SITE.hours.length
                  ? SITE.hours.map((h) => `${h.label}: ${h.opens} a ${h.closes}`).join(' · ')
                  : 'Consultá el horario por WhatsApp'}
              </span>
            </span>
          </address>
        </div>
        <FooterMap />
      </div>

      {/* 3 · Enlaces: cuatro columnas en escritorio, acordeón en el teléfono */}
      <div className="wrap footer-links">
        <FooterNavSection title="Servicios">
          <ul className="footer-list">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`/servicios/${s.slug}`}>{s.name}</a>
              </li>
            ))}
          </ul>
        </FooterNavSection>

        <FooterNavSection title="Zonas de retiro">
          <ul className="footer-list">
            <li>
              <a href={NORTH.href}>Tintorería en zona norte</a>
            </li>
            {ZONES.map((z) => (
              <li key={z.slug}>
                <a href={`/zonas/${z.slug}`}>Tintorería en {z.shortName}</a>
              </li>
            ))}
            <li>
              <a href="/zonas">Todas las zonas</a>
            </li>
          </ul>
        </FooterNavSection>

        <FooterNavSection title="Guías">
          <ul className="footer-list">
            {guias.map((g) => (
              <li key={g.slug}>
                <a href={`/guias/${g.slug}`}>{g.title}</a>
              </li>
            ))}
            <li>
              <a href="/guias">Todas las guías</a>
            </li>
          </ul>
        </FooterNavSection>

        <FooterNavSection title="La tintorería">
          <ul className="footer-list">
            {ABOUT_NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </FooterNavSection>
      </div>

      {/* 4 · Línea final */}
      <div className="wrap footer-bottom">
        <small>
          © {year} {SITE.name} · {SITE.city}
        </small>
        <ul className="footer-legal">
          {LEGAL_PAGES.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <CookieSettingsButton />
          </li>
        </ul>
      </div>
    </footer>
  );
}
