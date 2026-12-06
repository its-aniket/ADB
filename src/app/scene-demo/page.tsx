'use client';

import type { gsap } from 'gsap';
import ParallaxLayer from '@/components/scenes/ParallaxLayer';
import ScrollScene from '@/components/scenes/ScrollScene';
import useSceneTimeline from '@/components/scenes/useSceneTimeline';
import styles from '@/components/scenes/scenes.module.css';

const drawing = 'M2 56H190V36H350V8H518';

function drawLine(tl: gsap.core.Timeline, root: HTMLElement) {
  const line = root.querySelector<SVGPathElement>('[data-demo-line]');
  if (!line) return;

  tl.fromTo(line, { strokeDashoffset: 1 }, {
    strokeDashoffset: 0,
    duration: 1,
    ease: 'none',
    autoRound: false,
  });
}

function DemoDrawing() {
  useSceneTimeline(drawLine);

  return (
    <svg className={styles.demoDrawing} viewBox="0 0 520 64" fill="none" strokeWidth="2" aria-hidden="true">
      <path className={styles.demoGuide} d={drawing} />
      <path className={styles.demoLine} data-demo-line d={drawing} pathLength="1" strokeDasharray="1" stroke="currentColor" />
    </svg>
  );
}

export default function SceneDemoPage() {
  return (
    <main>
      <section className={styles.spacer} aria-hidden="true" />
      <ScrollScene id="scene-demo" label="DEMO" length={3} className={styles.demo}>
        <div className={styles.demoFrame}>
          <ParallaxLayer depth={-0.3} className={styles.demoPanel}>{null}</ParallaxLayer>
          <ParallaxLayer depth={0}>
            <h1 className={styles.demoHeading}>Layers in motion.</h1>
          </ParallaxLayer>
          <DemoDrawing />
          <ParallaxLayer depth={0.6} className={styles.demoSquares}>
            <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
          </ParallaxLayer>
          <ParallaxLayer depth={0} fade={[0.4, 0.7]}>
            <p className={styles.demoCaption}>Scroll controls the drawing.</p>
          </ParallaxLayer>
        </div>
      </ScrollScene>
      <section className={styles.spacer} aria-hidden="true" />
    </main>
  );
}
