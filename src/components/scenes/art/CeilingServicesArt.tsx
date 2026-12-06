import styles from './art.module.css';

export const DISCIPLINE_IDS = ['structure', 'hvac', 'electrical', 'plumbing', 'fire-fighting'] as const;
export const CEILING_BOUNDS = { x: 100, y: 19, width: 990, height: 620 };

const WIDTH = 570;
const DEPTH = 500;
const SERVICE_LEVEL = 26;
const GRID_LEVEL = 74;
const COLORS = {
  hvac: '#3b78c4',
  electrical: '#e0a526',
  plumbing: '#2a9d8f',
  'fire-fighting': '#c8372d',
} as const;

type Point3D = readonly [x: number, y: number, drop?: number];

function point([x, y, drop = SERVICE_LEVEL]: Point3D) {
  return `${(564 + (x - y) * Math.sqrt(3) / 2).toFixed(1)},${(62 + (x + y) / 2 + drop).toFixed(1)}`;
}

function line(...points: Point3D[]) {
  return `M${points.map(point).join('L')}`;
}

function plane(x1: number, y1: number, x2: number, y2: number, drop = SERVICE_LEVEL) {
  return `${line([x1, y1, drop], [x2, y1, drop], [x2, y2, drop], [x1, y2, drop])}Z`;
}

function Run({ d, fill }: { d: string; fill?: string }) {
  return <path d={d} fill={fill} fillOpacity=".08" pathLength="1" strokeDasharray="1" />;
}

function Column({ x, y, height }: { x: number; y: number; height: number }) {
  return (
    <g>
      <path className={styles.wash} d={plane(x - 12, y - 12, x + 12, y + 12, -8)} />
      <path className={styles.wash} d={`${line([x - 12, y + 12, -8], [x + 12, y + 12, -8], [x + 12, y - 12, -8], [x + 12, y - 12, height], [x + 12, y + 12, height], [x - 12, y + 12, height])}Z`} />
      <path d={line([x + 12, y + 12, -8], [x + 12, y + 12, height])} />
    </g>
  );
}

const GRID_COLUMNS = Array.from({ length: 10 }, (_, index) => 35 + index * 55);
const GRID_ROWS = Array.from({ length: 9 }, (_, index) => 30 + index * 55);
const CLASHES = [[257, 208], [257, 320], [257, 111]] as const;

export default function CeilingServicesArt({ className }: { className?: string }) {
  const { x, y, width, height } = CEILING_BOUNDS;

  return (
    <svg className={className ? `${styles.art} ${className}` : styles.art} viewBox={`${x} ${y} ${width} ${height}`} aria-hidden="true" focusable="false">
      <g data-layer="ceiling-grid" className={styles.fine} opacity=".26">
        <path d={plane(35, 30, 530, 470, GRID_LEVEL)} />
        {GRID_COLUMNS.slice(1, -1).map((x) => <path key={x} d={line([x, 30, GRID_LEVEL], [x, 470, GRID_LEVEL])} />)}
        {GRID_ROWS.slice(1, -1).map((y) => <path key={y} d={line([35, y, GRID_LEVEL], [530, y, GRID_LEVEL])} />)}
        <path d={plane(90, 360, 145, 415, GRID_LEVEL)} fill="currentColor" fillOpacity=".11" />
        <path d={plane(420, 30, 475, 85, GRID_LEVEL)} fill="currentColor" fillOpacity=".11" />
        {[[35, 30], [35, 470], [530, 30], [530, 470], [255, 250]].map(([x, y]) => (
          <path key={`${x}-${y}`} strokeDasharray="3 5" d={line([x, y, 0], [x, y, GRID_LEVEL])} />
        ))}
      </g>

      <g data-discipline="structure" opacity=".72">
        <path d={plane(0, 0, WIDTH, DEPTH, -8)} />
        <path d={plane(0, 0, WIDTH, DEPTH, 8)} />
        <path d={line([0, DEPTH, -8], [0, DEPTH, 8]) + line([WIDTH, DEPTH, -8], [WIDTH, DEPTH, 8]) + line([WIDTH, 0, -8], [WIDTH, 0, 8])} />
        <path className={styles.wash} d={plane(0, 242, WIDTH, 260, -8)} />
        <path className={styles.wash} d={`${line([0, 260, -8], [WIDTH, 260, -8], [WIDTH, 260, 11], [0, 260, 11])}Z`} />
        <Column x={0} y={0} height={71} />
        <Column x={WIDTH} y={0} height={86} />
        <Column x={0} y={DEPTH} height={91} />
        <Column x={WIDTH} y={DEPTH} height={76} />
      </g>

      <g data-discipline="hvac" color={COLORS.hvac} strokeWidth="1.5">
        <Run fill="currentColor" d={`${line([56, 194], [118, 194], [118, 70], [142, 70], [142, 194], [516, 194], [516, 222], [487, 222], [487, 364], [463, 364], [463, 222], [56, 222])}Z`} />
        {[83, 177, 215, 305, 352, 407, 508].map((x) => <Run key={x} d={line([x, 194], [x, 222])} />)}
        {[96, 146].map((y) => <Run key={y} d={line([118, y], [142, y])} />)}
        {[271, 310, 344].map((y) => <Run key={y} d={line([463, y], [487, y])} />)}
        <Run d={plane(109, 53, 151, 70) + plane(454, 364, 496, 381)} fill="currentColor" />
        {[114, 122, 130, 138, 146].map((x) => <Run key={x} d={line([x, 57], [x, 66]) + line([x + 345, 368], [x + 345, 377])} />)}
      </g>

      <g data-discipline="electrical" color={COLORS.electrical}>
        <Run d={line([251, 62], [251, 449], [405, 449])} />
        <Run d={line([263, 62], [263, 437], [405, 437])} />
        {Array.from({ length: 27 }, (_, index) => {
          const y = 62 + 14 * index;
          return <Run key={y} d={line([251, y], [263, y])} />;
        })}
        {Array.from({ length: 11 }, (_, index) => {
          const x = 265 + 14 * index;
          return <Run key={x} d={line([x, 437], [x, 449])} />;
        })}
      </g>

      <g data-discipline="plumbing" color={COLORS.plumbing} strokeWidth="1.5">
        <Run d={line([72, 320], [391, 320], [399, 312], [399, 278], [407, 270], [436, 270])} />
        <Run d={line([65, 399], [120, 399], [128, 391], [128, 320])} />
        {[72, 175, 303, 372].map((x) => <Run key={x} d={line([x, 315], [x, 325])} />)}
        <Run d={line([65, 393], [65, 405]) + line([436, 264], [436, 276]) + plane(122, 314, 134, 326)} />
      </g>

      <g data-discipline="fire-fighting" color={COLORS['fire-fighting']}>
        <Run d={line([190, 111], [515, 111])} />
        <Run d={line([448, 111], [448, 61])} />
        {([[201, 111], [333, 111], [448, 61], [508, 111]] as const).map(([x, y]) => (
          <g key={x}>
            <Run d={line([x, y], [x, y, 51])} />
            <g transform={`translate(${point([x, y, 51])})`}>
              <Run d="M-6 0H6M-4 1L-2 5H2L4 1" />
            </g>
          </g>
        ))}
      </g>

      {CLASHES.map(([x, y], index) => (
        <g key={y} data-clash={index + 1} transform={`translate(${point([x, y])})`} color={COLORS['fire-fighting']} strokeWidth="1.5">
          <circle className={styles.paper} r="10" />
          <path d="M-3.5-3.5L3.5 3.5M3.5-3.5L-3.5 3.5" />
        </g>
      ))}
    </svg>
  );
}
