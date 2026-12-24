import type { Faq } from '@/constants/faqs';
import styles from './FaqSection.module.css';

type FaqSectionProps = {
  faqs: Faq[];
  title?: string;
  eyebrow?: string;
};

export default function FaqSection({
  faqs,
  title = 'Questions, answered.',
  eyebrow = 'COMMON QUESTIONS',
}: FaqSectionProps) {
  const words = title.split(' ');
  const accent = words.pop();

  return (
    <section className={`section-wrap ${styles.section}`} aria-labelledby="faq-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="faq-heading">{words.join(' ')} <em>{accent}</em></h2>
        </div>
      </div>
      <div className={styles.questions}>
        {faqs.map(faq => (
          <details key={faq.question} className={styles.question}>
            <summary>
              <h3>{faq.question}<span className={styles.marker} aria-hidden="true" /></h3>
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
