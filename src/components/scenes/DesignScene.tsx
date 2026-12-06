'use client';

import Image from 'next/image';
import type { gsap } from 'gsap';
import { scenes } from '@/constants/scenes';
import ExplodedFloorsArt, { FLOOR_IDS } from './art/ExplodedFloorsArt';
import ParallaxLayer from './ParallaxLayer';
import ScrollScene from './ScrollScene';
import useSceneTimeline from './useSceneTimeline';
import styles from './DesignScene.module.css';
import shared from './scenes.module.css';

const scene = scenes.find(({ id }) => id === 'design')!;
const calloutText = new Map(scene.callouts.map(({ id, text }) => [id, text]));
const emphasisStart = scene.title.indexOf(scene.emphasis);
const officeSizes = '(max-width: 700px) 91vw, 1200px';

// Y coordinates refer to the right tip of each slab in the 900 × 1100 viewBox.
const floorDetails = {
  terrace: { callout: 'terrace', y: 280, assembledY: 300 },
  upper: { callout: 'upper-floors', y: 514, assembledY: 144 },
  amenity: { callout: 'amenity-level', y: 748, assembledY: -12 },
  ground: { callout: 'active-ground-floor', y: 982, assembledY: -168 },
};

function buildDesignTimeline(timeline: gsap.core.Timeline, root: HTMLElement) {
  const targets = (selector: string) => root.querySelectorAll(selector);

  FLOOR_IDS.forEach((id, index) => {
    const { callout, assembledY } = floorDetails[id];
    const start = 0.05 + index * 0.015;
    const move = { ease: 'power2.inOut', duration: 0.35 - start };

    timeline.fromTo(targets(`[data-floor="${id}"]`), { y: assembledY }, { ...move, y: 0 }, start);
    timeline.fromTo(targets(`[data-design-anchor="${id}"]`), { yPercent: (assembledY / 1100) * 100 }, {
      ...move,
      yPercent: 0,
    }, start);
    timeline.fromTo(targets(`[data-design-callout="${callout}"]`), { opacity: 0 }, {
      opacity: 1,
      duration: 0.065,
    }, 0.15 + index * 0.04);
  });

  timeline
    .fromTo(targets('[data-design-floors]'), { yPercent: -4.5 }, { yPercent: 0, duration: 0.3, ease: 'power2.inOut' }, 0.05)
    .fromTo(targets('[data-guides]'), { opacity: 0 }, { opacity: 0.34, duration: 0.19 }, 0.12)
    .to(targets('[data-design-floors]'), { opacity: 0, scale: 0.94, duration: 0.1, ease: 'power1.in' }, 0.4)
    .fromTo(targets('[data-design-office]'), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: 'power1.out' }, 0.45)
    .fromTo(targets('[data-design-sketch]'), { scale: 1.06 }, { scale: 1, duration: 0.1 }, 0.45)
    .fromTo(targets('[data-design-callout="concept-sketch"]'), { opacity: 0 }, { opacity: 1, duration: 0.045 }, 0.455)
    .fromTo(targets('[data-design-photo]'), { clipPath: 'inset(0% 100% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'none',
    }, 0.6)
    .set(targets('[data-design-wipe]'), { opacity: 1 }, 0.6)
    .fromTo(targets('[data-design-wipe]'), { xPercent: 0 }, {
      xPercent: 100, duration: 0.3, ease: 'none',
    }, 0.6)
    .fromTo(targets('[data-design-callout="design-development"]'), { opacity: 0 }, {
      opacity: 1, duration: 0.06,
    }, 0.6)
    .to(targets('[data-design-callout="concept-sketch"]'), { opacity: 0, duration: 0.08 }, 0.63)
    .to(targets('[data-design-callout="design-development"]'), { opacity: 0, duration: 0.045 }, 0.89)
    .fromTo(targets('[data-design-callout="final-execution"]'), { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.9);

  targets('[data-design-point]').forEach((point, index) => {
    timeline.fromTo(point, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.13 + index * 0.24);
  });

  // Keep the scrubbed duration at one even when the final point finishes early.
  timeline.set(root, {}, 1);
}

function DesignContent() {
  useSceneTimeline(buildDesignTimeline);

  return (
    <div className={`${shared.chapter} ${styles.layout}`}>
      <div className={`${shared.chapterCopy} ${styles.copy}`}>
        <p className={styles.eyebrow}>{scene.eyebrow}</p>
        <h2>
          {scene.title.slice(0, emphasisStart)}
          <em>{scene.emphasis}</em>
          {scene.title.slice(emphasisStart + scene.emphasis.length)}
        </h2>
        <p className={`${shared.chapterIntro} ${styles.intro}`}>{scene.intro}</p>
        <ul className={`${shared.chapterPoints} ${styles.points}`}>
          {scene.points.map(point => <li key={point} data-design-point>{point}</li>)}
        </ul>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.floors} data-design-floors>
          <ExplodedFloorsArt />
          {FLOOR_IDS.map(id => {
            const { callout, y } = floorDetails[id];
            return (
              <div key={id} className={styles.floorAnchor} data-design-anchor={id}>
                <span className={`${styles.callout} ${styles.floorCallout}`} data-design-callout={callout} style={{ top: `${(y / 1100) * 100}%` }}>
                  {calloutText.get(callout)}
                </span>
              </div>
            );
          })}
        </div>

        <div className={styles.office} data-design-office>
          <div className={styles.sketch} data-design-sketch>
            <ParallaxLayer className={styles.rasterLayer} depth={0.012}>
              <Image src="/scenes/office-sketch.webp" alt="" fill sizes={officeSizes} />
            </ParallaxLayer>
          </div>
          <div className={styles.photo} data-design-photo>
            <ParallaxLayer className={styles.rasterLayer} depth={0.028}>
              <Image src="/scenes/office-photo.webp" alt="" fill sizes={officeSizes} loading="eager" />
            </ParallaxLayer>
          </div>
          <div className={styles.wipe} data-design-wipe />
          {['concept-sketch', 'design-development', 'final-execution'].map(id => (
            <span className={`${styles.callout} ${styles.officeCallout}`} key={id} data-design-callout={id}>
              {calloutText.get(id)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DesignScene() {
  return (
    <ScrollScene id="design" length={3.5} className={styles.scene}>
      <DesignContent />
    </ScrollScene>
  );
}
