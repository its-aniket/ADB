'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';

export function useScrollReveal(enabled: boolean = true, refreshKey?: unknown) {
  const reduceMotion = useReducedMotion();
  const revealedElements = useRef(new WeakSet<Element>());

  useEffect(() => {
    if (!enabled || reduceMotion || typeof window.IntersectionObserver !== 'function') return;
    const elements = document.querySelectorAll<HTMLElement>(
      '.section-heading > :not([data-faq-reveal]), .team h2, .team-intro, .team-grid h3, .team-grid p, .quality-note > *, .client-note',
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
    if (!enabled || reduceMotion || typeof window.IntersectionObserver !== 'function') return;
    const lines = document.querySelectorAll<HTMLElement>('.filters, .team-grid > div, .text-link');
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

// Observe the actual reveal targets, allowing a group (such as the FAQ) to enter together.
function observeRevealGroups(
  groups: HTMLElement[][],
  onReveal: (group: HTMLElement[], immediate: boolean) => void,
) {
  const pending = new Map<HTMLElement, HTMLElement[]>();
  groups.forEach(group => group.forEach(element => pending.set(element, group)));

  const reveal = (element: HTMLElement, immediate = false) => {
    const group = pending.get(element);
    if (!group) return;
    group.forEach(target => {
      pending.delete(target);
      observer.unobserve(target);
    });
    onReveal(group, immediate);
  };

  // IntersectionObserver's percentage margins resolve against the root width.
  const viewportInset = () => Math.round(window.innerHeight * 0.18);
  const createObserver = () => new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target as HTMLElement);
    });
  }, { rootMargin: `0px 0px -${viewportInset()}px 0px`, threshold: 0 });

  let observer = createObserver();
  pending.forEach((_, element) => observer.observe(element));

  // Targets close to the document end may never cross the inset observer boundary.
  const revealNearEnd = () => {
    const root = document.scrollingElement;
    if (!pending.size || !root || root.scrollHeight - root.scrollTop - root.clientHeight > viewportInset()) return;
    pending.forEach((_, element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) reveal(element);
    });
  };

  const onResize = () => {
    if (!pending.size) return;
    observer.disconnect();
    observer = createObserver();
    pending.forEach((_, element) => observer.observe(element));
    revealNearEnd();
  };

  let lastHash: string | undefined;
  const revealHash = () => {
    if (!pending.size || window.location.hash === lastHash) return;
    lastHash = window.location.hash;
    const target = document.getElementById(lastHash.slice(1));
    if (!target) return;
    pending.forEach((_, element) => {
      if (target.contains(element)) reveal(element, true);
    });
  };

  const onScroll = () => {
    // Client-side router navigation can update the hash without a hashchange event.
    revealHash();
    revealNearEnd();
  };

  const revealFocused = (event: FocusEvent) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    pending.forEach((_, element) => {
      if (element.contains(target)) reveal(element, true);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('hashchange', revealHash);
  document.addEventListener('focusin', revealFocused);
  onScroll();

  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('hashchange', revealHash);
    document.removeEventListener('focusin', revealFocused);
  };
}

export function useFaqScrollReveal(sectionRef: RefObject<HTMLElement | null>) {
  const reduceMotion = useReducedMotion();
  const revealedElements = useRef(new WeakSet<Element>());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduceMotion || typeof window.IntersectionObserver !== 'function') return;

    const elements = Array.from(section.querySelectorAll<HTMLElement>('[data-faq-reveal]'));
    const first = elements[0];
    if (!first || revealedElements.current.has(first)) return;
    if (first.getBoundingClientRect().top < window.innerHeight) {
      revealedElements.current.add(first);
      return;
    }

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${index * 70}ms`);
      element.classList.add('reveal-ready');
    });

    const disconnect = observeRevealGroups([elements], (group, immediate) => {
      revealedElements.current.add(first);
      group.forEach(element => {
        if (immediate) element.classList.remove('reveal-ready');
        else element.classList.add('is-revealed');
      });
    });

    return () => {
      disconnect();
      elements.forEach(element => {
        element.classList.remove('reveal-ready', 'is-revealed');
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, [reduceMotion, sectionRef]);
}

export function useServiceScrollReveal(mainRef: RefObject<HTMLElement | null>) {
  const reduceMotion = useReducedMotion();
  const revealedElements = useRef(new WeakSet<Element>());

  useEffect(() => {
    const main = mainRef.current;
    if (!main || reduceMotion || typeof window.IntersectionObserver !== 'function') return;

    const elements = Array.from(main.querySelectorAll<HTMLElement>('[data-service-reveal]'));
    const pending = elements.filter(element => {
      if (element.getBoundingClientRect().top < window.innerHeight) revealedElements.current.add(element);
      return !revealedElements.current.has(element);
    });
    if (!pending.length) return;

    pending.forEach(element => {
      const image = element.dataset.serviceReveal === 'image';
      element.style.setProperty(image ? '--entrance-delay' : '--reveal-delay', `${element.dataset.serviceDelay ?? 0}ms`);
      element.classList.add(image ? 'media-ready' : 'reveal-ready');
    });

    const disconnect = observeRevealGroups(pending.map(element => [element]), ([element], immediate) => {
      revealedElements.current.add(element);
      if (immediate) element.classList.remove('reveal-ready', 'media-ready');
      else element.classList.add(element.dataset.serviceReveal === 'image' ? 'motion-visible' : 'is-revealed');
    });

    return () => {
      disconnect();
      pending.forEach(element => {
        element.classList.remove('reveal-ready', 'is-revealed', 'media-ready', 'motion-visible');
        element.style.removeProperty('--reveal-delay');
        element.style.removeProperty('--entrance-delay');
      });
    };
  }, [mainRef, reduceMotion]);
}
