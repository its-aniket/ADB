'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scenes, type SceneContent } from '@/constants/scenes';
import { MILESTONES } from '../scenes/art/DeliveryArt';
import FlowOverlays, { floorLabels, services } from './FlowOverlays';
import { buildJourney, chapters, journeyDuration, studioAnchor } from './FlowJourney';
import styles from './FlowHero.module.css';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const images = {
  'building-sketch': 'Pencil and watercolour sketch of a curved building with planted terraces',
  'building-render': 'Colour rendering of the same building with curved balconies and glazed floors',
  'building-lines': 'Line drawing of the curved building showing its structure and glazing',
  'cafe-sketch': 'Pencil sketch of a workplace cafe with booth seating and woven pendant lamps',
  'cafe-photo': 'Completed workplace cafe with yellow booth seating, blue chairs, woven pendant lamps and patterned floor tiles',
};

const buildingSizes = '(max-width: 700px) 128vw, 94vw';
const officeSizes = '(max-width: 700px) 100vw, 48vw';

function ChapterTitle({ scene }: { scene: SceneContent }) {
  const [before, after] = scene.title.split(scene.emphasis);
  return <>{before}<em>{scene.emphasis}</em>{after}</>;
}

function ChapterPoints({ scene }: { scene: SceneContent }) {
  return <ul className={styles.points}>{scene.points.map(point => <li key={point}>{point}</li>)}</ul>;
}

