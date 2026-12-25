import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { servicePath } from '@/constants/servicePages';
import { serviceGroups, servicesIntro } from '@/constants/services';
import styles from './services.module.css';

const heroFacts = [
  { value: '16', label: 'Services' },
  { value: '4', label: 'Disciplines' },
  { value: '1', label: 'Accountable team' },
  { value: 'A to Z', label: 'Concept to handover' },
] as const;

export default function ServicesHero() {
  return (
    <section className={`section-wrap ${styles.heroSection}`} aria-labelledby="services-hero-title">
      <div className={styles.heroStage}>
        <h1 id="services-hero-title" className={styles.heroTitle}>
          Your vision.<br />
          <em>Our attention.</em>
        </h1>
        <p className={styles.heroIntro}>{servicesIntro}</p>

        <nav className={styles.jumpNav} aria-label="Service pages">
          {serviceGroups.map(group => (
            <Link
              key={group.id}
              href={servicePath(group.id)}
              className={styles.jumpLink}
            >
              <span className={styles.jumpLetter}>{group.letter}</span>
              <span className={styles.jumpTitle}>{group.shortTitle}</span>
              <ArrowUpRight size={15} className={styles.jumpArrow} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <Image
          src="/images/services/services-hero-paper.webp"
          alt="Pencil and watercolour drawing of a building moving from first sketch to finished, occupied space"
          width={1800}
          height={1013}
          priority
          sizes="(max-width: 700px) 135vw, (max-width: 1200px) 100vw, clamp(62vw, calc((100svh - 230px) * 1.777), 78vw)"
          className={styles.heroImage}
        />
      </div>

      <ul className={styles.factsRow}>
        {heroFacts.map(fact => (
          <li key={fact.label} className={styles.factItem}>
            <span className={styles.factValue}>{fact.value}</span>
            <span className={styles.factLabel}>{fact.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
