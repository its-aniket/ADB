import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Page not found — SETU Design Concepts',
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="contact section-wrap">
          <p className="eyebrow">PAGE NOT FOUND</p>
          <div className="contact-heading">
            <h1 className="heading-h2">
              This page isn’t here.
              <br />
              <em>Let’s find your way back.</em>
            </h1>
          </div>
          <div className="contact-cta-link" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 36px' }}>
            <Link href="/" className="text-link">
              Back to home <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/contact-us" className="text-link">
              Contact us <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
