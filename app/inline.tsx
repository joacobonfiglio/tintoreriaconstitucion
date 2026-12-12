import type { ReactNode } from 'react';

/**
 * Marcas en línea para los textos del contenido (guías, FAQ de servicios y de zonas):
 *   **negrita**        → <strong>
 *   [texto](/ruta)     → enlace interno
 *
 * Es a propósito el mínimo necesario para enlazar dentro de un párrafo, sin meter
 * un parser de Markdown entero. Un enlace en el cuerpo del texto pesa más que uno
 * en un bloque del pie, y varias respuestas de FAQ tienen que mandar a /zonas.
 *
 * Ojo: el JSON-LD lleva texto plano. Donde un texto con marcas vaya a un schema,
 * pasalo antes por stripInline().
 */
const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;

export function inline(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    if (m[1] !== undefined) out.push(<strong key={at}>{m[1]}</strong>);
    else
      out.push(
        <a key={at} href={m[3]}>
          {m[2]}
        </a>,
      );
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length ? out : text;
}

/** Saca las marcas y deja el texto plano, para el JSON-LD y para contar palabras. */
export const stripInline = (s: string) =>
  s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
