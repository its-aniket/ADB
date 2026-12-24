'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import ContactSection from '../sections/ContactSection';
import FaqSection from '../sections/FaqSection';
import ServicesHero from '../services/ServicesHero';
import DisciplineCards from '../services/DisciplineCards';
import ServiceExplorer from '../services/ServiceExplorer';
import ProcessTimeline from '../services/ProcessTimeline';
import WhySetu from '../services/WhySetu';
import Commitments from '../services/Commitments';
import { useScrollReveal } from '../useScrollReveal';
import { serviceGroups, type ServiceGroupId } from '@/constants/services';
import { generalFaqs } from '@/constants/faqs';

type ScrollRequest = {
  target: 'explorer' | 'service';
  groupId?: ServiceGroupId;
  serviceNumber?: string;
  moveFocus?: boolean;
  behavior: ScrollBehavior;
  nonce: number;
};

const validGroupIds = new Set<string>(serviceGroups.map(group => group.id));

function isServiceGroupId(value: string): value is ServiceGroupId {
  return validGroupIds.has(value);
}

function getPreferredScrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined') return 'auto';
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function replaceLocationHash(groupId: ServiceGroupId) {
  if (typeof window === 'undefined') return;
  const targetHash = `#${groupId}`;
  if (window.location.hash !== targetHash) {
    window.history.replaceState(null, '', targetHash);
  }
}

export default function ServicesPage() {
  useScrollReveal(true);

  const [activeGroupId, setActiveGroupId] = useState<ServiceGroupId>(serviceGroups[0].id);
  const [openServices, setOpenServices] = useState<Set<string>>(() => new Set());
  const [pendingScroll, setPendingScroll] = useState<ScrollRequest | null>(null);

  const explorerRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Partial<Record<ServiceGroupId, HTMLButtonElement | null>>>({});
  const nonceRef = useRef(0);

  useEffect(() => {
    const syncFromHash = (behavior: ScrollBehavior) => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (!isServiceGroupId(hashId)) return;
      setActiveGroupId(hashId);
      setPendingScroll({
        target: 'explorer',
        groupId: hashId,
        behavior,
        nonce: ++nonceRef.current,
      });
    };

    syncFromHash(getPreferredScrollBehavior());

    const handleHashChange = () => {
      syncFromHash(getPreferredScrollBehavior());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (!pendingScroll) return;

    const frame = window.requestAnimationFrame(() => {
      if (pendingScroll.target === 'explorer') {
        explorerRef.current?.scrollIntoView({
          behavior: pendingScroll.behavior,
          block: 'start',
        });
        if (pendingScroll.moveFocus && pendingScroll.groupId) {
          tabRefs.current[pendingScroll.groupId]?.focus({ preventScroll: true });
        }
      } else if (pendingScroll.target === 'service' && pendingScroll.serviceNumber) {
        const card = document.getElementById(`service-card-${pendingScroll.serviceNumber}`);
        card?.scrollIntoView({
          behavior: pendingScroll.behavior,
          block: 'start',
        });
        if (pendingScroll.moveFocus) {
          const trigger = document.getElementById(`service-trigger-${pendingScroll.serviceNumber}`);
          trigger?.focus({ preventScroll: true });
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [pendingScroll]);

  const handleSelectTab = useCallback((groupId: ServiceGroupId) => {
    setActiveGroupId(groupId);
    replaceLocationHash(groupId);
  }, []);

  const handleSelectDiscipline = useCallback((groupId: ServiceGroupId, moveFocus = false) => {
    setActiveGroupId(groupId);
    replaceLocationHash(groupId);
    setPendingScroll({
      target: 'explorer',
      groupId,
      moveFocus,
      behavior: getPreferredScrollBehavior(),
      nonce: ++nonceRef.current,
    });
  }, []);

  const handleToggleService = useCallback((serviceNumber: string) => {
    setOpenServices(previous => {
      const next = new Set(previous);
      if (next.has(serviceNumber)) {
        next.delete(serviceNumber);
      } else {
        next.add(serviceNumber);
      }
      return next;
    });
  }, []);

  const handleSelectService = useCallback((serviceNumber: string, moveFocus = false) => {
    const targetGroup = serviceGroups.find(group =>
      group.services.some(service => service.number === serviceNumber),
    );
    if (!targetGroup) return;

    setActiveGroupId(targetGroup.id);
    replaceLocationHash(targetGroup.id);
    setOpenServices(previous => {
      if (previous.has(serviceNumber)) return previous;
      const next = new Set(previous);
      next.add(serviceNumber);
      return next;
    });
    setPendingScroll({
      target: 'service',
      serviceNumber,
      moveFocus,
      behavior: getPreferredScrollBehavior(),
      nonce: ++nonceRef.current,
    });
  }, []);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <ServicesHero onSelectDiscipline={handleSelectDiscipline} />
        <DisciplineCards onSelectDiscipline={handleSelectDiscipline} />
        <ServiceExplorer
          activeGroupId={activeGroupId}
          openServices={openServices}
          onSelectTab={handleSelectTab}
          onToggleService={handleToggleService}
          sectionRef={explorerRef}
          tabRefs={tabRefs}
        />
        <ProcessTimeline onSelectService={handleSelectService} />
        <WhySetu />
        <Commitments />
        <FaqSection faqs={generalFaqs} />
        <ContactSection showForm={false} />
      </main>
      <SiteFooter />
    </>
  );
}
