'use client';

import { useState } from 'react';
import images from './images.json';
import { Icon } from './Icon';
import { Img } from './Img';
import { SITE } from './site';
import { TrackedLink } from './TrackedLink';

/**
 * Mapa del footer en versión liviana. El iframe de Google Maps pesa y empeora el LCP y
 * el INP, así que no se carga de entrada: primero va una imagen estática (o, mientras no
 * exista, un bloque de marca con el pin) y el iframe recién aparece cuando la persona
 * toca el mapa.
 *
 * Ni el mapa ni el botón de ruta apuntan a la ficha de Google por su ID: el Perfil de
 * Google lo administra todavía la ex franquiciante y mostraría el nombre anterior. Van
 * por dirección (ver SITE.mapsUrl y SITE.directionsUrl en app/site.ts).
 *
 * Para poner una captura real del mapa: dejá el JPG como `mapa.jpg` en assets/fotos/ y
 * corré `npm run images`. Este componente la toma sola, en AVIF + WebP y con lazy.
 */
const MAP_IMAGE = 'mapa';
const hasMapImage = MAP_IMAGE in images;

const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(`${SITE.address.street}, ${SITE.city}`)}&output=embed`;

export function FooterMap() {
  const [shown, setShown] = useState(false);

  return (
    <div className="footer-map">
      {shown ? (
        <iframe
          className="footer-map-frame"
          src={EMBED}
          title={`Mapa de ${SITE.name} en ${SITE.address.street}, ${SITE.city}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" className="footer-map-preview" onClick={() => setShown(true)}>
          {hasMapImage ? (
            <Img name={MAP_IMAGE} alt="" sizes="(min-width: 900px) 420px, 100vw" />
          ) : (
            <span className="footer-map-grid" aria-hidden="true" />
          )}
          <span className="footer-map-pin" aria-hidden="true">
            <Icon name="pin" strokeWidth={2} />
          </span>
          <span className="footer-map-label">
            Ver el mapa de {SITE.address.street}
          </span>
        </button>
      )}
      <TrackedLink
        href={SITE.mapsUrl}
        target="_blank"
        rel="noopener"
        className="btn btn-ghost btn-sm footer-map-link"
        event="map_click"
        params={{ placement: 'footer_mapa' }}
      >
        <Icon name="pin" /> Ver en Google Maps
      </TrackedLink>
    </div>
  );
}
