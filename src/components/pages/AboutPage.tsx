'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import TeamSection from '../sections/TeamSection';
import ClientsSection from '../sections/ClientsSection';
import { useScrollReveal } from '../useScrollReveal';

export default function AboutPage() {
  useScrollReveal(true);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="about-studio" aria-labelledby="about-studio-heading">
          <div className="about-studio-copy">
            <p className="eyebrow">THE STUDIO</p>
            <h1 id="about-studio-heading" className="heading-h2">
              A space should feel effortless.<br /><em>Getting there takes care.</em>
            </h1>
            <p className="about-studio-body">
              SETU Design Concepts brings architecture, interior design and project management consultancy together in one studio. Every design begins with the site, its climate, daylight and the people who use it.
            </p>
            <p className="about-studio-body">
              From the first idea and site study to coordinated drawings, tendering and quality checks, one accountable team carries the project through execution, testing and commissioning to final handover.
            </p>
            <Link href="/contact-us" className="text-link">
              Meet your project partners <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="about-studio-image">
            <Image
              src="/scenes/office-photo.webp"
              fill
              sizes="(max-width: 700px) 100vw, 48vw"
              alt="Completed office lounge with illuminated arches, yellow sofas and a timber floor"
              priority
            />
          </div>
        </section>
        <TeamSection />
        <ClientsSection />
      </main>
      <SiteFooter />
    </>
  );
}