function Milestones() {
  return (
    <div className={styles.milestoneTrack} data-flow-milestones>
      <span className={styles.milestoneFill} data-flow-milestone-fill aria-hidden="true" />
      <ol className={styles.milestones} aria-label="Delivery milestones">
        {MILESTONES.map((label, index) => (
          <li key={label} data-flow-milestone>
            <span className={styles.milestoneDot} aria-hidden="true" />
            <span className={styles.milestoneLabel}>
              {label}
              {index === MILESTONES.length - 1 && <Check size={13} data-flow-handover-tick aria-hidden="true" />}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ChapterCallouts({ scene }: { scene: SceneContent }) {
  if (scene.id === 'design') {
    return (
      <div className={styles.chapterNotes} data-flow-copy>
        <ul className={styles.mobileFloors}>
          {scene.callouts.filter(({ id }) => id in floorLabels).map(({ id, text }) => <li key={id}>{text}</li>)}
        </ul>
        <ul className={styles.designSteps}>
          {scene.callouts.filter(({ id }) => !(id in floorLabels)).map(({ id, text }) => (
            <li key={id} data-flow-design-step={id}>{text}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (scene.id === 'coordination') {
    return (
      <ul className={styles.legend + ' ' + styles.chapterNotes} data-flow-copy>
        {services.map(({ id, color }) => (
          <li key={id} style={{ '--service-color': color } as CSSProperties}>
            {scene.callouts.find(callout => callout.id === id)?.text}
          </li>
        ))}
      </ul>
    );
  }

  return scene.id === 'delivery' ? <Milestones /> : null;
}

function StudioCopy({ animated = false }: { animated?: boolean }) {
  return (
    <div className={styles.studioCopy} data-flow-copy={animated ? '' : undefined}>
      <p className={styles.eyebrow}>THE STUDIO</p>
      <h2 id={animated ? 'flow-studio-heading' : 'flow-static-studio-heading'}>
        A space should feel effortless.<br /><em>Getting there takes care.</em>
      </h2>
      <p className={styles.studioBody}>SETU Design Concepts brings architecture, interior design and project management consultancy together in one studio. Every design begins with the site, its climate, daylight and the people who use it.</p>
      <p className={styles.studioBody}>From the first idea and site study to coordinated drawings, tendering and quality checks, one accountable team carries the project through execution, testing and commissioning to final handover.</p>
      <Link href="/about-us#team" className="text-link">Meet your project partners <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  );
}

export default function FlowHero({ ready }: { ready: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = track.current;
    const pinned = stage.current;
    if (!root || !pinned) return;
    const media = gsap.matchMedia(root);
    media.add({
      motion: '(prefers-reduced-motion: no-preference) and (min-height: 540px)',
      mobile: '(max-width: 700px)',
      shortDesktop: '(width > 700px) and (540px <= height < 760px)',
    }, ({ conditions }) => {
      if (conditions?.motion) return buildJourney(root, pinned, Boolean(conditions.mobile), Boolean(conditions.shortDesktop));
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    // The intro locks the page while the browser first resolves the URL fragment.
    const hash = window.location.hash.slice(1);
    if (hash === 'studio' || scenes.some(({ id }) => id === hash)) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    }
  }, [ready]);

  return (
    <div className={styles.track} ref={track} data-ready={ready} data-flow-track>
      <section className={styles.stage} ref={stage} aria-labelledby="hero-title">
        <div className={styles.heroCopy} data-flow-hero-copy>
          <p className={styles.eyebrow}><span className="status-dot" />SPACES. DESIGN. COORDINATION.</p>
          <h1 className={styles.title} id="hero-title">
            <span className={styles.titleLine}><span>Good spaces.</span></span>
            {' '}<span className={styles.titleRow}>
              <span className={styles.titleLine}><span>Exceptional</span></span>
              {' '}<span className={styles.titleLine}><em>details.</em></span>
            </span>
          </h1>
        </div>

        <div className={styles.heroScrim} data-flow-hero-scrim aria-hidden="true" />

        <div className={styles.building} data-flow-building>
          <div className={styles.buildingEntrance}>
            <div className={styles.trees + ' ' + styles.treesBack} data-flow-trees="back">
              <Image src="/scenes/trees-back.png" fill sizes={buildingSizes} alt="" />
            </div>
            <div className={styles.exterior}>
              <Image src="/scenes/building-sketch.webp" fill sizes={buildingSizes} alt={images['building-sketch']}
                priority data-flow-sketch />
              <div className={styles.wipeImage} data-flow-render>
                <Image src="/scenes/building-render.webp" fill sizes={buildingSizes} alt={images['building-render']} loading="eager" />
              </div>
              <div className={styles.wipe} data-flow-building-wipe aria-hidden="true" />
            </div>
            <div className={styles.trees + ' ' + styles.treesFront} data-flow-trees="front">
              <Image src="/scenes/trees-front.png" fill sizes={buildingSizes} alt="" />
            </div>
            <div className={styles.buildingLines} data-flow-lines role="img" aria-label={images['building-lines']} />
            <FlowOverlays spaces={scenes[0]} design={scenes[1]} />
          </div>
        </div>

        <div className={styles.office} data-flow-office>
          <Image src="/scenes/cafe-sketch.webp" fill sizes={officeSizes} alt={images['cafe-sketch']} loading="eager" />
          <div className={styles.wipeImage} data-flow-photo>
            <Image src="/scenes/cafe-photo.webp" fill sizes={officeSizes} alt={images['cafe-photo']} loading="eager" />
          </div>
          <div className={styles.wipe} data-flow-office-wipe aria-hidden="true" />
        </div>

        {scenes.map(scene => (
          <section className={styles.chapter} key={scene.id} data-flow-chapter={scene.id}
            aria-labelledby={'flow-heading-' + scene.id}>
            <header className={styles.chapterHeader} data-flow-building-header={scene.id !== 'delivery' ? '' : undefined}>
              <div className={styles.chapterMask} aria-hidden="true">
                <p className={styles.chapterWord} data-flow-word>{chapters[scene.id].word}</p>
              </div>
              <div className={styles.chapterCopy} data-flow-copy>
                <p className={styles.eyebrow}>{scene.eyebrow}</p>
                <h2 className={styles.chapterTitle} id={'flow-heading-' + scene.id}><ChapterTitle scene={scene} /></h2>
                <p className={styles.intro}>{scene.intro}</p>
                <ChapterPoints scene={scene} />
              </div>
            </header>
            <ChapterCallouts scene={scene} />
          </section>
        ))}

        <section className={styles.studio} data-flow-chapter="studio" aria-labelledby="flow-studio-heading">
          <StudioCopy animated />
        </section>

        <div className={styles.cue} data-flow-cue>
          <a href="#spaces">See our approach <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <nav className={styles.progress} data-flow-rail aria-label="Approach chapters">
          {scenes.map(({ id, number }) => (
            <a key={id} href={'#' + id} aria-label={chapters[id].word} data-flow-progress={id}>{number}</a>
          ))}
        </nav>
      </section>

      {scenes.map(scene => {
        const { anchor, image } = chapters[scene.id];
        const extension = image === 'building-lines' ? '.png' : '.webp';
        return (
          <div key={scene.id} id={scene.id} className={styles.marker} style={{ '--anchor': anchor / journeyDuration } as CSSProperties}>
            <section className={styles.staticChapter} aria-labelledby={'flow-static-' + scene.id}>
              <p className={styles.eyebrow}>{scene.eyebrow}</p>
              <h2 id={'flow-static-' + scene.id}><ChapterTitle scene={scene} /></h2>
              <p>{scene.intro}</p>
              <div className={styles.staticImage} data-image={image}>
                <Image src={'/scenes/' + image + extension} fill sizes={buildingSizes} alt={images[image]} />
              </div>
              {scene.id === 'delivery' && <Milestones />}
              <ChapterPoints scene={scene} />
            </section>
          </div>
        );
      })}

      <div id="studio" className={styles.marker} style={{ '--anchor': studioAnchor / journeyDuration } as CSSProperties}>
        <section className={styles.staticStudio} aria-labelledby="flow-static-studio-heading">
          <StudioCopy />
          <div className={styles.staticStudioImage}>
            <Image src="/scenes/cafe-photo.webp" fill sizes={officeSizes} alt={images['cafe-photo']} />
          </div>
        </section>
      </div>
    </div>
  );
}
