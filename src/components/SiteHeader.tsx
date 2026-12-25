'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { servicePages, servicePath } from '@/constants/servicePages';
import { openContactDrawer } from './ContactDrawer';
import { SetuMark } from './Logo';

const navItems = [
  ['Home', '/'],
  ['About us', '/about-us'],
  ['Services', '/services'],
  ['Selected work', '/#work'],
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const servicesItem = useRef<HTMLDivElement>(null);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const lastScrollState = useRef({ docked: false, scrolledAway: false });
  const [scrollState, setScrollState] = useState(lastScrollState.current);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    if (pathname !== '/') {
      document.documentElement.classList.remove('setu-intro-active');
    }
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!servicesItem.current?.contains(event.target as Node)) setServicesOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (servicesItem.current?.contains(document.activeElement)) {
        servicesToggle.current?.focus();
      }
      setServicesOpen(false);
    }

    const desktop = window.matchMedia('(min-width: 701px)');
    function handleBreakpointChange() {
      setServicesOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleBreakpointChange);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleBreakpointChange);
    };
  }, [servicesOpen]);

  useEffect(() => {
    function updateScrollState(docked: boolean, scrolledAway: boolean) {
      const previous = lastScrollState.current;
      if (previous.docked === docked && previous.scrolledAway === scrolledAway) return;
      if ((previous.docked && !docked) || (!previous.scrolledAway && scrolledAway && !docked)) {
        setMenuOpen(false);
        setServicesOpen(false);
      }
      lastScrollState.current = { docked, scrolledAway };
      setScrollState(lastScrollState.current);
    }

    if (!isHome) {
      updateScrollState(false, false);
      return;
    }

    let track: HTMLElement | null = null;
    let frame: number | null = null;
    const observer = new MutationObserver(scheduleUpdate);

    function measure() {
      frame = null;
      if (!track?.isConnected) track = document.querySelector<HTMLElement>('[data-flow-track]');
      if (track) observer.disconnect();
      else observer.observe(document.body, { childList: true, subtree: true });

      const scrolledAway = header.current !== null && window.scrollY >= header.current.offsetHeight;
      const docked = scrolledAway && track !== null && track.getBoundingClientRect().bottom <= window.innerHeight * 0.92;
      updateScrollState(docked, scrolledAway);
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(measure);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isHome]);

  function closeNavigation() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header
        ref={header}
        className="site-header"
        data-home={isHome ? '' : undefined}
        data-docked={isHome && scrollState.docked ? '' : undefined}
        data-scrolled-away={isHome && scrollState.scrolledAway ? '' : undefined}
      >
        <Link href="/" className="setu-logo" aria-label="SETU Design Concepts, home">
          <SetuMark />
        </Link>
        <nav aria-label="Main navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
          {navItems.map(([label, href]) => (
            href === '/services' ? (
              <div
                key={href}
                ref={servicesItem}
                className="nav-services"
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 701px)').matches) {
                    setServicesOpen(true);
                  }
                }}
                onPointerLeave={event => {
                  if (event.pointerType === 'mouse') setServicesOpen(false);
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                }}
              >
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={pathname.startsWith('/services/') ? 'is-active' : undefined}
                  onClick={closeNavigation}
                >
                  {label}
                </Link>
                <button
                  ref={servicesToggle}
                  type="button"
                  className="nav-services-toggle"
                  aria-expanded={servicesOpen}
                  aria-controls="nav-services-links"
                  aria-label={servicesOpen ? 'Hide services' : 'Show services'}
                  onClick={() => setServicesOpen(open => !open)}
                >
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                <ul id="nav-services-links" className={servicesOpen ? 'nav-services-links is-open' : 'nav-services-links'}>
                  {servicePages.map(page => {
                    const path = servicePath(page.groupId);
                    return (
                      <li key={page.groupId}>
                        <Link href={path} aria-current={pathname === path ? 'page' : undefined} onClick={closeNavigation}>
                          {page.navLabel}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <Link
                href={href}
                key={href}
                aria-current={href !== '/#work' && pathname === href ? 'page' : undefined}
                onClick={closeNavigation}
              >
                {label}
              </Link>
            )
          ))}
          <button
            type="button"
            className="nav-contact"
            aria-haspopup="dialog"
            onClick={() => {
              closeNavigation();
              openContactDrawer();
            }}
          >
            Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
          </button>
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
