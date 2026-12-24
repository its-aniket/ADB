import { Check } from 'lucide-react';
import type { SceneContent } from '@/constants/scenes';
import styles from './FlowHero.module.css';

export const floorLabels: Record<string, readonly [number, number]> = {
  terrace: [101, 27],
  'upper-floors': [101, 45],
  'amenity-level': [101, 62],
  'active-ground-floor': [101, 79],
};

const notePositions = [
  { text: [1, 82], mobile: [27, 105], leader: 'M64 477H185L279 429',
    shortLeader: 'M79 405H176L279 429', mobileLeader: 'M276 581V548L320 474' },
  { text: [10, 53], mobile: [47.7, 105], leader: 'M205 326H287L369 289',
    shortLeader: 'M263 309H313L369 289', mobileLeader: 'M483 581V548L538 464' },
  { text: [39, 15], mobile: [73.5, 105], leader: 'M477 107H501L542 127',
    shortLeader: 'M536 104H552L542 127', mobileLeader: 'M741 581V548L752 502' },
] as const;

export const services = [
  { id: 'structure', color: '#f3e6d6' },
  { id: 'hvac', color: '#7fa7e8', width: 2.8, offset: 0, shafts: [547, 774] },
  { id: 'electrical', color: '#d4a84c', width: 1.4, offset: 7, shafts: [553, 781] },
  { id: 'plumbing', color: '#6fc3a0', width: 1.7, offset: 14, shafts: [559, 788] },
  { id: 'fire-fighting', color: '#e26d6d', width: 1.65, offset: 21, shafts: [565, 795] },
] as const;

// These coordinates share the tracing grid. The SVG scales them to the 2400 × 1350 artwork.
const ceilingRuns = [
  'M389 273C472 235 546 145 649 109C751 77 883 80 947 142',
  'M291 395C356 371 416 342 472 327C558 306 596 276 663 260C732 241 879 237 946 267',
  'M269 443C340 427 398 428 466 423C548 416 597 396 654 387C751 371 878 375 945 389',
] as const;

const fireRuns = {
  clash: 'M291 416C356 392 416 363 472 348C558 327 596 297 663 281C706 269 744 267 762 267Q767 267 767 262V251Q767 246 772 246H804Q809 246 809 251V259Q809 264 814 264C863 265 912 275 946 288',
  resolved: 'M291 416C356 392 416 363 472 348C558 327 596 297 663 281C706 269 744 267 762 267Q767 267 767 272V274Q767 279 772 279H804Q809 279 809 274V269Q809 264 814 264C863 265 912 275 946 288',
} as const;

const sprinklers = [[462, 240], [650, 131], [875, 124], [461, 351], [658, 282],
  [874, 270], [461, 444], [657, 408], [873, 400]] as const;

export const deliveryWindow = { x: 724, y: 290, width: 23, height: 54 };

