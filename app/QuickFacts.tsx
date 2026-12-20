import { formatDate } from './guias/content';
import { inline } from './inline';
import { Motion } from './Motion';
import { DELIVERY, SITE, factRows } from './site';

/**
 * Bloque de respuesta corta: las dos o tres primeras líneas contestan qué hacemos,
 * dónde, en cuánto, si retiramos y cómo pedir, y abajo van los datos fijos.
 *
 * Está pensado para que se pueda citar entero: un asistente que resume la página se
 * lleva de acá la respuesta completa, con la dirección y el barrio, en vez de armarla
 * con pedazos sueltos del resto del texto.
 *
 * Las líneas se escriben en los helpers de abajo, y los datos salen de factRows(),
 * así que la web, el schema y el /llms.txt no pueden decir cosas distintas.
 */
export function QuickFacts({ lines, updated }: { lines: string[]; updated?: string }) {
  const rows = factRows();

  return (
    <section className="section facts" aria-labelledby="en-resumen">
      <div className="wrap">
        <Motion className="facts-card">
          <h2 id="en-resumen" className="eyebrow">
            En resumen
          </h2>
          <div className="facts-answer">
            {lines.map((l) => (
              <p key={l}>{inline(l)}</p>
            ))}
          </div>
          <dl className="facts-list">
            {rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{inline(r.value)}</dd>
              </div>
            ))}
          </dl>
          {updated ? (
            <p className="facts-updated">
              Actualizado el <time dateTime={updated}>{formatDate(updated)}</time>
            </p>
          ) : null}
        </Motion>
      </div>
    </section>
  );
}

/** Dónde está el local, en una línea: calle, barrio y zona. */
const WHERE = `${SITE.address.street}, barrio ${SITE.address.neighborhood}, zona norte de ${SITE.city}`;

/** El plazo y el precio se dicen al ver la prenda: no hay un número publicado que prometer. */
const PLAZO = 'El plazo y el precio te los pasamos al recibir la prenda, antes de empezar, y te escribimos por WhatsApp cuando está lista.';

/** Las tres líneas de una página de servicio. `name` es el servicio tal cual se llama. */
export const serviceFactLines = (name: string) => [
  `**${name} en ${SITE.city}.** La hacemos en nuestro local de ${WHERE}.`,
  PLAZO,
  `Podés acercar la prenda al local o pedir el [retiro a domicilio](${DELIVERY.href}), que llega a ${DELIVERY.areas.length} barrios de ${SITE.city} y se coordina por WhatsApp.`,
];

/** Las tres líneas de una página de zona. En el barrio del local cambia la primera. */
export const zoneFactLines = (zone: { name: string; shortName: string; hasLocal?: boolean }) =>
  [
    zone.hasLocal
      ? `**Tintorería y lavandería en ${zone.name}, ${SITE.city}.** El local está en ${SITE.address.street}, en el mismo barrio, y además retiramos y entregamos a domicilio.`
      : `**Retiramos y entregamos en ${zone.name}, ${SITE.city}.** Las prendas se limpian en nuestro local de ${WHERE}.`,
    PLAZO,
    `Para pedirlo, mandanos tu dirección de ${zone.shortName} por WhatsApp y coordinamos día y horario. Si preferís, acercá las prendas al local.`,
  ];
