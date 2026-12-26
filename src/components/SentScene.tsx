import styles from './SentScene.module.css';

export default function SentScene() {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 400 115"
      aria-hidden="true"
      focusable="false"
    >
      {/* Banks and water */}
      <g>
        <path className={styles.draw} pathLength="1" d="M1.25 87H64 M238 87H398.75" />
        <path
          className={`${styles.draw} ${styles.secondary}`}
          pathLength="1"
          d="M53 93H46L36 109H1.25 M249 93H256L266 109H398.75"
        />
        <path
          className={`${styles.draw} ${styles.faint}`}
          pathLength="1"
          d="M10 92H19 M26 92H35 M94 101H124 M142 107H176 M184 98H207"
        />
      </g>

      {/* Bridge: stone springings, arch rib, spandrels, deck and handrail */}
      <g>
        <rect className={`${styles.draw} ${styles.tone}`} pathLength="1" x="53" y="87" width="11" height="21" />
        <rect className={`${styles.draw} ${styles.tone}`} pathLength="1" x="238" y="87" width="11" height="21" />
        <path className={`${styles.draw} ${styles.secondary}`} pathLength="1" d="M53 97H64 M238 97H249" />
        <path
          className={`${styles.draw} ${styles.tone}`}
          pathLength="1"
          d="M64 103Q151 45 238 103V108Q151 50 64 108Z"
        />
        <path
          className={`${styles.draw} ${styles.secondary}`}
          pathLength="1"
          d="M93 82.148V86.889 M122 63.852V77.222 M151 54V74 M180 63.852V77.222 M209 82.148V86.889"
        />
        <path
          className={`${styles.draw} ${styles.tone}`}
          pathLength="1"
          d="M64 87C93 87 122 49 151 49S209 87 238 87V92C209 92 180 54 151 54S93 92 64 92Z"
        />
        <path
          className={`${styles.draw} ${styles.secondary}`}
          pathLength="1"
          d="M64 74V87 M78.5 71.185V84.185 M93 64.148V77.148 M107.5 55V68 M122 45.852V58.852 M136.5 38.815V51.815 M151 36V49 M165.5 38.815V51.815 M180 45.852V58.852 M194.5 55V68 M209 64.148V77.148 M223.5 71.185V84.185 M238 74V87 M64 74C93 74 122 36 151 36S209 74 238 74"
        />
      </g>

      {/* Garden tree */}
      <g className={styles.secondary}>
        <ellipse className={styles.draw} pathLength="1" cx="306" cy="26" rx="8" ry="16" />
        <path className={styles.draw} pathLength="1" d="M312 33V87 M312 39L304 28" />
      </g>

      {/* Studio: interlocking volumes, roof slab and shaded side */}
      <g>
        <path
          className={`${styles.draw} ${styles.paper}`}
          pathLength="1"
          d="M318.25 13H394.25V87H326.25V45H318.25Z"
        />
        <rect className={`${styles.draw} ${styles.tone}`} pathLength="1" x="369.25" y="13" width="25" height="74" />
        <rect className={`${styles.draw} ${styles.tone}`} pathLength="1" x="314.25" y="6" width="84.5" height="7" />
        <path className={styles.draw} pathLength="1" d="M318.25 45H394.25" />

        <rect className={`${styles.draw} ${styles.white}`} pathLength="1" x="323.25" y="22" width="18" height="15" />
        <path className={`${styles.draw} ${styles.secondary}`} pathLength="1" d="M332.25 22V37" />

        <rect className={`${styles.draw} ${styles.tone} ${styles.secondary}`} pathLength="1" x="346.25" y="19" width="17" height="20" />
        <path className={`${styles.draw} ${styles.secondary}`} pathLength="1" d="M350.25 19V39 M354.25 19V39 M358.25 19V39" />

        <rect className={`${styles.gold} ${styles.window}`} x="374.25" y="28" width="13" height="13" />
        <rect className={styles.draw} pathLength="1" x="374.25" y="28" width="13" height="13" />
        <path className={`${styles.gold} ${styles.light}`} d="M375.25 48H386.25L391.25 83H372.25Z" />

        <rect className={`${styles.draw} ${styles.white}`} pathLength="1" x="331.25" y="51" width="33" height="36" />
        <path
          className={`${styles.draw} ${styles.secondary}`}
          pathLength="1"
          d="M342.25 51V87 M353.25 51V87 M331.25 61H364.25 M360.25 71V76"
        />
        <rect className={`${styles.draw} ${styles.tone}`} pathLength="1" x="328.25" y="87" width="39" height="4" />
      </g>

      {/* Envelope layers, from the lined back panel to the pressed seal */}
      <g className={styles.envelope}>
        <g className={styles.appear}>
          <rect className={styles.liner} x="-29" y="-38" width="58" height="38" />
          <path className={`${styles.liner} ${styles.openFlap}`} d="M-29 -38L0 -58L29 -38 M29 -38H-29" />

          <g className={styles.letter}>
            <rect className={styles.white} x="-21" y="-34" width="42" height="32" />
            <path className={styles.secondary} d="M-15 -28H7 M-15 -21H-3V-8H-15Z M-9 -21V-15H-3 M3 -20H15 M3 -14H12 M3 -8H15" />
          </g>

          <path className={styles.white} d="M-29 -38L0 -18L29 -38V0H-29Z" />
          <path className={styles.secondary} d="M-29 0L-7.25 -23 M29 0L7.25 -23" />
          <path className={`${styles.paper} ${styles.closedFlap}`} d="M-29 -38L0 -18L29 -38 M29 -38H-29" />

          <g className={styles.seal}>
            <rect className={styles.gold} x="-5" y="-23" width="10" height="10" />
            <rect className={`${styles.sealInset} ${styles.secondary}`} x="-2" y="-20" width="4" height="4" />
          </g>
        </g>
      </g>
    </svg>
  );
}