function SpaceAnnotations({ scene }: { scene: SceneContent }) {
  const notes = [[0, 1], [4, 5], [2, 3]] as const;
  return (
    <div className={styles.spaceAnnotations} data-flow-spaces-art>
      <svg viewBox="0 0 1000 562.5" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className={styles.sunPath} data-flow-sun pathLength="1" d="M119 294C170 175 263 86 374 62C448 46 520 49 597 61" />
        {notePositions.map(({ leader, shortLeader, mobileLeader }) => (
          <g key={leader}>
            <path className={styles.desktopLeader} d={leader} />
            <path className={styles.shortLeader} d={shortLeader} />
            <path className={styles.mobileLeader} d={mobileLeader} />
          </g>
        ))}
      </svg>
      <ul className={styles.spaceNotes}>
        {notes.map(([main, detail], index) => {
          const { text: [x, y], mobile: [mx, my] } = notePositions[index];
          return (
            <li key={main} style={{ '--x': x + '%', '--y': y + '%', '--mx': mx + '%', '--my': my + '%' } as React.CSSProperties}>
              <strong>{scene.callouts[main].text}</strong>
              <span>{scene.callouts[detail].text}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ServiceDrawing() {
  // Fixed id: there is one drawing per page, and useId differed between server and client.
  const fireMask = 'flow-fire-mask';
  return (
    <>
      <svg className={styles.serviceLines} data-flow-services viewBox="0 0 2400 1350"
        preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g transform="scale(2.4)">
          {services.slice(1, 4).map(service => {
            if (!('shafts' in service)) return null;
            const { id, color, width, offset, shafts } = service;
            const [west, east] = shafts;
            return (
              <g key={id} stroke={color} strokeWidth={width}>
                <path data-flow-route={id} pathLength="1"
                  d={'M' + (west - 24) + ' ' + (177 + offset) + 'h19q5 0 5 5V' + (413 + offset)
                    + 'M' + (east - 26) + ' ' + (89 + offset) + 'h20q6 0 6 6V' + (377 + offset)} />
                {ceilingRuns.map(run => (
                  <path key={run} data-flow-route={id} pathLength="1" d={run} transform={'translate(0 ' + offset + ')'} />
                ))}
              </g>
            );
          })}
          <mask id={fireMask} x="0" y="0" width="1000" height="563" maskUnits="userSpaceOnUse">
            <g stroke="white" strokeWidth="4" fill="none">
              <path data-flow-route="fire-fighting" pathLength="1" transform="translate(0 21)" d={ceilingRuns[0]} />
              <path data-flow-route="fire-fighting" pathLength="1" d={fireRuns.clash} />
              <path data-flow-route="fire-fighting" pathLength="1" transform="translate(0 21)" d={ceilingRuns[2]} />
              <path data-flow-route="fire-fighting" pathLength="1"
                d="M541 189H560Q565 189 565 194V425M821 109H801Q795 109 795 115V229M795 282V388" />
              <path data-flow-fire-detour pathLength="1" d={fireRuns.resolved} />
            </g>
          </mask>
          <g className={styles.fireLines} stroke={services[4].color} strokeWidth={services[4].width}>
            <g mask={'url(#' + fireMask + ')'}>
              <path transform="translate(0 21)" d={ceilingRuns[0]} />
              <path data-flow-fire-clash d={fireRuns.clash} />
              <path data-flow-fire-resolved d={fireRuns.resolved} />
              <path transform="translate(0 21)" d={ceilingRuns[2]} />
              <path d="M541 189H560Q565 189 565 194V425M821 109H801Q795 109 795 115V229M795 282V388" />
            </g>
            <g className={styles.sprinklers} fill={services[4].color} data-flow-sprinklers>
              {sprinklers.map(([x, y]) => (
                <g key={x + ',' + y}>
                  <path d={'M' + x + ' ' + y + 'v7'} />
                  <circle cx={x} cy={y + 8} r="2.4" />
                </g>
              ))}
            </g>
          </g>
          <circle className={styles.clashRing} data-flow-clash-ring cx="791" cy="246" r="11" />
          <path className={styles.clashPointer} data-flow-clash-pointer d="M791 246l-17-21h-13" />
        </g>
      </svg>
      <p className={styles.clashLabel} data-flow-clash-label>
        <Check size={14} aria-hidden="true" />Clash resolved
      </p>
    </>
  );
}

export default function FlowOverlays({ spaces, design }: { spaces: SceneContent; design: SceneContent }) {
  const { x, y, width, height } = deliveryWindow;
  return (
    <>
      <SpaceAnnotations scene={spaces} />
      <ServiceDrawing />
      <svg className={styles.windowTarget} data-flow-window viewBox="0 0 1000 562.5" aria-hidden="true">
        <rect x={x - width / 2} y={y - height / 2} width={width} height={height} rx="2" />
      </svg>
      <ul className={styles.floorLabels} data-flow-floor-labels>
        {design.callouts.filter(({ id }) => id in floorLabels).map(({ id, text }) => {
          const [left, top] = floorLabels[id];
          return <li key={id} style={{ '--floor-x': left + '%', top: top + '%' } as React.CSSProperties}>{text}</li>;
        })}
      </ul>
    </>
  );
}
