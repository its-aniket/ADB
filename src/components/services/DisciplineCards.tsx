import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { serviceGroups } from '@/constants/services';
import { servicePages, servicePath } from '@/constants/servicePages';
import EnquireButton from '../EnquireButton';
import styles from './services.module.css';

export default function DisciplineCards() {
  return (
    <section className={`section-wrap ${styles.disciplinesSection}`} aria-labelledby="disciplines-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FOUR DISCIPLINES</p>
          <h2 id="disciplines-title">
            One studio. <em>Four ways in.</em>
          </h2>
        </div>
        <p className={styles.disciplinesLead}>
          Take one service, or combine them into a full design-to-delivery scope.
        </p>
      </div>

      <div className={styles.disciplinesGrid}>
        {serviceGroups.map(group => {
          const countLabel = `${String(group.services.length).padStart(2, '0')} services`;
          const page = servicePages.find(entry => entry.groupId === group.id);
          return (
            <article key={group.id} className={styles.disciplineCard}>
              <Link
                href={servicePath(group.id)}
                className={styles.disciplineLink}
              >
                <div className={styles.imageFrame4x3}>
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(max-width: 700px) 88vw, (max-width: 1099px) 44vw, 22vw"
                    className={styles.coverImage}
                  />
                </div>
                <div className={styles.disciplineBody}>
                  <span className={styles.disciplineLetter}>{group.letter}</span>
                  <h3 className={styles.disciplineTitle}>{group.title}</h3>
                  <p className={styles.disciplineIntro}>{group.intro}</p>
                  <div className={styles.disciplineFooter}>
                    <span>{countLabel}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </div>
                </div>
              </Link>
              {page && (
                <EnquireButton
                  service={page.navLabel}
                  label={page.enquireLabel}
                  className={styles.disciplineEnquire}
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
