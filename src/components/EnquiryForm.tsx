'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import ServiceSelect from './ServiceSelect';

export default function EnquiryForm() {
  const [service, setService] = useState('Not sure yet');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const values = { ...Object.fromEntries(new FormData(form)), service };
    setStatus('sending');
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values), signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setService('Not sure yet');
      setStatus('success');
    } catch { setStatus('error'); }
  }
  return <div className="enquiry-layout">
    <div className="enquiry-intro"><p className="eyebrow">TELL US ABOUT YOUR PROJECT</p><h3>Every considered space<br/>starts with <em>a conversation.</em></h3><p>Share a little about your space, your plans and how we can help.</p></div>
    <form className="enquiry-form" onSubmit={submit} aria-label="Project enquiry">
      <fieldset disabled={status === 'sending'}>
        <div className="enquiry-fields">
          <label htmlFor="enquiry-name">Your name <span>(required)</span><input id="enquiry-name" name="name" autoComplete="name" required maxLength={120} placeholder="Full name"/></label>
          <label htmlFor="enquiry-email">Email address <span>(required)</span><input id="enquiry-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>
          <label htmlFor="enquiry-phone">Phone number <span>(optional)</span><input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Your contact number"/></label>
          <ServiceSelect value={service} onChange={setService}/>
          <label htmlFor="enquiry-message" className="enquiry-message">About your project <span>(required)</span><textarea id="enquiry-message" name="message" required minLength={10} maxLength={5000} rows={4} placeholder="Tell us about the space, location and what you have in mind."/></label>
        </div>
        <div className="enquiry-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className="enquiry-submit"><p>By sending this form, you agree to be contacted about your enquiry.</p><button type="submit">{status === 'sending' ? 'Sending…' : 'Send enquiry'}<ArrowUpRight size={19} aria-hidden="true"/></button></div>
      </fieldset>
      <div className="enquiry-feedback" aria-live="polite" aria-atomic="true">{status === 'success' && <p className="enquiry-success"><Check size={18} aria-hidden="true"/>Thank you. Your enquiry has been received.</p>}{status === 'error' && <p role="alert">We couldn’t send your enquiry. Your details are still here. Please try again, or call us on <a href="tel:+919823131050">+91 98231 31050</a>.</p>}</div>
    </form>
  </div>;
}
