import { useId } from 'react';
import styles from './art.module.css';

export const SUN_PATH = 'M931 234 C827 58 530 56 344 231';
export const SITE_PLAN_BOUNDS = { x: 104, y: 20, width: 1060, height: 760 };

export const CALLOUT_POSITIONS = {
  context: { x: 1143, y: 342 },
  access: { x: 294, y: 618 },
  'east-morning-sun': { x: 1010, y: 217 },
  'west-evening-sun': { x: 257, y: 234 },
  'prevailing-wind': { x: 960, y: 438 },
  'green-surroundings': { x: 1056, y: 680 },
} as const;

const CALLOUTS = [
  { id: 'context', x: 1090, y: 377, elbow: [1113, 342] },
  { id: 'access', x: 339, y: 583, elbow: [321, 618] },
  { id: 'east-morning-sun', x: 959, y: 234, elbow: [980, 217] },
  { id: 'west-evening-sun', x: 344, y: 231, elbow: [322, 234] },
  { id: 'prevailing-wind', x: 855, y: 461, elbow: [885, 438] },
  { id: 'green-surroundings', x: 988, y: 639, elbow: [1018, 680] },
] as const satisfies readonly { id: keyof typeof CALLOUT_POSITIONS; x: number; y: number; elbow: readonly [number, number] }[];

const PLOT = 'M351 287H893V646H351Z';
const CONTEXT = [
  'M270 57H398V123H366V151H270Z',
  'M1019 71H1137V170H1079V152H1019Z',
  'M957 365H1090V393H1146V489H1010V465H957Z',
  'M981 518H1099V574H1067V598H981Z',
  'M497 695H657V751H614V768H497Z',
  'M737 705H856V768H737Z',
];

type TreePosition = readonly [x: number, y: number, radius: number];

const TREES = {
  back: [[441, 56, 23], [480, 69, 19], [838, 62, 27], [870, 78, 19], [925, 85, 31], [958, 113, 21], [571, 217, 20], [608, 208, 26], [642, 226, 16]],
  mid: [[269, 343, 27], [295, 365, 20], [272, 402, 24], [293, 450, 31], [331, 469, 14], [955, 303, 25], [993, 309, 23], [1033, 290, 30], [1065, 307, 19], [926, 537, 19]],
  front: [[334, 691, 31], [375, 711, 25], [416, 677, 24], [433, 733, 34], [466, 748, 20], [920, 692, 35], [957, 715, 26], [988, 639, 29], [1035, 628, 20], [1089, 700, 30]],
} as const satisfies Record<string, readonly TreePosition[]>;

const WIND = [
  { shaft: 'M285 545C377 526 403 477 493 460S606 470 690 402C721 377 728 356 748 327', tip: 'M731 336L748 327L746 345' },
  { shaft: 'M327 558C429 540 440 503 526 490S641 499 720 435C752 409 767 375 794 345', tip: 'M777 353L794 345L790 364' },
  { shaft: 'M425 578C498 562 522 536 590 523S696 523 764 471C804 441 814 401 841 372', tip: 'M824 380L841 372L837 390' },
];

function Tree({ position: [x, y, radius] }: { position: TreePosition }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${radius / 24})`}>
      <path className={styles.wash} d="M-23 4C-27-4-20-13-14-15C-10-24 2-25 8-20C17-22 25-13 22-6C30 1 23 10 18 12C16 22 5 25-2 21C-12 27-23 19-21 11Z" />
      <path opacity=".62" d="M-19 0C-17-8-10-10-7-9M2-17C8-19 16-14 17-9M8 16C2 19-5 17-8 14M20 3C20 8 16 11 13 11M-4 1L1 3L6-1M1 3L2 8" />
    </g>
  );
}

function Car({ x, y, reverse = false }: { x: number; y: number; reverse?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${reverse ? ' rotate(180)' : ''}`}>
      <path className={styles.paper} d="M-10-18Q-10-24-4-25H4Q10-24 10-18V19Q10 24 5 24H-5Q-10 24-10 19Z" />
      <path d="M-10-12L-6-8H6L10-12M-10 13L-6 9H6L10 13M-6-8V9M6-8V9M-10-6H-13M10-6H13" />
    </g>
  );
}

