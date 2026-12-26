'use client';

import { useRef, type ReactNode } from 'react';
import { useServiceScrollReveal } from './useScrollReveal';

export default function ServicePageReveal({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useServiceScrollReveal(mainRef);

  return <main id="main" ref={mainRef}>{children}</main>;
}
