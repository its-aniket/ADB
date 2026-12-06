'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { serviceGroups } from '@/constants/services';
import styles from './Expertise.module.css';

export default function Expertise() {
  const groupsRef = useRef<HTMLDivElement>(null);
  const [openService, setOpenService] = useState<string | null>('01');
  const [activeGroup, setActiveGroup] = useState(serviceGroups[0].id);

  useEffect(() => {
    const groups = groupsRef.current?.querySelectorAll<HTMLElement>('[data-service-group]');
    if (!groups || !('IntersectionObserver' in window)) return;

    const mobile = window.matchMedia('(max-width: 900px)');
    let observer: IntersectionObserver | undefined;

    const observeGroups = () => {
      observer?.disconnect();
      // Track the group crossing a line just below the anchor's scroll offset.
      const top = mobile.matches ? 84 : 140;
      observer = new IntersectionObserver(entries => {
        const visibleGroup = entries.findLast(entry => entry.isIntersecting)?.target.id;
        const group = serviceGroups.find(({ id }) => visibleGroup === `group-${id}`);
        if (group) setActiveGroup(group.id);
      }, { rootMargin: `-${top}px 0px ${top + 1 - window.innerHeight}px 0px` });

      groups.forEach(group => observer?.observe(group));
    };

    observeGroups();
    window.addEventListener('resize', observeGroups);
    return () => {
      window.removeEventListener('resize', observeGroups);
      observer?.disconnect();
    };
  }, []);

  return (
    <section id="expertise" className={`expertise section-wrap ${styles.section}`} aria-labelledby="expertise-title">
      <div className="section-intro">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR EXPERTISE</p>
            <h2 id="expertise-title">Your vision.<br/><em>Our attention.</em></h2>
          </div>
          <p className={styles.intro}>Sixteen services across architecture, interiors, coordination and PMC. Take one, or the full design-to-delivery scope.</p>
        </div>
      </div>

      <div className={styles.layout}>
        <nav className={styles.index} aria-label="Service groups">
          {serviceGroups.map(group => (
            <a
              key={group.id}
              href={`#services-${group.id}`}
              aria-current={activeGroup === group.id ? 'location' : undefined}
              className={styles.indexLink}
            >
              <span className={styles.letter}>{group.letter}</span>
              <span className={styles.fullTitle}>{group.title}</span>
              <span className={styles.shortTitle}>{group.shortTitle}</span>
              <span className={styles.count}>{String(group.services.length).padStart(2, '0')}</span>
            </a>
          ))}
        </nav>

        <div ref={groupsRef} className={styles.groups}>
          {serviceGroups.map(group => (
            <div key={group.id} id={`group-${group.id}`} data-service-group className={styles.group}>
              <h3 id={`services-${group.id}`} className={styles.groupHeading} tabIndex={-1}>
                <span className={styles.letter}>{group.letter}</span>
                {group.title}
              </h3>
              {group.services.map(service => {
                const isOpen = openService === service.number;
                const triggerId = `service-trigger-${service.number}`;
                const panelId = `service-panel-${service.number}`;

                return (
                  <div key={service.number} className={styles.service}>
                    <h4 className={styles.serviceHeading}>
                      <button
                        type="button"
                        id={triggerId}
                        className={styles.trigger}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenService(previous => previous === service.number ? null : service.number)}
                      >
                        <span className={styles.number}>{service.number}</span>
                        <span className={styles.title}>
                          {service.title}
                          <small className={styles.summary}>{service.summary}</small>
                        </span>
                        <Plus className={styles.plus} size={24} aria-hidden="true" />
                      </button>
                    </h4>
                    <div
                      id={panelId}
                      className={styles.panel}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className={styles.panelInner}>
                        <dl className={styles.points}>
                          {service.points.map(point => (
                            <div key={point.label}>
                              <dt>{point.label}</dt>
                              <dd>{point.text}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="quality-note"><span>CONFIDENCE, DOCUMENTED.</span><p>Site reports. Quality checklists. Material inspections.<br/>Clear records that keep everyone on the same page.</p><ArrowUpRight size={32}/></div>
    </section>
  );
}
