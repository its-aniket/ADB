'use client';

import type { MouseEvent } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import {
  serviceGroups,
  servicesIntro,
  type ServiceGroupId,
} from '@/constants/services';
import styles from './services.module.css';

const heroFacts = [
  { value: '16', label: 'Services' },
  { value: '4', label: 'Disciplines' },
  { value: '1', label: 'Accountable team' },
  { value: 'A to Z', label: 'Concept to handover' },
] as const;

type ServicesHeroProps = {
  onSelectDiscipline: (groupId: ServiceGroupId, moveFocus?: boolean) => void;
};

export default function ServicesHero({ onSelectDiscipline }: ServicesHeroProps) {
  const handleJump = (event: MouseEvent<HTMLAnchorElement>, groupId: ServiceGroupId) => {
    event.preventDefault();
    onSelectDiscipline(groupId, event.detail === 0);
  };

  return (
    <section className={`section-wrap ${styles.heroSection}`} aria-labelledby="services-hero-title">
      <p className="eyebrow">OUR EXPERTISE</p>
      <h1 id="services-hero-title" className={styles.heroTitle}>
        Your vision.<br />
        <em>Our attention.</em>
      </h1>
      <p className={styles.heroIntro}>{servicesIntro}</p>

      <ul className={styles.factsRow}>
        {heroFacts.map(fact => (
          <li key={fact.label} className={styles.factItem}>
            <span className={styles.factValue}>{fact.value}</span>
            <span className={styles.factLabel}>{fact.label}</span>
          </li>
        ))}
      </ul>

      <nav className={styles.jumpNav} aria-label="Jump to discipline">
        {serviceGroups.map(group => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className={styles.jumpLink}
            onClick={event => handleJump(event, group.id)}
          >
            <span className={styles.jumpLetter}>{group.letter}</span>
            <span className={styles.jumpTitle}>{group.shortTitle}</span>
            <ArrowUpRight size={15} className={styles.jumpArrow} aria-hidden="true" />
          </a>
        ))}
      </nav>

      <div className={`${styles.imageFrame16x9} ${styles.heroImageWrap}`}>
        <Image
          src="/images/services/services-hero.webp"
          alt="Pencil and watercolour drawing of a building moving from first sketch to finished, occupied space"
          fill
          priority
          sizes="(max-width: 700px) 88vw, 91vw"
          className={styles.coverImage}
        />
      </div>
    </section>
  );
}
