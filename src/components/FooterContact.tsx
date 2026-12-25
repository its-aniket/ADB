'use client';

import { openContactDrawer } from './ContactDrawer';
import styles from './SiteFooter.module.css';

export default function FooterContact() {
  return (
    <>
      <li>
        <button
          type="button"
          className={styles.link}
          aria-haspopup="dialog"
          onClick={() => openContactDrawer('message')}
        >
          Send a message
        </button>
      </li>
      <li>
        <button
          type="button"
          className={styles.link}
          aria-haspopup="dialog"
          onClick={() => openContactDrawer('meeting')}
        >
          Book a meeting
        </button>
      </li>
    </>
  );
}
