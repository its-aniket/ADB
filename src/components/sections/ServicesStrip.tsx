'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { servicePath } from '@/constants/servicePages';
import type { ServiceGroupId } from '@/constants/services';
import flowStyles from '../flow/FlowHero.module.css';

type ServiceItem = {
  id: ServiceGroupId;
  title: ReactNode;
  items: string[];
  path: string;
  delay: number;
};

const serviceItems: ServiceItem[] = [
  {
    id: 'architecture',
    title: 'Architectural',
    items: ['Concept', 'Planning', 'Design', 'Execution'],
    path: 'M7 42V15L25 5v37M19 42V25l22-12v29M13 42h21M19 28l13-7',
    delay: 0,
  },
  {
    id: 'interiors',
    title: 'Interior',
    items: ['Residential', 'Commercial', 'Turnkey'],
    path: 'M4 24 24 5l20 19v18H29V26h15M4 24v18h15',
    delay: 0.15,
  },
  {
    id: 'coordination',
    title: 'Coordination',
    items: ['HVAC', 'Electrical', 'Plumbing', 'Fire'],
    path: 'M5 32V20h15V6h12v14h11v12H32v10H20V32H5Zm15-12v12m12-12v12M20 11h12M8 20v12m31-12v12',
    delay: 0.3,
  },
  {
    id: 'pmc',
    title: <abbr title="Project Management Consultancy">PMC</abbr>,
    items: ['Planning', 'Coordination', 'Quality', 'Execution'],
    path: 'M15 6h27v27H24M15 6v18H5v18h19V24h10V14H23M15 24h9',
    delay: 0.45,
  },
];

type ServicesStripProps = {
  introComplete?: boolean;
  showExploreLink?: boolean;
  headingAs?: 'h1' | 'h2';
};

export default function ServicesStrip({
  introComplete = true,
  showExploreLink = false,
  headingAs = 'h2',
}: ServicesStripProps) {
  const [serviceLinesVisible, setServiceLinesVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className={flowStyles.serviceStrip}>
      <motion.section
        className="hero-services"
        aria-labelledby="hero-services-title"
        data-lines-visible={introComplete && serviceLinesVisible}
        onViewportEnter={() => setServiceLinesVisible(true)}
        viewport={{ once: true, amount: 0.15 }}
      >
        {headingAs === 'h1' ? (
          <h1 id="hero-services-title" className="heading-h2">Our services</h1>
        ) : (
          <h2 id="hero-services-title">Our services</h2>
        )}
        <p className="hero-services-intro">
          SETU Design Concepts is an architecture, interior design and project management consultancy (PMC) practice in India. One accountable team takes a project from site analysis and design to execution and handover.
        </p>
        <div className="hero-services-grid">
          {serviceItems.map(item => (
            <div className="hero-service" key={item.id}>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={introComplete || reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: reduceMotion ? 0 : 1.4, delay: reduceMotion ? 0 : item.delay, ease: 'easeInOut' }}
                  d={item.path}
                />
              </svg>
              <h3><Link href={servicePath(item.id)}>{item.title}</Link></h3>
              <ul>{item.items.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          ))}
        </div>
        {showExploreLink && (
          <div className="hero-services-more">
            <Link href="/services" className="text-link">
              Explore all services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </motion.section>
    </div>
  );
}
