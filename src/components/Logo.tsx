'use client';

import type { CSSProperties, PointerEvent } from 'react';

export default function Logo() {
  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - bounds.left) / bounds.width - 0.5;
    event.currentTarget.style.setProperty('--logo-tilt', `${position * 5}deg`);
  }
  function reset(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty('--logo-tilt', '0deg');
  }
  return <a href="#main" className="adb-logo" aria-label="ADB — Architecture Design Build, home" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} style={{ '--logo-tilt': '0deg' } as CSSProperties}>
    <svg viewBox="0 0 590 58" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <g className="logo-words" fontFamily="Arial, Helvetica, sans-serif" fontSize="27" fontWeight="400" letterSpacing="3.1">
        <text x="5" y="37" textLength="230" lengthAdjust="spacing" fill="#8a9fac"><tspan fill="#493e35">A</tspan>RCHITECTURE</text>
        <text x="250" y="37" textLength="113" lengthAdjust="spacing" fill="#8a9fac"><tspan fill="#493e35">D</tspan>ESIGN</text>
        <text x="378" y="37" textLength="85" lengthAdjust="spacing" fill="#8a9fac"><tspan fill="#493e35">B</tspan>UILD</text>
      </g>
      <path className="logo-divider" d="M484 15V43" stroke="#8a9fac" strokeWidth="2"/>
      <text className="logo-monogram" x="504" y="37" fontFamily="Arial, Helvetica, sans-serif" fontSize="28" fontWeight="700" letterSpacing="4" fill="#111111">ADB</text>
    </svg>
  </a>;
}

