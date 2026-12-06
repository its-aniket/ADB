'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { useSceneProgress } from './ScrollScene';

export default function useSceneTimeline(build: (tl: gsap.core.Timeline, root: HTMLElement) => void) {
  const { stageRef, subscribe } = useSceneProgress();

  useEffect(() => {
    const root = stageRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ paused: true });
      build(timeline, root);
      return subscribe(progress => timeline.totalProgress(progress, true));
    }, root);

    return () => { context.revert(); };
  }, [build, stageRef, subscribe]);
}
