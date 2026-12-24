'use client';

import type { ReactNode } from 'react';
import { processStages, serviceGroups } from '@/constants/services';
import styles from './services.module.css';

const serviceMetaByNumber = new Map<string, { title: string; groupShortTitle: string }>(
  serviceGroups.flatMap(group =>
    group.services.map(service => [
      service.number,
      { title: service.title, groupShortTitle: group.shortTitle },
    ]),
  ),
);

const stageIcons: Record<string, ReactNode> = {
  '01': (
    <>
      <path d="M6 38V12l16-6 14 5v10" />
      <path d="M6 26l14-5M14 38V18" />
      <circle cx="29" cy="27" r="8" />
      <path d="M35 33l7 7" />
    </>
  ),
  '02': (
    <>
      <path d="M8 38h26M8 38c4-10 10-14 16-14" />
      <path d="M19 31l16-19 5 4-16 19-6 2 1-6Z" />
      <path d="M31 16l5 4" />
    </>
  ),
  '03': (
    <>
      <path d="M8 8h24l8 8v24H8V8Z" />
      <path d="M32 8v8h8M14 20h10M14 26h8" />
      <circle cx="29" cy="30" r="6" />
      <path d="M26.5 30l1.8 1.8 3.2-3.6" />
    </>
  ),
  '04': (
    <>
      <path d="M8 16l16-8 16 8-16 8-16-8Z" />
      <path d="M8 24l16 8 16-8" />
      <path d="M8 32l16 8 16-8" />
    </>
  ),
  '05': (
    <>
      <path d="M8 42V24h18v18M13 30h8M13 36h8M8 42h34" />
      <path d="M30 42V10h12M30 10l-12 6h22M30 16l-6-6M36 16v7" />
    </>
  ),
  '06': (
    <>
      <circle cx="15" cy="24" r="7" />
      <circle cx="15" cy="24" r="2.5" />
      <path d="M22 24h19M35 24v6M40 24v4" />
    </>
  ),
};

type ProcessTimelineProps = {
  onSelectService: (serviceNumber: string, moveFocus?: boolean) => void;
};

export default function ProcessTimeline({ onSelectService }: ProcessTimelineProps) {
  return (
    <section className={`section-wrap ${styles.processSection}`} aria-labelledby="process-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">HOW WE WORK</p>
          <h2 id="process-title">
            From first sketch <em>to final handover.</em>
          </h2>
        </div>
      </div>

      <ol className={styles.timeline}>
        {processStages.map(stage => (
          <li key={stage.number} className={styles.stageItem}>
            <span className={styles.stageNumber}>{stage.number}</span>
            <div className={styles.stageTrack} aria-hidden="true">
              <span className={styles.stageDot} />
              <span className={styles.stageLine} />
            </div>
            <svg
              viewBox="0 0 48 48"
              width={48}
              height={48}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.stageIcon}
              aria-hidden="true"
            >
              {stageIcons[stage.number]}
            </svg>
            <h3 className={styles.stageTitle}>{stage.title}</h3>
            <p className={styles.stageText}>{stage.text}</p>
            <div className={styles.stageChips}>
              {stage.services.map(serviceNumber => {
                const meta = serviceMetaByNumber.get(serviceNumber);
                return (
                  <button
                    key={serviceNumber}
                    type="button"
                    className={styles.stageChip}
                    title={meta ? `${serviceNumber} — ${meta.title}` : serviceNumber}
                    aria-label={
                      meta
                        ? `Open service ${serviceNumber}: ${meta.title} in ${meta.groupShortTitle}`
                        : `Open service ${serviceNumber}`
                    }
                    onClick={event => onSelectService(serviceNumber, event.detail === 0)}
                  >
                    {serviceNumber}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
