'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import type { Faq } from '@/constants/faqs';
import { useFaqScrollReveal } from '../useScrollReveal';
import styles from './FaqSection.module.css';

type FaqSectionProps = {
  faqs: Faq[];
  title?: string;
  eyebrow?: string;
};

function FaqItem({ faq }: { faq: Faq }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      if (motion.matches) animationRef.current?.finish();
    };
    motion.addEventListener('change', onChange);
    return () => {
      motion.removeEventListener('change', onChange);
      animationRef.current?.cancel();
    };
  }, []);

  const toggle = (event: MouseEvent<HTMLElement>) => {
    const details = detailsRef.current;
    const answer = answerRef.current;
    if (!details || !answer) return;

    const opening = !details.open || details.hasAttribute('data-closing');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !answer.animate) {
      if (!animationRef.current) return;
      event.preventDefault();
      animationRef.current.cancel();
      animationRef.current = null;
      details.open = opening;
      details.removeAttribute('data-closing');
      return;
    }

    event.preventDefault();
    // Capture the current frame before cancelling an interrupted animation.
    const height = details.open ? answer.getBoundingClientRect().height : 0;
    const opacity = details.open ? getComputedStyle(answer).opacity : '0';
    animationRef.current?.cancel();

    details.open = true;
    details.toggleAttribute('data-closing', !opening);
    const targetHeight = opening ? answer.getBoundingClientRect().height : 0;
    const animation = answer.animate([
      { height: `${height}px`, opacity },
      { height: `${targetHeight}px`, opacity: opening ? 1 : 0 },
    ], { duration: 350, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
    animationRef.current = animation;
    animation.onfinish = () => {
      if (animationRef.current !== animation) return;
      details.open = opening;
      details.removeAttribute('data-closing');
      animation.cancel();
      animationRef.current = null;
    };
  };

  return (
    <details ref={detailsRef} className={styles.question} data-faq-reveal>
      <summary onClick={toggle}>
        <h3>{faq.question}<span className={styles.marker} aria-hidden="true" /></h3>
      </summary>
      <div ref={answerRef} className={styles.answer}>
        <p>{faq.answer}</p>
      </div>
    </details>
  );
}

export default function FaqSection({
  faqs,
  title = 'Questions, answered.',
  eyebrow = 'COMMON QUESTIONS',
}: FaqSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useFaqScrollReveal(sectionRef);
  const words = title.split(' ');
  const accent = words.pop();

  return (
    <section ref={sectionRef} className={`section-wrap ${styles.section}`} aria-labelledby="faq-heading">
      <div className="section-heading">
        <div data-faq-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="faq-heading">{words.join(' ')} <em>{accent}</em></h2>
        </div>
      </div>
      <div className={styles.questions}>
        {faqs.map(faq => (
          <FaqItem key={faq.question} faq={faq} />
        ))}
      </div>
    </section>
  );
}
