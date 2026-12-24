'use client';

import { useEffect, useRef, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { servicePath } from '@/constants/servicePages';
import { serviceGroups, type ServiceGroupId } from '@/constants/services';
import styles from './services.module.css';

type ServiceExplorerProps = {
  activeGroupId: ServiceGroupId;
  openServices: ReadonlySet<string>;
  onSelectTab: (groupId: ServiceGroupId) => void;
  onToggleService: (serviceNumber: string) => void;
  sectionRef: React.RefObject<HTMLElement | null>;
  tabRefs: React.MutableRefObject<Partial<Record<ServiceGroupId, HTMLButtonElement | null>>>;
};

export default function ServiceExplorer({
  activeGroupId,
  openServices,
  onSelectTab,
  onToggleService,
  sectionRef,
  tabRefs,
}: ServiceExplorerProps) {
  const tabListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tabList = tabListRef.current;
    const activeTab = tabRefs.current[activeGroupId];
    if (!tabList || !activeTab) return;
    if (tabList.scrollWidth <= tabList.clientWidth) return;

    const targetLeft =
      activeTab.offsetLeft - tabList.clientWidth / 2 + activeTab.clientWidth / 2;
    tabList.scrollTo({ left: Math.max(0, targetLeft), behavior: 'auto' });
  }, [activeGroupId, tabRefs]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % serviceGroups.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + serviceGroups.length) % serviceGroups.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = serviceGroups.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextGroup = serviceGroups[nextIndex];
    onSelectTab(nextGroup.id);
    tabRefs.current[nextGroup.id]?.focus();
  };

  return (
    <section
      id="expertise"
      ref={sectionRef}
      tabIndex={-1}
      className={`expertise section-wrap ${styles.explorerSection}`}
      aria-labelledby="expertise-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">SERVICES IN DETAIL</p>
          <h2 id="expertise-title">
            Everything we do, <em>in order.</em>
          </h2>
        </div>
      </div>

      <div className={styles.tabBarSticky}>
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Service disciplines"
          className={styles.tabList}
        >
          {serviceGroups.map((group, index) => {
            const isActive = group.id === activeGroupId;
            return (
              <button
                key={group.id}
                ref={element => {
                  tabRefs.current[group.id] = element;
                }}
                type="button"
                role="tab"
                id={`tab-${group.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${group.id}`}
                tabIndex={isActive ? 0 : -1}
                className={styles.tabButton}
                onClick={() => onSelectTab(group.id)}
                onKeyDown={event => handleTabKeyDown(event, index)}
              >
                <span className={styles.tabLetter}>{group.letter}</span>
                <span className={styles.tabTitle}>{group.shortTitle}</span>
                <span className={styles.tabCount}>
                  {String(group.services.length).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {serviceGroups.map(group => {
        const isActive = group.id === activeGroupId;
        return (
          <div
            key={group.id}
            id={`panel-${group.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${group.id}`}
            hidden={!isActive}
            tabIndex={isActive ? 0 : undefined}
            className={isActive ? styles.tabPanelActive : styles.tabPanelHidden}
          >
            <div className={styles.panelLayout}>
              <div className={styles.panelOverview}>
                <div className={styles.imageFrame4x3}>
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(max-width: 900px) 88vw, 35vw"
                    className={styles.coverImage}
                  />
                </div>
                <h3 className={styles.panelGroupTitle}>
                  <span className={styles.panelGroupLetter}>{group.letter}</span>
                  <span>{group.title}</span>
                </h3>
                <p className={styles.panelGroupIntro}>{group.intro}</p>

                <p className={`eyebrow ${styles.deliverablesLabel}`}>KEY DELIVERABLES</p>
                <ul className={styles.deliverablesList}>
                  {group.deliverables.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={servicePath(group.id)} className={`text-link ${styles.detailLink}`}>
                  {group.title} in detail <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className={styles.servicesGrid}>
                {group.services.map(service => {
                  const isOpen = openServices.has(service.number);
                  const triggerId = `service-trigger-${service.number}`;
                  const detailsId = `service-panel-${service.number}`;

                  return (
                    <article
                      key={service.number}
                      id={`service-card-${service.number}`}
                      className={styles.serviceCard}
                    >
                      <span className={styles.serviceNumber}>{service.number}</span>
                      <h4 className={styles.serviceTitle}>{service.title}</h4>
                      <p className={styles.serviceSummary}>{service.summary}</p>

                      <button
                        type="button"
                        id={triggerId}
                        className={styles.serviceToggle}
                        aria-expanded={isOpen}
                        aria-controls={detailsId}
                        onClick={() => onToggleService(service.number)}
                      >
                        <span>{"What's included"}</span>
                        {isOpen ? (
                          <Minus size={16} aria-hidden="true" />
                        ) : (
                          <Plus size={16} aria-hidden="true" />
                        )}
                      </button>

                      <div
                        id={detailsId}
                        role="region"
                        aria-labelledby={triggerId}
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                        className={styles.serviceDetails}
                      >
                        <div className={styles.serviceDetailsInner}>
                          <dl className={styles.servicePoints}>
                            {service.points.map(point => (
                              <div key={point.label} className={styles.servicePoint}>
                                <dt>{point.label}</dt>
                                <dd>{point.text}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
