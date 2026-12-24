'use client';

import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import ContactSection from '../sections/ContactSection';
import TeamSection from '../sections/TeamSection';
import { useScrollReveal } from '../useScrollReveal';

export default function ContactPage() {
  useScrollReveal(true);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <ContactSection showForm headingAs="h1" />
        <TeamSection />
      </main>
      <SiteFooter />
    </>
  );
}
