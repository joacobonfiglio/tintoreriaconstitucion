import { Icon } from './Icon';
import { Motion } from './Motion';
import { DELIVERY, NORTH, SITE } from './site';
import { ZONES } from './zonas/content';

/**
 * Bloque "Retiro y entrega en zona norte". Va en las 11 páginas de servicio (debajo del
 * contenido y antes de las preguntas frecuentes) y, en versión corta, en cada guía.
 *
 * Es el bloque que sostiene a /tintoreria-zona-norte y a los cinco barrios del norte:
 * sin él, las páginas de servicio no enlazaban ninguna zona. Los barrios salen de
 * NORTH.zones, así que si cambia la zona norte cambia acá sola.
 *
 * Los anchors son descriptivos a propósito ("tintorería en zona norte", no "click acá").
 */
export function NorthPickup({ short = false }: { short?: boolean }) {
  const zonas = NORTH.zones.map((slug) => ZONES.find((z) => z.slug === slug)!).filter(Boolean);

  if (short) {
    return (
      <Motion as="p" className="zones-note">
        <Icon name="truck" /> Retiramos y entregamos en la zona norte de {SITE.city} y coordinamos el horario por
        WhatsApp. <a href={NORTH.href}>Así trabajamos la tintorería en zona norte</a>
      </Motion>
    );
  }

  return (
    <section className="section north">
      <div className="wrap">
        <Motion className="north-card">
          <span className="eyebrow">Zona norte</span>
          <h2 className="h-m">Retiro y entrega en zona norte</h2>
          <p>
            Retiramos y entregamos en la zona norte de {SITE.city} y coordinamos el horario por WhatsApp. Mirá cómo
            trabajamos la <a href={NORTH.href}>tintorería en zona norte</a>,{' '}
            <a href={DELIVERY.href}>cómo funciona el retiro a domicilio</a> y{' '}
            <a href="/zonas">todas las zonas de retiro</a>.
          </p>
          <ul className="north-zones" aria-label="Barrios de la zona norte">
            {zonas.map((z) => (
              <li key={z.slug}>
                <a href={`/zonas/${z.slug}`}>
                  <Icon name="pin" />
                  {z.shortName}
                </a>
              </li>
            ))}
          </ul>
        </Motion>
      </div>
    </section>
  );
}
