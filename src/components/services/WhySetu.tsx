import Image from 'next/image';
import { Compass, Layers, PenTool, Ruler, Sun, Users } from 'lucide-react';
import { whySetu } from '@/constants/services';
import styles from './services.module.css';

const pointIcons = [Compass, PenTool, Layers, Users, Ruler, Sun];

export default function WhySetu() {
  const titleParts = whySetu.title.split(/(different)/i);

  return (
    <section className={`section-wrap ${styles.whySection}`} aria-labelledby="why-setu-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WHY SETU</p>
          <h2 id="why-setu-title">
            {titleParts.map((part, index) =>
              part.toLowerCase() === 'different' ? <em key={index}>{part}</em> : part,
            )}
          </h2>
        </div>
        <p className={styles.whyLead}>{whySetu.summary}</p>
      </div>

      <figure className={styles.whyFigure}>
        <div className={styles.imageFrame16x9}>
          <Image
            src="/images/services/why-setu.webp"
            alt="Watercolour drawing of a bridge connecting a design sketch to a finished building"
            fill
            sizes="(max-width: 700px) 88vw, 91vw"
            className={styles.coverImage}
          />
        </div>
        <figcaption className={styles.whyCaption}>
          Setu means bridge. We connect design intent with on-site reality.
        </figcaption>
      </figure>

      <ul className={styles.whyGrid}>
        {whySetu.points.map((point, index) => {
          const Icon = pointIcons[index % pointIcons.length];
          return (
            <li key={point.label} className={styles.whyCard}>
              <Icon size={22} strokeWidth={1.5} className={styles.whyIcon} aria-hidden="true" />
              <h3 className={styles.whyPointTitle}>{point.label}</h3>
              <p className={styles.whyPointText}>{point.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
