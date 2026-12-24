'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import EnquiryForm from '../EnquiryForm';

type ContactSectionProps = {
  showForm?: boolean;
  headingAs?: 'h1' | 'h2';
};

export default function ContactSection({ showForm = false, headingAs = 'h2' }: ContactSectionProps) {
  return (
    <section id={showForm ? 'contact' : undefined} className="contact section-wrap">
      <p className="eyebrow">LET’S MAKE SOMETHING CONSIDERED.</p>
      <div className="contact-heading">
        {headingAs === 'h1' ? (
          <h1 className="heading-h2">Your next space.<br /><em>Let’s talk.</em></h1>
        ) : (
          <h2>Your next space.<br /><em>Let’s talk.</em></h2>
        )}
        {showForm ? (
          <a href="tel:+919823131050" className="contact-circle" aria-label="Call Prajakta Kulkarni to discuss your project">
            <ArrowUpRight />
          </a>
        ) : (
          <Link href="/contact-us" className="contact-circle" aria-label="Send an enquiry">
            <ArrowUpRight />
          </Link>
        )}
      </div>
      <div className="contact-bottom">
        <p>Tell us what you have in mind.<br />We’ll find the right way forward, together.</p>
        <div>
          <span className="eyebrow">START A CONVERSATION</span>
          <a href="tel:+919823131050">+91 98231 31050</a>
          <a href="tel:+919307928110">+91 93079 28110</a>
        </div>
      </div>
      {showForm ? (
        <EnquiryForm />
      ) : (
        <div className="contact-cta-link">
          <Link href="/contact-us" className="text-link">
            Send an enquiry <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
