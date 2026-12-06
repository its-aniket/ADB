'use client';

import type { gsap } from 'gsap';
import { scenes } from '@/constants/scenes';
import CeilingServicesArt, { CEILING_BOUNDS, DISCIPLINE_IDS } from './art/CeilingServicesArt';
import ScrollScene from './ScrollScene';
import useSceneTimeline from './useSceneTimeline';
import styles from './CoordinationScene.module.css';
import shared from './scenes.module.css';

const scene = scenes.find(({ id }) => id === 'coordination')!;
const [titleBefore, titleAfter] = scene.title.split(scene.emphasis);

const serviceTimings = {
  hvac: [0.10, 0.30],
  electrical: [0.25, 0.45],
  plumbing: [0.40, 0.60],
  'fire-fighting': [0.55, 0.72],
} as const;

// Positions use the diagram's SVG coordinates.
const calloutPositions: Record<string, readonly [number, number]> = {
  structure: [585, 44],
  hvac: [863, 443],
  electrical: [373, 456],
  plumbing: [325, 341],
  'fire-fighting': [805, 275],
  'clash-resolved': [667, 610],
};

const clashPositions = [[606.4, 320.5], [509.4, 376.5], [690.4, 272]] as const;

function viewBoxPosition([x, y]: readonly [number, number]) {
  return {
    left: `${100 * (x - CEILING_BOUNDS.x) / CEILING_BOUNDS.width}%`,
    top: `${100 * (y - CEILING_BOUNDS.y) / CEILING_BOUNDS.height}%`,
  };
}

function buildTimeline(timeline: gsap.core.Timeline, root: HTMLElement) {
  const select = (selector: string) => [...root.querySelectorAll(selector)];
  const clashes = select('[data-clash]');
  const clashGlyphs = select('[data-clash] > *');

  timeline.fromTo(select('[data-coordination-callout="structure"]'), { opacity: 0 }, {
    opacity: 1, duration: 0.08, ease: 'none',
  }, 0);

  for (const [id, [start, end]] of Object.entries(serviceTimings)) {
    const service = `[data-discipline="${id}"]`;
    timeline
      .fromTo(select(service), { opacity: 0 }, {
        opacity: 1, duration: 0.04, ease: 'none',
      }, start)
      .fromTo(select(`${service} [pathLength]`), { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, duration: end - start, ease: 'none', autoRound: false,
      }, start)
      .fromTo(select(`[data-coordination-legend="${id}"]`), { opacity: 0.52 }, {
        opacity: 1, duration: end - start, ease: 'none',
      }, start)
      .fromTo(select(`[data-coordination-callout="${id}"]`), { opacity: 0 }, {
        opacity: 1, duration: 0.08, ease: 'none',
      }, end - 0.08);
  }

  timeline
    .fromTo(clashes, { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.62)
    .fromTo(clashGlyphs, { scale: 0.55, transformOrigin: '50% 50%' }, {
      scale: 1.18, duration: 0.04,
    }, 0.62)
    .to(clashGlyphs, { scale: 0.92, duration: 0.03 }, 0.66)
    .to(clashes, { opacity: 0.65, duration: 0.03 }, 0.66)
    .to(clashGlyphs, { scale: 1, duration: 0.06 }, 0.69)
    .to(clashes, { opacity: 1, duration: 0.06 }, 0.69)
    .to(clashGlyphs, { scale: 0.42, duration: 0.08 }, 0.80)
    .to(clashes, { opacity: 0, duration: 0.08 }, 0.80)
    .fromTo(select('[data-coordination-check]'), { opacity: 0, scale: 0.6 }, {
      opacity: 1, scale: 1, duration: 0.10,
    }, 0.85)
    .fromTo(select('[data-coordination-callout="clash-resolved"]'), { opacity: 0 }, {
      opacity: 1, duration: 0.09, ease: 'none',
    }, 0.86);

  const points = select('[data-coordination-point]');
  points.forEach((point, index) => {
    timeline.fromTo(point, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.15 + index * 0.24);
  });
  timeline.set(root, {}, 1);
}

function CoordinationContent() {
  useSceneTimeline(buildTimeline);

  return (
    <div className={shared.chapter}>
      <div className={shared.chapterCopy}>
        <p className={styles.eyebrow}>{scene.eyebrow}</p>
        <h2 className={styles.heading}>{titleBefore}<em>{scene.emphasis}</em>{titleAfter}</h2>
        <p className={`${shared.chapterIntro} ${styles.intro}`}>{scene.intro}</p>
        <ul className={`${shared.chapterPoints} ${styles.points}`} role="list">
          {scene.points.map((point) => <li key={point} data-coordination-point="">{point}</li>)}
        </ul>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.artboard}>
          <div className={styles.camera}>
            <CeilingServicesArt className={styles.diagram} />
            {clashPositions.map((position, index) => (
              <span key={position[0]} className={styles.check} data-coordination-check={index + 1} style={viewBoxPosition(position)} />
            ))}
            {scene.callouts.map(({ id, text }) => (
              <span key={id} className={styles.callout} data-coordination-callout={id} style={viewBoxPosition(calloutPositions[id])}>
                {text}
              </span>
            ))}
          </div>
        </div>

        <ul className={styles.legend}>
          {DISCIPLINE_IDS.map((id) => (
            <li key={id} data-coordination-legend={id}>{scene.callouts.find((callout) => callout.id === id)?.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CoordinationScene() {
  return (
    <div className={styles.transition}>
      <ScrollScene id={scene.id} length={3} className={styles.scene}>
        <CoordinationContent />
      </ScrollScene>
    </div>
  );
}
