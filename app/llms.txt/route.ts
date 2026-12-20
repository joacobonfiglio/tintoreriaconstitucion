import { GUIDES } from '../guias/content';
import { ZONES } from '../zonas/content';
import { stripInline } from '../inline';
import { DELIVERY, FAQ, SERVICES, SITE, absoluteUrl, factRows } from '../site';

export const dynamic = 'force-static';

// Resumen en texto plano para asistentes de IA (llmstxt.org).
export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description}

- Ciudad: ${SITE.city}, ${SITE.region}, Argentina
- Barrio: ${SITE.address.neighborhood}
- Dirección: ${SITE.address.street}${SITE.address.postalCode ? ` (CP ${SITE.address.postalCode})` : ''}
- WhatsApp: +${SITE.whatsapp}
${SITE.hours.length ? `- Horario: ${SITE.hours.map((h) => `${h.label} ${h.opens}–${h.closes}`).join('; ')}\n` : ''}${SITE.geo ? `- Coordenadas: ${SITE.geo.lat}, ${SITE.geo.lng}\n` : ''}- Web: ${SITE.url}

## En resumen

${factRows().map((f) => `- ${f.label}: ${stripInline(f.value)}`).join('\n')}

## Servicios

${SERVICES.map((s) => `- [${s.name}](${absoluteUrl(`/servicios/${s.slug}`)}): ${s.short}`).join('\n')}

## Retiro y entrega a domicilio

${DELIVERY.short} ${DELIVERY.zones} Más información: ${absoluteUrl(DELIVERY.href)}

${DELIVERY.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join('\n')}

## Zonas de retiro y entrega

${ZONES.map((z) => `- [${z.name}](${absoluteUrl(`/zonas/${z.slug}`)}): ${z.lead}`).join('\n')}

## Empresas y alojamientos

Blanquería, mantelería y uniformes para hoteles, alquileres temporarios, restaurantes y consultorios,
con retiro programado y facturación mensual: ${absoluteUrl('/empresas')}

## Abonos mensuales

Abonos de camisas, trajes y pantalones para quien usa la misma ropa de trabajo todas las
semanas. Se arman según el caso: ${absoluteUrl('/abonos')}

## Guías y consejos

${GUIDES.map((g) => `- [${g.title}](${absoluteUrl(`/guias/${g.slug}`)}): ${g.excerpt}`).join('\n')}

## Preguntas frecuentes

${FAQ.map((f) => `### ${f.q}\n${stripInline(f.a)}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
