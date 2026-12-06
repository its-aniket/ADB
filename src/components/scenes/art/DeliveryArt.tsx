import { useId } from 'react';
import styles from './art.module.css';

export const MILESTONES = ['GFC drawings', 'Procurement', 'Execution', 'Testing and commissioning', 'Handover'] as const;

export const DELIVERY_BOUNDS = { width: 1000, height: 550 };
export const RING_CENTER = { x: 205, y: 211 };
export const TRACK_Y = 206;
export const STEP_Y = 430;
export const milestoneX = (index: number) => 462 + index * 111;

export const DELIVERY_STEPS = [
  {
    id: 'plan',
    x: 135,
    icon: <><rect x="-23" y="-18" width="46" height="41" rx="3" /><path d="M-23-7H23M-12-24V-13M12-24V-13M-11 4H-5M4 4H11M-11 13H-5M4 13H11" /></>,
  },
  {
    id: 'coordinate',
    x: 378,
    icon: <><path d="M-16 11L-3-12M3-12L16 11M-13 16H13" /><circle cx="0" cy="-17" r="6" /><circle cx="-19" cy="16" r="6" /><circle cx="19" cy="16" r="6" /></>,
  },
  {
    id: 'monitor',
    x: 622,
    icon: <><path d="M-25 15A25 25 0 0 1 25 15ZM0 12L13-5M0-10V-5M-19 1L-15 4M19 1L15 4" /><circle cy="13" r="2.5" className={styles.paper} /></>,
  },
  {
    id: 'deliver',
    x: 865,
    icon: <><path d="M-15 23V-24M-15-21C-1-31 7-13 21-21V4C7 12-1-6-15 4M-22 23H-7" /></>,
  },
] as const;

export function DeliveryRing({ transform }: { transform?: string }) {
  const progressMaskId = useId();
  const radius = 147;

  return (
    <>
      <defs>
        <mask id={progressMaskId} maskUnits="userSpaceOnUse" x="-160" y="-160" width="320" height="320">
          <circle data-progress-ring="" className={`${styles.reveal} ${styles.progressReveal}`} r={radius} pathLength="1" strokeDasharray="1" stroke="white" strokeWidth="14" transform="rotate(-90)" />
        </mask>
      </defs>
      <g transform={transform}>
        <circle className={styles.wash} r={radius} stroke="none" />
        <g className={styles.fine} opacity=".34">
          <circle r="168" />
          <circle r="121" strokeDasharray="2 6" />
          {Array.from({ length: 24 }, (_, index) => (
            <path key={index} transform={`rotate(${index * 15})`} d={`M0-168V-${index % 6 === 0 ? 181 : 174}`} />
          ))}
        </g>
        <circle r={radius} opacity=".3" />
        <circle className={styles.accent} r={radius} strokeWidth="3" mask={`url(#${progressMaskId})`} />
        <circle cy={-radius} r="4" fill="currentColor" stroke="none" className={styles.accent} />
      </g>
    </>
  );
}

export function DeliveryMilestoneMark() {
  return (
    <>
      <circle className={styles.paper} r="17" />
      <path data-tick="" className={styles.accent} d="M-7 0L-2 5L8-6" pathLength="1" strokeDasharray="1" strokeWidth="1.5" />
    </>
  );
}

export default function DeliveryArt({ className }: { className?: string }) {
  const { width, height } = DELIVERY_BOUNDS;

  return (
    <svg className={className ? `${styles.art} ${className}` : styles.art} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      <DeliveryRing transform={`translate(${RING_CENTER.x} ${RING_CENTER.y})`} />
      <path className={styles.fine} opacity=".34" d={`M430 ${TRACK_Y}H940M26 393H974M26 540H974`} />
      <path data-timeline="" d={`M430 ${TRACK_Y}H940`} pathLength="1" strokeDasharray="1" />
      {MILESTONES.map((label, index) => (
        <g key={label} data-milestone={index} transform={`translate(${milestoneX(index)} ${TRACK_Y})`}>
          <path className={styles.fine} opacity=".46" d={index % 2 === 0 ? 'M0-22V-29' : 'M0 22V29'} />
          <DeliveryMilestoneMark />
        </g>
      ))}

      {DELIVERY_STEPS.map(({ id, x, icon }) => (
        <g key={id} data-step={id} transform={`translate(${x} ${STEP_Y}) scale(1.2)`}>
          {icon}
        </g>
      ))}
    </svg>
  );
}
