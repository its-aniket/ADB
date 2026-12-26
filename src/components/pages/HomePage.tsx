'use client';

import { useCallback, useEffect, useState } from 'react';
import BrandIntro from '../BrandIntro';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import FlowHero from '../flow/FlowHero';
import ServicesStrip from '../sections/ServicesStrip';
import WorkSection from '../sections/WorkSection';
import ClientsSection from '../sections/ClientsSection';
import FaqSection from '../sections/FaqSection';
import { homeFaqs } from '@/constants/faqs';
import { useScrollReveal } from '../useScrollReveal';

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [filter, setFilter] = useState('All');

  const revealHero = useCallback(() => setHeroReady(true), []);
  const finishIntro = useCallback(() => {
    setHeroReady(true);
    setIntroComplete(true);
  }, []);

  useScrollReveal(introComplete, filter);

  useEffect(() => {
    if (!introComplete) return;
    if (window.location.hash === '#work') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'instant' });
    }
  }, [introComplete]);

  return (
    <>
      <BrandIntro onReveal={revealHero} onComplete={finishIntro} />
      <SiteHeader />
      <main id="main" data-intro-ready={introComplete} data-hero-ready={heroReady}>
        <FlowHero ready={heroReady} />
        <ServicesStrip introComplete={introComplete} showExploreLink />
        <WorkSection onFilterChange={setFilter} />
        <ClientsSection />
        <FaqSection faqs={homeFaqs} />
      </main>
      <SiteFooter />
    </>
  );
}
