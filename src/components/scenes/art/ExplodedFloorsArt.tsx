import styles from './art.module.css';

export const FLOOR_IDS = ['terrace', 'upper', 'amenity', 'ground'] as const;

const WIDTH = 450;
const DEPTH = 165;
const FLOOR_Y = [55, 289, 523, 757];

type Point3D = readonly [x: number, y: number, z?: number];

function point([x, y, z = 0]: Point3D) {
  return `${(330 + (x - y) * Math.sqrt(3) / 2).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;
}

function line(...points: Point3D[]) {
  return `M${points.map(point).join('L')}`;
}

function plane(...points: Point3D[]) {
  return `${line(...points)}Z`;
}

function Slab() {
  return (
    <g>
      <path className={styles.paper} d={plane([0, 0], [WIDTH, 0], [WIDTH, DEPTH], [0, DEPTH])} />
      <path className={styles.wash} d={plane([0, DEPTH], [WIDTH, DEPTH], [WIDTH, 0], [WIDTH, 0, -11], [WIDTH, DEPTH, -11], [0, DEPTH, -11])} />
      <path className={styles.fine} opacity=".5" d={line([0, DEPTH, -6], [WIDTH, DEPTH, -6], [WIDTH, 0, -6])} />
    </g>
  );
}

function Post({ x, y, height = 48 }: { x: number; y: number; height?: number }) {
  return (
    <path className={styles.paper} d={plane([x, y], [x + 5, y], [x + 5, y, height], [x, y, height])} />
  );
}

function Glazing({ from, to, y, bays, height = 47 }: { from: number; to: number; y: number; bays: number; height?: number }) {
  const bay = (to - from) / bays;
  return (
    <g className={styles.fine}>
      <path className={styles.wash} d={plane([from, y], [to, y], [to, y, height], [from, y, height])} />
      <path opacity=".6" d={line([from, y, height - 10], [to, y, height - 10])} />
      {Array.from({ length: bays }, (_, index) => {
        const x = from + index * bay;
        return (
          <g key={index}>
            {index > 0 && <path d={line([x, y], [x, y, height])} />}
            <path opacity=".3" d={line([x + 8, y, 12], [x + bay - 9, y, height - 16])} />
          </g>
        );
      })}
    </g>
  );
}

function Partition({ from, to }: { from: Point3D; to: Point3D }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  return (
    <path className={styles.wash} d={plane(from, to, [x2, y2, 29], [x1, y1, 29])} />
  );
}

function Planter({ x, y, trees = false }: { x: number; y: number; trees?: boolean }) {
  const length = trees ? 81 : 53;
  return (
    <g className={styles.fine}>
      <path className={styles.wash} d={plane([x, y, 8], [x + length, y, 8], [x + length, y + 31, 8], [x, y + 31, 8])} />
      <path d={line([x, y + 31, 8], [x, y + 31], [x + length, y + 31], [x + length, y], [x + length, y, 8])} />
      {trees ? [20, 58].map((offset, index) => (
        <g key={offset} transform={`translate(${point([x + offset, y + 15, 8])}) scale(${index === 0 ? 1 : 0.83})`}>
          <path d="M0 0V-31M0-20L-7-28M0-24L8-34" />
          <path className={styles.wash} d="M-13-21C-22-23-22-34-16-37C-16-48-5-56 3-50C12-53 20-43 17-37C25-32 20-24 13-22C9-16-6-16-13-21Z" />
          <path opacity=".53" d="M-13-33Q-12-41-6-44M6-45Q13-43 13-36" />
        </g>
      )) : [12, 27, 42].map((offset) => (
        <path key={offset} transform={`translate(${point([x + offset, y + 17, 8])})`} d="M0 0Q-6-1-7-7Q-1-6 0 0Q3-10 7-10Q8-4 0 0" />
      ))}
    </g>
  );
}

function Person({ at, scale = 1 }: { at: Point3D; scale?: number }) {
  return (
    <g transform={`translate(${point(at)}) scale(${scale})`} fill="currentColor" stroke="none" opacity=".78">
      <circle cx="0" cy="-28" r="3.3" />
      <path d="M-5-22Q0-25 5-21L7-12L4-11L3-16L3-9L5 0H2L0-8L-2 0H-5L-3-10L-3-16L-5-10L-7-11Z" />
    </g>
  );
}

const FLOOR_DETAILS = {
  terrace: (
    <>
      <Glazing from={12} to={438} y={12} bays={9} height={16} />
      <path className={styles.fine} opacity=".42" d={line([10, 98], [256, 98], [256, 19])} />
      <Partition from={[299, 30]} to={[376, 30]} />
      <Partition from={[299, 30]} to={[299, 80]} />
      <path className={styles.paper} d={plane([299, 30, 29], [376, 30, 29], [376, 80, 29], [299, 80, 29])} />
      <path className={styles.wash} d={plane([376, 30, 29], [376, 80, 29], [376, 80], [376, 30])} />
      <path className={styles.wash} d={plane([299, 80, 29], [376, 80, 29], [376, 80], [299, 80])} />
      <path className={styles.fine} d={line([323, 80], [323, 80, 21], [345, 80, 21], [345, 80])} />
      <Planter x={40} y={42} trees />
      <Planter x={185} y={40} trees />
      <Planter x={384} y={100} />
      <Glazing from={9} to={441} y={158} bays={10} height={16} />
      {[9, 151, 296, 436].map((x) => <Post key={x} x={x} y={158} height={18} />)}
    </>
  ),
  upper: (
    <>
      <Glazing from={12} to={438} y={11} bays={12} />
      <Partition from={[17, 81]} to={[126, 81]} />
      <Partition from={[151, 81]} to={[247, 81]} />
      <Partition from={[274, 81]} to={[431, 81]} />
      {[100, 205, 323].map((x) => <Partition key={x} from={[x, 12]} to={[x, 81]} />)}
      {[31, 170, 288, 384].map((x) => (
        <path key={x} className={styles.fine} opacity=".52" d={plane([x, 110], [x + 39, 110], [x + 39, 134], [x, 134])} />
      ))}
      <Glazing from={14} to={438} y={154} bays={12} height={27} />
      {[14, 151, 293, 433].map((x) => <Post key={x} x={x} y={154} />)}
    </>
  ),
  amenity: (
    <>
      <Glazing from={214} to={438} y={13} bays={6} />
      <Partition from={[216, 13]} to={[216, 105]} />
      <Glazing from={218} to={438} y={107} bays={5} height={38} />
      <Planter x={372} y={120} />
      <path className={styles.fine} opacity=".44" d={line([12, 132], [202, 132], [202, 19])} />
      {[32, 177].map((x) => <Post key={x} x={x} y={33} height={55} />)}
      {[32, 177].map((x) => <Post key={x} x={x} y={113} height={55} />)}
      <path className={styles.accent} d={plane([29, 30, 55], [185, 30, 55], [185, 116, 55], [29, 116, 55])} />
      {Array.from({ length: 8 }, (_, index) => {
        const x = 35 + 20 * index;
        return <path key={x} className={styles.accent} d={line([x, 26, 56], [x, 120, 56])} />;
      })}
      <Glazing from={15} to={427} y={156} bays={10} height={12} />
    </>
  ),
  ground: (
    <>
      <Glazing from={15} to={437} y={14} bays={10} height={58} />
      <Partition from={[114, 14]} to={[114, 76]} />
      <Partition from={[355, 14]} to={[355, 78]} />
      <Glazing from={13} to={190} y={132} bays={5} height={53} />
      <Glazing from={267} to={437} y={132} bays={5} height={53} />
      {[13, 188, 266, 432].map((x) => <Post key={x} x={x} y={132} height={56} />)}
      <path className={styles.wash} d={plane([182, 124, 56], [274, 124, 56], [274, 153, 56], [182, 153, 56])} />
      <path className={styles.accent} d={line([182, 153, 56], [274, 153, 56])} />
      <path className={styles.fine} d={line([189, 136], [266, 136])} />
      <Person at={[235, 149]} />
      <Person at={[284, 157]} scale={0.83} />
      <Person at={[343, 151]} scale={0.92} />
    </>
  ),
};

export default function ExplodedFloorsArt({ className }: { className?: string }) {
  const guideCorners = [[0, DEPTH], [WIDTH, 0], [WIDTH, DEPTH]] as const;

  return (
    <svg className={className ? `${styles.art} ${className}` : styles.art} viewBox="0 0 900 1100" aria-hidden="true" focusable="false">
      <g data-guides="" className={styles.fine} strokeDasharray="4 6" opacity=".34">
        {FLOOR_Y.slice(0, -1).map((y, index) => (
          <g key={y} transform={`translate(0 ${y})`}>
            {guideCorners.map(([x, depth]) => (
              <path key={`${x}-${depth}`} d={line([x, depth, -13], [x, depth, y - FLOOR_Y[index + 1] + 51])} />
            ))}
          </g>
        ))}
      </g>
      {FLOOR_IDS.map((id, index) => (
        <g key={id} data-floor={id}>
          <g transform={`translate(0 ${FLOOR_Y[index]})`}>
            <Slab />
            {FLOOR_DETAILS[id]}
          </g>
        </g>
      ))}
    </svg>
  );
}
