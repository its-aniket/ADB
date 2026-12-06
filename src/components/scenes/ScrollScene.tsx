'use client';

import { createContext, useContext, useLayoutEffect, useMemo, useRef } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './scenes.module.css';

type ScrollSceneProps = {
  id: string;
  label?: string;
  length?: number;
  className?: string;
  children: ReactNode;
};

type ProgressListener = (progress: number) => void;

type SceneProgress = {
  stageRef: RefObject<HTMLDivElement | null>;
  subscribe: (listener: ProgressListener) => () => void;
};

const SceneContext = createContext<SceneProgress | null>(null);
let scrollTriggerRegistered = false;

export function useSceneProgress() {
  const scene = useContext(SceneContext);
  if (!scene) throw new Error('useSceneProgress must be used inside a ScrollScene.');
  return scene;
}

export default function ScrollScene({ id, label, length = 3, className, children }: ScrollSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scene = useMemo(() => {
    const listeners = new Set<ProgressListener>();
    let progress = 0;

    return {
      stageRef,
      subscribe(listener: ProgressListener) {
        listeners.add(listener);
        listener(progress);
        return () => { listeners.delete(listener); };
      },
      publish(value: number) {
        if (value === progress) return;
        progress = value;
        listeners.forEach(listener => listener(value));
      },
    };
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposeMotion: (() => void) | undefined;
    let lastProgress: number | undefined;
    let lastEntry: number | undefined;

    const setProgress = (progress: number) => {
      if (progress === lastProgress) return;
      lastProgress = progress;
      stage.style.setProperty('--p', String(progress));
      scene.publish(progress);
    };
    const setEntry = (entry: number) => {
      if (entry === lastEntry) return;
      lastEntry = entry;
      stage.style.setProperty('--in', String(entry));
    };
    const updateMotion = () => {
      disposeMotion?.();
      disposeMotion = undefined;

      if (reducedMotion.matches) {
        setProgress(1);
        setEntry(1);
      } else {
        if (!scrollTriggerRegistered) {
          gsap.registerPlugin(ScrollTrigger);
          scrollTriggerRegistered = true;
        }

        const proxy = { progress: 0 };
        let target: number | undefined;
        const easeProgress = gsap.quickTo(proxy, 'progress', {
          duration: 0.6,
          ease: 'power3.out',
          onUpdate: () => setProgress(proxy.progress),
          onComplete: () => settleProgress(),
        });

        function settleProgress() {
          if (target === undefined) return;
          easeProgress.tween.pause();
          proxy.progress = target;
          setProgress(target);
        }

        const syncProgress = (self: ScrollTrigger) => {
          if (target === self.progress) return;
          const firstUpdate = target === undefined;
          const scroll = self.scroll();
          target = self.progress;

          if (firstUpdate || scroll <= self.start - window.innerHeight || scroll >= self.end + window.innerHeight) {
            settleProgress();
          } else {
            easeProgress(target, proxy.progress);
          }
        };

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(1, section.clientHeight - stage.offsetHeight)}`,
          onUpdate: syncProgress,
          onRefresh: syncProgress,
        });
        syncProgress(trigger);

        const syncEntry = (self: ScrollTrigger) => {
          setEntry(self.progress);
        };
        const entryTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'top 35%',
          onUpdate: syncEntry,
          onRefresh: syncEntry,
        });
        syncEntry(entryTrigger);

        // Treat contact with the viewport edge as offscreen.
        const visibility = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) settleProgress();
        }, { rootMargin: '-1px 0px' });
        visibility.observe(section);

        disposeMotion = () => {
          visibility.disconnect();
          trigger.kill();
          entryTrigger.kill();
          easeProgress.tween.kill();
        };
      }

      // ScrollTrigger also refreshes on window resize.
      if (scrollTriggerRegistered) ScrollTrigger.refresh(true);
    };

    updateMotion();
    reducedMotion.addEventListener('change', updateMotion);

    return () => {
      reducedMotion.removeEventListener('change', updateMotion);
      disposeMotion?.();
      stage.style.removeProperty('--p');
      stage.style.removeProperty('--in');
    };
  }, [length, scene]);

  const style: CSSProperties & { '--scene-length': number } = { '--scene-length': length };

  return (
    <section id={id} ref={sectionRef} aria-label={label} className={className ? `${styles.scene} ${className}` : styles.scene} style={style}>
      <div className={styles.stage} ref={stageRef}>
        <div className={styles.content}>
          {label && <span className={styles.label} aria-hidden="true">{label}</span>}
          <SceneContext.Provider value={scene}>{children}</SceneContext.Provider>
        </div>
      </div>
    </section>
  );
}
