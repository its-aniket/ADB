'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SetuMark } from './Logo';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

let introPlayed = false;

export default function BrandIntro({ onReveal, onComplete }: { onReveal: () => void; onComplete: () => void }) {
  const [visible, setVisible] = useState(() => !introPlayed);
  const overlay = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const finish = useRef<() => void>(() => {});

  useIsomorphicLayoutEffect(() => {
    if (introPlayed || window.location.hash !== '') {
      introPlayed = true;
      setVisible(false);
      onComplete();
      return;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) { setVisible(false); onComplete(); return; }
    const target = document.querySelector<HTMLElement>('.site-header .setu-logo');
    if (!target || !mark.current || !overlay.current) { setVisible(false); onComplete(); return; }
    const previousOverflow = document.body.style.overflow;
    const content = Array.from(document.querySelectorAll<HTMLElement>('.site-header, #main, footer'));
    const previousInert = content.map(element => element.inert);
    content.forEach(element => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('setu-intro-active');
    const animations: Animation[] = [];
    let ended = false;
    const restore = () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.classList.remove('setu-intro-active');
      content.forEach((element, index) => { element.inert = previousInert[index]; });
    };
    const complete = () => {
      if (ended) return;
      ended = true;
      introPlayed = true;
      restore();
      setVisible(false);
      onComplete();
    };
    finish.current = complete;
    const timer = window.setTimeout(() => {
      if (ended || !mark.current || !overlay.current) return;
      const start = mark.current.getBoundingClientRect();
      const destination = target.getBoundingClientRect();
      const x = destination.left + destination.width / 2 - start.left - start.width / 2;
      const y = destination.top + destination.height / 2 - start.top - start.height / 2;
      overlay.current.classList.add('is-docking');
      onReveal();
      const flight = mark.current.animate([
        { transform: 'translate(-50%, -50%) scale(1)' },
        { transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${destination.width / start.width})` },
      ], { duration: 1000, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });
      animations.push(flight);
      flight.onfinish = complete;
    }, 2100);
    const fallback = window.setTimeout(complete, 4200);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') complete(); };
    window.addEventListener('resize', complete);
    window.addEventListener('keydown', onKey);
    reducedMotion.addEventListener('change', complete);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
      animations.forEach(animation => animation.cancel());
      window.removeEventListener('resize', complete);
      window.removeEventListener('keydown', onKey);
      reducedMotion.removeEventListener('change', complete);
      restore();
    };
  }, [onReveal, onComplete]);

  if (!visible) return null;
  return <><noscript><style>{'.brand-intro{display:none}'}</style></noscript><div className="brand-intro" ref={overlay}>
    <div className="brand-intro-mark" ref={mark}><SetuMark/></div>
    <p className="brand-intro-tagline" role="status">Connecting ideas. Creating possibilities.</p>
    <button className="brand-intro-skip" onClick={() => finish.current()}>Skip intro <span aria-hidden="true">↗</span></button>
  </div></>;
}
