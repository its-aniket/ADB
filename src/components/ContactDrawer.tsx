'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import {
  enquiryServices,
  formatMeetingDate,
  meetingDates,
  meetingFormats,
  meetingTimes,
} from '@/constants/enquiry';
import { servicePages, servicePath } from '@/constants/servicePages';
import SentScene from './SentScene';
import ServiceSelect from './ServiceSelect';
import styles from './ContactDrawer.module.css';

type ContactTab = 'message' | 'meeting';

type ContactDrawerEventDetail = {
  tab?: ContactTab;
  service?: string;
};

type SubmittedState = { id: number; email: string } & (
  | { type: 'message'; firstName: string }
  | { type: 'meeting'; formattedDate: string; time: string; format: string }
);

type SavedScrollStyles = {
  overflow: string;
  paddingRight: string;
};

const contactEventName = 'setu:contact';

export function openContactDrawer(tab: ContactTab = 'message', service?: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<ContactDrawerEventDetail>(contactEventName, {
      detail: { tab, service },
    }),
  );
}

function formatDayChip(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return {
    weekday: new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      timeZone: 'UTC',
    }).format(utcDate),
    dayNumber: String(day),
    month: new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      timeZone: 'UTC',
    }).format(utcDate),
  };
}

export default function ContactDrawer() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const scrollLockRef = useRef<SavedScrollStyles | null>(null);
  const messageTabRef = useRef<HTMLButtonElement>(null);
  const meetingTabRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const statusHeadingRef = useRef<HTMLHeadingElement>(null);
  const submissionIdRef = useRef(0);

  const [isClosing, setIsClosing] = useState(false);
  const [activeTab, setActiveTab] = useState<ContactTab>('message');
  const [dates, setDates] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(enquiryServices[0]);
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [format, setFormat] = useState('');
  const [website, setWebsite] = useState('');

  const [isSending, setIsSending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);

  const lockScroll = useCallback(() => {
    if (scrollLockRef.current) return;
    const docEl = document.documentElement;
    const scrollbarWidth = window.innerWidth - docEl.clientWidth;
    scrollLockRef.current = {
      overflow: docEl.style.overflow,
      paddingRight: document.body.style.paddingRight,
    };
    docEl.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }, []);

  const unlockScroll = useCallback(() => {
    const saved = scrollLockRef.current;
    if (!saved) return;
    scrollLockRef.current = null;
    document.documentElement.style.overflow = saved.overflow;
    document.body.style.paddingRight = saved.paddingRight;
  }, []);

  const openDrawer = useCallback(
    (tab: ContactTab, requestedService?: string) => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }

      setIsClosing(false);
      setActiveTab(tab);
      setSubmitted(null);
      setHasError(false);

      const nextDates = meetingDates();
      setDates(nextDates);
      setDate(current => (current && nextDates.includes(current) ? current : ''));

      if (
        requestedService
        && (enquiryServices as readonly string[]).includes(requestedService)
      ) {
        setService(requestedService);
      } else {
        const currentPath = pathnameRef.current;
        const matchedPage = servicePages.find(page => servicePath(page.groupId) === currentPath);
        if (matchedPage) {
          setService(current => (current === 'Not sure yet' ? matchedPage.navLabel : current));
        }
      }

      const dialog = dialogRef.current;
      if (!dialog) return;
      if (!dialog.open) {
        lockScroll();
        dialog.showModal();
      }
    },
    [lockScroll],
  );

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closeTimerRef.current !== null) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      dialogRef.current?.close();
    }, 260);
  }, []);

  useEffect(() => {
    if (pathnameRef.current !== pathname) dialogRef.current?.close();
    pathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    function handleContactEvent(event: Event) {
      const detail = (event as CustomEvent<ContactDrawerEventDetail>).detail;
      const tab: ContactTab = detail?.tab === 'meeting' ? 'meeting' : 'message';
      openDrawer(tab, detail?.service);
    }

    window.addEventListener(contactEventName, handleContactEvent);
    return () => {
      window.removeEventListener(contactEventName, handleContactEvent);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      unlockScroll();
    };
  }, [openDrawer, unlockScroll]);

  useEffect(() => {
    function handleHash() {
      const { hash, pathname: currentPathname, search } = window.location;
      if (hash !== '#contact' && hash !== '#meeting') return;
      const tab: ContactTab = hash === '#meeting' ? 'meeting' : 'message';
      history.replaceState(history.state, '', currentPathname + search);
      openDrawer(tab);
    }

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => {
      window.removeEventListener('hashchange', handleHash);
    };
  }, [openDrawer, pathname]);

  useLayoutEffect(() => {
    if (submitted) {
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      statusHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [submitted]);

  function handleDialogClose() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsClosing(false);
    setSubmitted(null);
    setHasError(false);
    unlockScroll();
  }

  function handleTabSelect(nextTab: ContactTab) {
    if (isSending) return;
    setActiveTab(nextTab);
    setSubmitted(null);
    setHasError(false);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      event.key !== 'ArrowLeft'
      && event.key !== 'ArrowRight'
      && event.key !== 'Home'
      && event.key !== 'End'
    ) {
      return;
    }

    event.preventDefault();
    const nextTab: ContactTab =
      event.key === 'Home'
        ? 'message'
        : event.key === 'End'
          ? 'meeting'
          : activeTab === 'message'
            ? 'meeting'
            : 'message';

    handleTabSelect(nextTab);
    if (nextTab === 'message') {
      messageTabRef.current?.focus();
    } else {
      meetingTabRef.current?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setHasError(false);

    const requestTab = activeTab;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const selectedDate = date;
    const selectedTime = time;
    const selectedFormat = format;

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({
          type: requestTab,
          name,
          email,
          phone,
          service,
          message,
          website,
          date: selectedDate,
          time: selectedTime,
          format: selectedFormat,
        }),
      });

      if (!response.ok) {
        setHasError(true);
        return;
      }

      const firstName = trimmedName.split(/\s+/)[0] || trimmedName;
      const submissionId = ++submissionIdRef.current;
      if (requestTab === 'meeting') {
        setSubmitted({
          id: submissionId,
          email: trimmedEmail,
          type: 'meeting',
          formattedDate: formatMeetingDate(selectedDate),
          time: selectedTime,
          format: selectedFormat,
        });
      } else {
        setSubmitted({
          id: submissionId,
          email: trimmedEmail,
          type: 'message',
          firstName,
        });
      }

      setMessage('');
      setDate('');
      setTime('');
      setFormat('');
    } catch {
      setHasError(true);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-drawer-heading"
      data-closing={isClosing ? '' : undefined}
      className={styles.dialog}
      onClose={handleDialogClose}
      onCancel={event => {
        event.preventDefault();
        closeDrawer();
      }}
      onPointerDown={event => {
        if (event.target === event.currentTarget) {
          closeDrawer();
        }
      }}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div>
              <h2 id="contact-drawer-heading" className={styles.heading}>
                Let’s <em>talk.</em>
              </h2>
              <p className={styles.subtitle}>
                Tell us about your space, or pick a time to speak with us.
              </p>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              aria-label="Close"
              onClick={closeDrawer}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.tablist} role="tablist" aria-label="Contact options">
            <button
              ref={messageTabRef}
              id="contact-tab-message"
              type="button"
              role="tab"
              aria-selected={activeTab === 'message'}
              aria-controls="contact-tabpanel"
              tabIndex={activeTab === 'message' ? 0 : -1}
              className={styles.tab}
              onClick={() => handleTabSelect('message')}
              onKeyDown={handleTabKeyDown}
            >
              Send a message
            </button>
            <button
              ref={meetingTabRef}
              id="contact-tab-meeting"
              type="button"
              role="tab"
              aria-selected={activeTab === 'meeting'}
              aria-controls="contact-tabpanel"
              tabIndex={activeTab === 'meeting' ? 0 : -1}
              className={styles.tab}
              onClick={() => handleTabSelect('meeting')}
              onKeyDown={handleTabKeyDown}
            >
              Book a meeting
            </button>
          </div>
        </header>

        <div ref={bodyRef} className={styles.body}>
          <div
            id="contact-tabpanel"
            role="tabpanel"
            aria-labelledby={
              activeTab === 'message' ? 'contact-tab-message' : 'contact-tab-meeting'
            }
          >
            {submitted ? (
              <div className={styles.confirmation}>
                <SentScene key={submitted.id} />
                <div className={styles.confirmationText} role="status">
                  <h3
                    id="contact-status-heading"
                    ref={statusHeadingRef}
                    tabIndex={-1}
                    className={styles.confirmationHeading}
                  >
                    {submitted.type === 'message'
                      ? `Thank you, ${submitted.firstName}.`
                      : 'Meeting requested.'}
                  </h3>
                  <div className={styles.confirmationContent}>
                    {submitted.type === 'message' ? (
                      <p className={styles.confirmationCopy}>
                        Your message has reached our studio. We will reply to{' '}
                        <span className={styles.confirmationEmail}>{submitted.email}</span>.
                      </p>
                    ) : (
                      <>
                        <dl className={styles.confirmationDetails}>
                          <div>
                            <dt>Day</dt>
                            <dd>{submitted.formattedDate}</dd>
                          </div>
                          <div>
                            <dt>Time</dt>
                            <dd>{submitted.time}, India time (IST)</dd>
                          </div>
                          <div>
                            <dt>Format</dt>
                            <dd>{submitted.format}</dd>
                          </div>
                        </dl>
                        <p className={styles.confirmationCopy}>
                          We will confirm the time with you by phone, or by email at{' '}
                          <span className={styles.confirmationEmail}>{submitted.email}</span>.
                        </p>
                      </>
                    )}
                  </div>
                </div>
                <div className={styles.confirmationAction}>
                  <button
                    type="button"
                    className={styles.doneButton}
                    onClick={closeDrawer}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <fieldset className={styles.formFieldset} disabled={isSending}>
                  {activeTab === 'meeting' && (
                    <>
                      <fieldset className={styles.group}>
                        <legend className={styles.label}>
                          Choose a day <span className={styles.labelMeta}>(required)</span>
                        </legend>
                        <div className={styles.dayGrid}>
                          {dates.map(item => {
                            const chip = formatDayChip(item);
                            const inputId = `contact-date-${item}`;
                            return (
                              <label key={item} htmlFor={inputId} className={styles.dayChip}>
                                <input
                                  id={inputId}
                                  type="radio"
                                  name="date"
                                  value={item}
                                  checked={date === item}
                                  onChange={() => setDate(item)}
                                  required
                                  className={styles.radioInput}
                                />
                                <span className={styles.dayCard}>
                                  <span className={styles.dayWeekday}>{chip.weekday}</span>
                                  <span className={styles.dayNumber}>{chip.dayNumber}</span>
                                  <span className={styles.dayMonth}>{chip.month}</span>
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      <fieldset className={styles.group}>
                        <legend className={styles.label}>
                          Choose a time <span className={styles.labelMeta}>(required)</span>
                        </legend>
                        <div className={styles.chipRow}>
                          {meetingTimes.map((item, index) => {
                            const inputId = `contact-time-${index}`;
                            return (
                              <label key={item} htmlFor={inputId} className={styles.pillChip}>
                                <input
                                  id={inputId}
                                  type="radio"
                                  name="time"
                                  value={item}
                                  checked={time === item}
                                  onChange={() => setTime(item)}
                                  required
                                  className={styles.radioInput}
                                />
                                <span className={styles.pillCard}>{item}</span>
                              </label>
                            );
                          })}
                        </div>
                        <p className={styles.helper}>India time (IST)</p>
                      </fieldset>

                      <fieldset className={styles.group}>
                        <legend className={styles.label}>
                          How would you like to meet?{' '}
                          <span className={styles.labelMeta}>(required)</span>
                        </legend>
                        <div className={styles.chipRow}>
                          {meetingFormats.map((item, index) => {
                            const inputId = `contact-format-${index}`;
                            return (
                              <label key={item} htmlFor={inputId} className={styles.pillChip}>
                                <input
                                  id={inputId}
                                  type="radio"
                                  name="format"
                                  value={item}
                                  checked={format === item}
                                  onChange={() => setFormat(item)}
                                  required
                                  className={styles.radioInput}
                                />
                                <span className={styles.pillCard}>{item}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    </>
                  )}

                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      Your name <span className={styles.labelMeta}>(required)</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      value={name}
                      onChange={event => setName(event.target.value)}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-email" className={styles.label}>
                        Email address <span className={styles.labelMeta}>(required)</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="contact-phone" className={styles.label}>
                        Phone number{' '}
                        <span className={styles.labelMeta}>
                          {activeTab === 'meeting' ? '(required)' : '(optional)'}
                        </span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required={activeTab === 'meeting'}
                        minLength={activeTab === 'meeting' ? 6 : undefined}
                        maxLength={40}
                        value={phone}
                        onChange={event => setPhone(event.target.value)}
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <ServiceSelect value={service} onChange={setService} />

                  <div className={styles.field}>
                    <label htmlFor="contact-message" className={styles.label}>
                      {activeTab === 'message'
                        ? 'About your project'
                        : 'Anything we should know?'}{' '}
                      <span className={styles.labelMeta}>
                        {activeTab === 'message' ? '(required)' : '(optional)'}
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={activeTab === 'message' ? 4 : 3}
                      required={activeTab === 'message'}
                      minLength={activeTab === 'message' ? 10 : undefined}
                      maxLength={5000}
                      value={message}
                      onChange={event => setMessage(event.target.value)}
                      className={styles.textarea}
                    />
                  </div>

                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={website}
                    onChange={event => setWebsite(event.target.value)}
                    className={styles.honeypot}
                  />

                  {hasError && (
                    <p id="contact-error" role="alert" className={styles.error}>
                      We couldn’t send this. Your details are still here. Please try again, or call us below.
                    </p>
                  )}

                  <div className={styles.submitWrap}>
                    <button type="submit" className={styles.submitButton}>
                      <span>
                        {isSending
                          ? 'Sending…'
                          : activeTab === 'message'
                            ? 'Send message'
                            : 'Request this meeting'}
                      </span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </button>
                    <p className={styles.submitNote}>
                      {activeTab === 'message'
                        ? 'By sending this form, you agree to be contacted about your enquiry.'
                        : 'This is a request. We will confirm the time with you by phone or email.'}
                    </p>
                  </div>
                </fieldset>
              </form>
            )}
          </div>

          <div className={styles.callRow}>
            <span className={styles.callLabel}>Prefer to call?</span>
            <div className={styles.callLinks}>
              <a href="tel:+919823131050" className={styles.callLink}>
                +91 98231 31050
              </a>
              <a href="tel:+919307928110" className={styles.callLink}>
                +91 93079 28110
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
