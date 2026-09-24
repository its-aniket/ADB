'use client';

export function SetuMark() {
  return <svg viewBox="0 0 460 155" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="11" strokeLinejoin="miter">
      <path className="setu-stroke" pathLength="1" d="M105 24H48C10 24 8 64 45 64H76C113 64 112 103 75 103H17"/>
      <path className="setu-stroke" pathLength="1" d="M126 24H344V55C344 120 452 120 452 55V24"/>
      <path className="setu-stroke" pathLength="1" d="M205 64H126V103H220"/>
      <path className="setu-stroke" pathLength="1" d="M289 24V108"/>
    </g>
    <rect className="setu-square" x="273" y="8" width="32" height="32" fill="#dfb82c"/>
    <text className="setu-descriptor" x="17" y="149" textLength="435" lengthAdjust="spacing" fontFamily="Arial, Helvetica, sans-serif" fontSize="20" fontWeight="500" fill="currentColor">DESIGN SOLUTIONS</text>
  </svg>;
}

export default function Logo() {
  return <a href="#main" className="setu-logo" aria-label="SETU Design Solutions, home"><SetuMark/></a>;
}
