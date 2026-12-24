'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SetuMark } from './Logo';

const navItems = [
  ['Home', '/'],
  ['About us', '/about-us'],
  ['Services', '/services'],
  ['Selected work', '/#work'],
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    if (pathname !== '/') {
      document.documentElement.classList.remove('setu-intro-active');
    }
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <Link href="/" className="setu-logo" aria-label="SETU Design Concepts, home">
          <SetuMark />
        </Link>
        <nav aria-label="Main navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
          {navItems.map(([label, href]) => (
            <Link
              href={href}
              key={href}
              aria-current={href !== '/#work' && pathname === href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            className="nav-contact"
            href="/contact-us"
            aria-current={pathname === '/contact-us' ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Let’s talk <ArrowUpRight size={16} />
          </Link>
        </nav>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}
