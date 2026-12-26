import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { servicePages, servicePath } from '@/constants/servicePages';
import { mainPhone, mapEmbedUrl, mapLinkUrl, oneLineAddress, openingHours, secondaryPhone } from '@/constants/site';
import FooterContact from './FooterContact';
import { SetuMark } from './Logo';
import VisionWrapperCredit from './VisionWrapperCredit';
import styles from './SiteFooter.module.css';

const exploreLinks = [
  ['Home', '/'],
  ['About us', '/about-us'],
  ['Services', '/services'],
  ['Selected work', '/#work'],
  ['Case studies', '/case-studies'],
  ['Our team', '/about-us#team'],
] as const;

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Link
              href="/"
              className="setu-logo"
              aria-label="SETU Design Concepts, home"
            >
              <SetuMark />
            </Link>
          </div>
          <p className={styles.summary}>
            One studio for architecture, interior design, MEP coordination and project management, from first sketch to handover.
          </p>
        </div>

        <nav aria-label="Footer" className={styles.columns}>
          <div>
            <h2 className={styles.heading}>Explore</h2>
            <ul className={styles.list}>
              {exploreLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Services</h2>
            <ul className={styles.list}>
              {servicePages.map(page => (
                <li key={page.groupId}>
                  <Link
                    href={servicePath(page.groupId)}
                    className={styles.link}
                  >
                    {page.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className={styles.contact}>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={`${styles.list} ${styles.contactList}`}>
            {[mainPhone, secondaryPhone].map(phone => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/ /g, '')}`} className={`${styles.link} ${styles.phone}`}>
                  {phone}
                </a>
              </li>
            ))}
            <FooterContact />
          </ul>
          <address className={styles.address}>{oneLineAddress}</address>
          <p className={styles.hours}>{openingHours.label}</p>
        </div>

        <div className={styles.map}>
          <iframe
            src={mapEmbedUrl}
            title="Map showing the SETU Design Concepts office in Kothrud, Pune"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <a
            href={mapLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Open in Google Maps <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span>© {year} SETU Design Concepts</span>
          <p className={styles.tagline}>Spaces. Design. Coordination.</p>
          <a href="#main" className={styles.topLink}>
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <VisionWrapperCredit />
    </footer>
  );
}
