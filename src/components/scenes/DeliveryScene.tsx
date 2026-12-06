'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { gsap } from 'gsap';
import { scenes } from '@/constants/scenes';
import DeliveryArt, {
  DELIVERY_BOUNDS, DELIVERY_STEPS, DeliveryMilestoneMark, DeliveryRing, MILESTONES, RING_CENTER,
  STEP_Y, TRACK_Y, milestoneX,
} from './art/DeliveryArt';
import ParallaxLayer from './ParallaxLayer';
import ScrollScene, { useSceneProgress } from './ScrollScene';
import useSceneTimeline from './useSceneTimeline';
import styles from './DeliveryScene.module.css';
import shared from './scenes.module.css';

const delivery = scenes.find(scene => scene.id === 'delivery')!;
const [titleStart, titleEnd] = delivery.title.split(delivery.emphasis);
const caption = delivery.intro.split('. ').at(-1);
const callouts = new Map(delivery.callouts.map(({ id, text }) => [id, text]));
const ringStart = 0.05;
const ringDuration = 0.5;
const imageSizes = '(max-width: 700px) 91vw, 1200px';
const mobileDrawing = `${styles.drawing} ${styles.mobileDrawing}`;

function viewBoxPosition(x: number, y: number) {
  return { left: `${100 * x / DELIVERY_BOUNDS.width}%`, top: `${100 * y / DELIVERY_BOUNDS.height}%` };
}

function buildDeliveryTimeline(tl: gsap.core.Timeline, root: HTMLElement) {
  const tween = (selector: string, vars: gsap.TweenVars, start: number) => {
    tl.to(root.querySelectorAll(selector), { ease: 'none', ...vars }, start);
  };

  tween('[data-progress-ring]', { strokeDashoffset: 0, duration: ringDuration, autoRound: false }, ringStart);
  tween('[data-timeline]', { strokeDashoffset: 0, duration: 0.15, autoRound: false }, 0.05);

  MILESTONES.forEach((_, index) => {
    const start = 0.15 + index * 0.08;
    tween(`[data-milestone="${index}"], [data-delivery-milestone-label="${index}"]`, { opacity: 1, duration: 0.07 }, start);
    tween(`[data-milestone="${index}"] [data-tick]`, { strokeDashoffset: 0, duration: 0.06, autoRound: false }, start + 0.02);
  });

  DELIVERY_STEPS.forEach(({ id }, index) => {
    const start = 0.06 + index * 0.12;
    tween(`[data-step="${id}"], [data-delivery-step-label="${id}"]`, { opacity: 1, duration: 0.09 }, start);
  });

  root.querySelectorAll('[data-delivery-point]').forEach((point, index) => {
    tl.to(point, { opacity: 1, y: 0, duration: 0.12, ease: 'none' }, index * 0.24 + 0.08);
  });

  tween('[data-delivery-handover]', { opacity: 1, duration: 0.05 }, 0.6);
  tween('[data-delivery-render]', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.27 }, 0.65);
  tween('[data-delivery-caption], [data-delivery-handover-label]', { opacity: 1, duration: 0.06 }, 0.9);
  tl.set(root, {}, 1);
}

function DeliveryContent() {
  const percentage = useRef<HTMLSpanElement>(null);
  const { subscribe } = useSceneProgress();
  useSceneTimeline(buildDeliveryTimeline);

  useEffect(() => {
    const counter = percentage.current;
    if (!counter) return;

    return subscribe(progress => {
      const fraction = Math.min(1, Math.max(0, (progress - ringStart) / ringDuration));
      const value = `${Math.round(fraction * 100)}%`;
      if (counter.textContent !== value) counter.textContent = value;
    });
  }, [subscribe]);

  return (
    <div className={shared.chapter}>
      <div className={shared.chapterCopy}>
        <p className={styles.eyebrow}>{delivery.eyebrow}</p>
        <h2>{titleStart}<em>{delivery.emphasis}</em>{titleEnd}</h2>
        <p className={`${shared.chapterIntro} ${styles.intro}`}>{delivery.intro}</p>
        <ul className={`${shared.chapterPoints} ${styles.points}`}>
          {delivery.points.map(point => <li key={point} data-delivery-point="">{point}</li>)}
        </ul>
      </div>

      <div className={styles.visual}>
        <div className={styles.tracker} data-delivery-tracker="" aria-hidden="true">
          <DeliveryArt className={`${styles.drawing} ${styles.wideDrawing}`} />
          <svg className={`${mobileDrawing} ${styles.mobileRing}`} viewBox="-183 -183 366 366" focusable="false">
            <DeliveryRing />
          </svg>
          <span className={styles.percentage} ref={percentage} style={viewBoxPosition(RING_CENTER.x, RING_CENTER.y)}>0%</span>
          <div className={styles.milestones}>
            <svg className={`${mobileDrawing} ${styles.mobileTrack}`} viewBox="0 0 100 2" preserveAspectRatio="none" focusable="false">
              <path d="M0 1H100" strokeWidth="1" opacity=".34" />
              <path data-timeline="" d="M0 1H100" pathLength="1" strokeDasharray="1" />
            </svg>
            {MILESTONES.map((label, index) => {
              const above = index % 2 === 0;

              return (
                <div className={styles.milestoneItem} key={label}>
                  <svg className={`${mobileDrawing} ${styles.mobileMark}`} viewBox="-20 -20 40 40" focusable="false">
                    <g data-milestone={index}>
                      <DeliveryMilestoneMark />
                    </g>
                  </svg>
                  <span
                    className={above ? `${styles.milestone} ${styles.milestoneAbove}` : styles.milestone}
                    data-delivery-milestone-label={index}
                    style={viewBoxPosition(milestoneX(index), TRACK_Y + (above ? -36 : 36))}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className={styles.steps}>
            {DELIVERY_STEPS.map(({ id, x, icon }) => (
              <div className={styles.stepItem} key={id}>
                <svg className={`${mobileDrawing} ${styles.mobileIcon}`} viewBox="-30 -30 60 60" focusable="false">
                  <g data-step={id}>{icon}</g>
                </svg>
                <span
                  className={`${styles.callout} ${styles.step}`}
                  data-delivery-step-label={id}
                  style={viewBoxPosition(x, STEP_Y + 43)}
                >
                  {callouts.get(id)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <figure className={styles.handover} data-delivery-handover="">
          <div className={styles.imageFrame}>
            <Image src="/scenes/building-sketch.webp" fill sizes={imageSizes} alt="" />
            <Image
              className={styles.render}
              data-delivery-render=""
              src="/scenes/building-render.webp"
              fill
              sizes={imageSizes}
              loading="eager"
              alt="Architectural rendering of a completed building with curved terraces and planted balconies"
            />
            <ParallaxLayer depth={0.5} fade={[0.65, 0.88]} className={styles.trees}>
              <Image src="/scenes/trees-front.png" fill sizes="(max-width: 700px) 100vw, 65vw" alt="" />
            </ParallaxLayer>
            <span className={`${styles.callout} ${styles.handoverLabel}`} data-delivery-handover-label="">
              {callouts.get('handover')}
            </span>
          </div>
          <figcaption className={styles.caption} data-delivery-caption="">{caption}</figcaption>
        </figure>
      </div>
    </div>
  );
}

export default function DeliveryScene() {
  return (
    <ScrollScene id="delivery" length={3.5} className={styles.scene}>
      <DeliveryContent />
    </ScrollScene>
  );
}
