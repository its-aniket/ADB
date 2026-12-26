'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import TeamSection from '../sections/TeamSection';
import ClientsSection from '../sections/ClientsSection';
import FaqSection from '../sections/FaqSection';
import { aboutFaqs } from '@/constants/faqs';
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
            <p className="about-studio-body">
              The studio works from Kothrud, Pune, Maharashtra, with clients across India.
            </p>
            <a href="#team" className="text-link">
              Meet your project partners <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="about-studio-image">
            <Image
              src="/scenes/cafe-photo.webp"
              fill
              sizes="(max-width: 700px) 100vw, 48vw"
              alt="Completed workplace cafe with yellow booth seating, blue chairs, woven pendant lamps and patterned floor tiles"
              priority
            />
          </div>
        </section>
        <TeamSection />
        <ClientsSection />
        <FaqSection faqs={aboutFaqs} />
      </main>
      <SiteFooter />
    </>
  );
}
