'use client';

import Image from 'next/image';
import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { scenes } from '@/constants/scenes';
import ParallaxLayer from './ParallaxLayer';
import ScrollScene from './ScrollScene';
import SitePlanArt, { CALLOUT_POSITIONS, SITE_PLAN_BOUNDS, SUN_PATH } from './art/SitePlanArt';
import useSceneTimeline from './useSceneTimeline';
import styles from './SpacesScene.module.css';
import shared from './scenes.module.css';

gsap.registerPlugin(MotionPathPlugin);

const scene = scenes.find(({ id }) => id === 'spaces')!;
const calloutPositions: Partial<Record<string, { x: number; y: number }>> = CALLOUT_POSITIONS;
const calloutStart = {
  'east-morning-sun': 0.15,
  context: 0.23,
  access: 0.34,
  'prevailing-wind': 0.57,
  'green-surroundings': 0.68,
  'west-evening-sun': 0.73,
} satisfies Record<keyof typeof CALLOUT_POSITIONS, number>;
const treeSizes = '(max-width: 700px) 92vw, 61vw';

function drawStroke(
  timeline: gsap.core.Timeline,
  path: SVGPathElement,
  start: number,
  duration: number,
) {
  // The SVG normalizes the environmental paths, while leader lines use viewBox units.
  const normalizedLength = path.getAttribute('pathLength');
  const length = normalizedLength ? Number(normalizedLength) : path.getTotalLength();
  const gapInset = normalizedLength ? 0.015 : 2;
  const dash = length + 2 * gapInset;
  // Start inside the gap so a round cap cannot show before the line begins.
  gsap.set(path, {
    strokeDasharray: `${dash} ${dash}`,
    strokeDashoffset: dash + gapInset,
    autoRound: false,
  });
  timeline.to(path, {
    strokeDashoffset: 0,
    duration,
    ease: 'none',
    autoRound: false,
  }, start);
}

function buildTimeline(timeline: gsap.core.Timeline, root: HTMLElement) {
  timeline.fromTo('[data-layer="road"]', { opacity: 0.25, y: 11 }, {
    opacity: 1, y: 0, duration: 0.22, ease: 'power1.out',
  }, 0);
  timeline.fromTo('[data-layer="context"]', { opacity: 0.1, y: 15 }, {
    opacity: 0.55, y: 0, duration: 0.25, ease: 'power1.out',
  }, 0);
  const plot = root.querySelector<SVGPathElement>('[data-plot]');
  if (plot) drawStroke(timeline, plot, 0, 0.25);

  const sunPath = root.querySelector<SVGPathElement>('[data-sun-path]');
  if (sunPath) drawStroke(timeline, sunPath, 0.15, 0.65);
  timeline.to('[data-sun]', {
    motionPath: { path: SUN_PATH },
    duration: 0.65,
    ease: 'none',
  }, 0.15);
  timeline.from('[data-sun-path] + path', { opacity: 0, duration: 0.06 }, 0.74);

  root.querySelectorAll('[data-wind] > g').forEach((arrow, index) => {
    const [shaft, tip] = arrow.querySelectorAll<SVGPathElement>('path');
    const start = 0.35 + index * 0.115;
    drawStroke(timeline, shaft, start, 0.087);
    drawStroke(timeline, tip, start + 0.087, 0.028);
  });

  for (const [id, start] of Object.entries(calloutStart)) {
    const leader = root.querySelector<SVGPathElement>(`[data-callout="${id}"] path`);
    if (leader) drawStroke(timeline, leader, start, 0.11);
    timeline.from(`[data-callout="${id}"] circle`, { opacity: 0, duration: 0.05 }, start);
    timeline.from(`[data-spaces-label="${id}"]`, {
      opacity: 0, duration: 0.09, ease: 'power1.out',
    }, start + 0.08);
  }

  timeline.fromTo('[data-trees="back"]', { y: -6 }, { y: 0, duration: 1, ease: 'none' }, 0);
  timeline.fromTo('[data-trees="mid"]', { y: 10 }, { y: 0, duration: 1, ease: 'none' }, 0);
  timeline.fromTo('[data-trees="front"]', { y: 24 }, { y: 0, duration: 1, ease: 'none' }, 0);
  timeline.from('[data-spaces-point]', {
    opacity: 0, y: 5, duration: 0.13, stagger: 0.25, ease: 'power1.out',
  }, 0.12);
}

function SpacesContent() {
  useSceneTimeline(buildTimeline);
  const [beforeEmphasis, afterEmphasis] = scene.title.split(scene.emphasis);

  return (
    <div className={shared.chapter}>
      <div className={`${shared.chapterCopy} ${styles.copy}`}>
        <p className={styles.eyebrow}>{scene.eyebrow}</p>
        <h2>{beforeEmphasis}<em>{scene.emphasis}</em>{afterEmphasis}</h2>
        <p className={`${shared.chapterIntro} ${styles.intro}`}>{scene.intro}</p>
        <ul className={`${shared.chapterPoints} ${styles.points}`}>
          {scene.points.map(point => <li key={point} data-spaces-point="">{point}</li>)}
        </ul>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.camera}>
          <ParallaxLayer depth={-0.2} className={`${styles.trees} ${styles.treesBack}`}>
            <Image src="/scenes/trees-back.png" alt="" width={2400} height={700} sizes={treeSizes} />
          </ParallaxLayer>
          <SitePlanArt className={styles.drawing} />
          <ParallaxLayer depth={0.5} className={`${styles.trees} ${styles.treesFront}`}>
            <Image src="/scenes/trees-front.png" alt="" width={2400} height={700} sizes={treeSizes} />
          </ParallaxLayer>
          {scene.callouts.map(({ id, text }) => {
            const position = calloutPositions[id];
            if (!position) return null;

            return (
              <span
                key={id}
                data-spaces-label={id}
                className={styles.callout}
                style={{
                  left: `${100 * (position.x - SITE_PLAN_BOUNDS.x) / SITE_PLAN_BOUNDS.width}%`,
                  top: `${100 * (position.y - SITE_PLAN_BOUNDS.y) / SITE_PLAN_BOUNDS.height}%`,
                }}
              >
                <span>{text}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function SpacesScene() {
  return (
    <ScrollScene id="spaces" length={3} className={styles.scene}>
      <SpacesContent />
    </ScrollScene>
  );
}
