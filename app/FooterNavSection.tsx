'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * Columna de enlaces del footer: acordeón en el teléfono, columna abierta en escritorio.
 *
 * Los enlaces están siempre en el HTML (un <details> cerrado igual se rastrea), así que
 * el acordeón es solo para que el footer no mida cuatro pantallas en un celular.
 */
export function FooterNavSection({ title, children }: { title: string; children: ReactNode }) {
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 860px)');
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <details className="footer-acc" open={desktop || undefined}>
      <summary>
        <h2 className="footer-h">{title}</h2>
        <span className="footer-acc-plus" aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}
