import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { SetuMark } from './Logo';
import VisionWrapperCredit from './VisionWrapperCredit';

export default function SiteFooter() {
  return (
    <footer>
      <div className="site-footer">
        <Link href="/" className="setu-logo" aria-label="SETU Design Concepts, home">
          <SetuMark />
        </Link>
        <p>Spaces. Design. Coordination.</p>
        <span>© {new Date().getFullYear()} SETU Design Concepts</span>
        <a href="#main">
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
      <VisionWrapperCredit />
    </footer>
  );
}
