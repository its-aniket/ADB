'use client';

import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import FaqSection from '../sections/FaqSection';
import ServicesHero from '../services/ServicesHero';
import DisciplineCards from '../services/DisciplineCards';
import ProcessTimeline from '../services/ProcessTimeline';
import WhySetu from '../services/WhySetu';
import Commitments from '../services/Commitments';
import { useScrollReveal } from '../useScrollReveal';
import { generalFaqs } from '@/constants/faqs';

export default function ServicesPage() {
  useScrollReveal(true);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <ServicesHero />
        <DisciplineCards />
        <ProcessTimeline />
        <WhySetu />
        <Commitments />
        <FaqSection faqs={generalFaqs} />
      </main>
      <SiteFooter />
    </>
  );
}