export default function SitePlanArt({ className }: { className?: string }) {
  const plotMaskId = useId();
  const { x, y, width, height } = SITE_PLAN_BOUNDS;

  return (
    <svg className={className ? `${styles.art} ${className}` : styles.art} viewBox={`${x} ${y} ${width} ${height}`} aria-hidden="true" focusable="false">
      <defs>
        <mask id={plotMaskId} maskUnits="userSpaceOnUse" x="338" y="274" width="568" height="385">
          <path className={styles.reveal} data-plot="" d={PLOT} stroke="white" strokeWidth="14" pathLength="1" strokeDasharray="1" />
        </mask>
      </defs>

      <g data-layer="road">
        <g transform="translate(48) rotate(-16 127 400)">
          <path className={styles.wash} stroke="none" d="M78-90H176V890H78Z" />
          <path d="M78-90V890M176-90V890" />
          <path className={styles.fine} opacity=".45" d="M67-90V890M187-90V596M187 635V890" />
          <path className={styles.fine} strokeDasharray="13 15" opacity=".58" d="M127-90V890" />
          <Car x={104} y={340} />
          <Car x={151} y={534} reverse />
        </g>
        <path d="M238 569Q246 583 274 569H351M247 601Q255 584 277 584H351" className={styles.fine} opacity=".7" />
      </g>

      <g data-layer="context" opacity=".55">
        {CONTEXT.map((outline) => <path key={outline} className={styles.wash} d={outline} />)}
        <path className={styles.fine} opacity=".68" d="M277 65H391V115H359V143H277ZM1027 79H1129V162H1087V144H1027ZM967 373H1082V402H1138V481H1018V457H967ZM989 526H1091V567H1058V590H989ZM505 703H649V743H606V760H505ZM746 714H847V759H746Z" />
        <path className={styles.fine} opacity=".48" d="M237 37H413M240 168H408M943 350H1158V503H968M965 612H1120M480 680H879M718 691V777" />
      </g>

      <g data-trees="back" className={styles.fine} opacity=".38">
        {TREES.back.map((position) => <Tree key={position[0]} position={position} />)}
      </g>
      <g data-trees="mid" className={styles.fine} opacity=".58">
        {TREES.mid.map((position) => <Tree key={position[0]} position={position} />)}
      </g>

      <path className={styles.wash} stroke="none" d={PLOT} />
      <path className={styles.accent} d={PLOT} strokeWidth="1.5" strokeDasharray="7 5" mask={`url(#${plotMaskId})`} />
      <path className={styles.fine} opacity=".34" d="M373 308H872V623H373V597M373 552V308M396 611H507V583H396" />
      <g opacity=".72">
        <path className={styles.paper} d="M455 345H694V374H780V521H655V542H455Z" />
        <path className={styles.wash} d="M465 355H684V384H770V511H645V532H465Z" />
        <path className={styles.fine} opacity=".6" d="M477 369H666V404H754M482 519H631V500H754M542 355V403H624V355M673 455H770M673 455V505" />
        <path className={styles.fine} opacity=".6" d="M490 539V544M512 539V544M534 539V544M556 539V544M578 539V544M600 539V544M622 539V544M502 584V610M481 584V610M460 584V610M439 584V610M418 584V610" />
      </g>

      <g data-trees="front" className={styles.fine} opacity=".72">
        {TREES.front.map((position) => <Tree key={position[0]} position={position} />)}
      </g>

      <g className={styles.accent} strokeWidth="1.5">
        <path data-sun-path="" d={SUN_PATH} pathLength="1" strokeDasharray="1" />
        <path d="M351 212L344 231L364 226" />
        <g data-sun="" transform="translate(931 234)">
          <circle className={styles.paper} r="15" />
          {Array.from({ length: 8 }, (_, index) => <path key={index} transform={`rotate(${index * 45})`} d="M0-21V-26" />)}
        </g>
      </g>

      <g data-wind="" className={styles.accent} strokeWidth="1.5">
        {WIND.map(({ shaft, tip }) => (
          <g key={shaft}>
            <path d={shaft} pathLength="1" strokeDasharray="1" />
            <path d={tip} pathLength="1" strokeDasharray="1" />
          </g>
        ))}
      </g>

      <g className={styles.fine}>
        {CALLOUTS.map(({ id, x, y, elbow: [elbowX, elbowY] }) => {
          const end = CALLOUT_POSITIONS[id];
          return (
            <g key={id} data-callout={id}>
              <path opacity=".65" d={`M${x} ${y}L${elbowX} ${elbowY}L${end.x} ${end.y}`} />
              <circle cx={x} cy={y} r="3" fill="currentColor" stroke="none" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
