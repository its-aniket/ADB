'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export function useScrollReveal(enabled: boolean = true, refreshKey?: unknown) {
  const reduceMotion = useReducedMotion();
  const revealedElements = useRef(new WeakSet<Element>());

  useEffect(() => {
    if (!enabled || reduceMotion || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll<HTMLElement>(
      '.section-heading > *, .team h2, .team-intro, .team-grid h3, .team-grid p, .contact-heading > *, .quality-note > *, .client-note, .enquiry-intro > *, .contact-bottom > p',
    );
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.style.setProperty('--reveal-delay', `${(index % 2) * 80}ms`);
      element.classList.add('reveal-ready');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => {
        element.classList.remove('reveal-ready', 'is-revealed');
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, [reduceMotion, enabled]);

  useEffect(() => {
    if (!enabled || reduceMotion || !('IntersectionObserver' in window)) return;
    const lines = document.querySelectorAll<HTMLElement>('.filters, .team-grid > div, .contact-bottom, .enquiry-layout, .text-link');
    const media = document.querySelectorAll<HTMLElement>('.work-image, .team-portrait, .client-logo');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          revealedElements.current.add(entry.target);
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    const observeEntrance = (element: HTMLElement) => {
      if (revealedElements.current.has(element)) element.classList.add('motion-visible');
      else observer.observe(element);
    };
    lines.forEach(element => {
      element.classList.add('draw-ready');
      observeEntrance(element);
    });
    media.forEach((element, index) => {
      element.style.setProperty('--entrance-delay', `${(index % 2) * 90}ms`);
      element.classList.add('media-ready');
      observeEntrance(element);
    });
    return () => {
      observer.disconnect();
      [...lines, ...media].forEach(element => {
        element.classList.remove('draw-ready', 'media-ready', 'motion-visible');
        element.style.removeProperty('--entrance-delay');
      });
    };
  }, [reduceMotion, refreshKey, enabled]);
}
