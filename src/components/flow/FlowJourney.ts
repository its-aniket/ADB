import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MILESTONES } from '../scenes/art/DeliveryArt';
import { deliveryWindow, services } from './FlowOverlays';
import styles from './FlowHero.module.css';

export const chapters = {
  spaces: { enter: 6, leave: 21, anchor: 17, word: 'Spaces', image: 'building-sketch' },
  design: { enter: 24, leave: 40, anchor: 34.5, word: 'Design', image: 'building-render' },
  coordination: { enter: 42.92, leave: 62, anchor: 52, word: 'Coordination', image: 'building-lines' },
  delivery: { enter: 70.85, leave: 87, anchor: 74, word: 'Delivery', image: 'office-photo' },
} as const;

const swapDuration = 2.6;
const studioEnter = chapters.delivery.leave + swapDuration + 0.05;
export const studioAnchor = 99.85;
export const journeyDuration = 100;

const spacesArtEnter = 7.8;
const spacesArtFade = 2.3;

function fitSpaceNote(note: DOMRect, bounds: DOMRect, obstacles: DOMRect[]) {
  const clampX = gsap.utils.clamp(bounds.left, bounds.right - note.width);
  const clampY = gsap.utils.clamp(bounds.top, bounds.bottom - note.height);
  const left = clampX(note.left);
  const top = clampY(note.top);
  const gap = 8;
  const columns = [left, ...obstacles.flatMap(box => [box.left - note.width - gap, box.right + gap])];
  const rows = [top, ...obstacles.flatMap(box => [box.top - note.height - gap, box.bottom + gap])];
  let best = new DOMRect(left, top, note.width, note.height);
  let nearest = Infinity;

  // A clear position is either the clamped original or against an obstacle edge.
  for (const column of columns) {
    for (const row of rows) {
      const x = clampX(column);
      const y = clampY(row);
      const distance = (x - left) ** 2 + (y - top) ** 2;
      if (distance >= nearest || obstacles.some(box =>
        x < box.right + gap && x > box.left - note.width - gap &&
        y < box.bottom + gap && y > box.top - note.height - gap)) continue;
      best = new DOMRect(x, y, note.width, note.height);
      nearest = distance;
    }
  }
  return best;
}

function spaceLeader(label: DOMRect, anchor: DOMPoint, toArt: DOMMatrix) {
  const side = anchor.x < label.left || anchor.x > label.right;
  const edgeX = gsap.utils.clamp(label.left, label.right, anchor.x);
  const edgeY = gsap.utils.clamp(label.top, label.bottom, anchor.y);
  const start = new DOMPoint(
    side ? edgeX + gsap.utils.clamp(-5, 5, (anchor.x - edgeX) / 2) : label.left + label.width / 2,
    side ? label.top + label.height / 2 : edgeY + gsap.utils.clamp(-5, 5, (anchor.y - edgeY) / 2),
  ).matrixTransform(toArt);
  const end = anchor.matrixTransform(toArt);
  const elbow = side ? `H${(start.x + end.x) / 2}` : `V${(start.y + end.y) / 2}`;
  return `M${start.x} ${start.y}${elbow}L${end.x} ${end.y}`;
}

function prepareSpaceNotes(stage: HTMLElement, building: HTMLElement, shortDesktop: boolean, artInset: number) {
  const art = building.querySelector<HTMLElement>('[data-flow-spaces-art]')!;
  const svg = art.querySelector('svg')!;
  const chapter = stage.querySelector('[data-flow-chapter="spaces"]')!;
  const word = chapter.querySelector('[data-flow-word]')!;
  const copy = chapter.querySelector('[data-flow-copy]')!;
  const wordText = document.createRange();
  wordText.selectNodeContents(word);
  const leaderClass = shortDesktop ? styles.shortLeader : styles.desktopLeader;
  const leaders = [...svg.querySelectorAll<SVGPathElement>('.' + leaderClass)];
  const notes = [...art.querySelectorAll('li')].map((label, index) => {
    const leader = leaders[index];
    return {
      label, leader,
      path: leader.getAttribute('d')!,
      anchor: leader.getPointAtLength(leader.getTotalLength()),
      x: 0, y: 0,
    };
  });

  return {
    layout() {
      const toViewport = svg.getScreenCTM();
      if (!toViewport) return;
      const toArt = toViewport.inverse();
      const scale = Number(gsap.getProperty(building, 'scaleX'));
      const frame = stage.getBoundingClientRect();
      const top = Math.max(frame.top, toViewport.f + artInset * svg.getBoundingClientRect().height);
      const leftInset = 64.5;
      const edgeInset = 24.5;
      const safe = new DOMRect(frame.left + leftInset, top, frame.width - leftInset - edgeInset, frame.bottom - top - edgeInset);
      const mask = word.parentElement!.getBoundingClientRect();
      const text = wordText.getBoundingClientRect();
      const copyBox = copy.getBoundingClientRect();
      const obstacles = [
        new DOMRect(text.left, mask.top, text.width, mask.height),
        // Include the copy's entrance and exit offsets while the callouts are visible.
        new DOMRect(copyBox.left, copyBox.top - Number(gsap.getProperty(copy, 'y')) - 15, copyBox.width, copyBox.height + 30),
      ];
      const boxes = notes.map(({ label }) => label.getBoundingClientRect());

      notes.forEach((note, index) => {
        const box = boxes[index];
        const preferred = new DOMRect(box.left - note.x * scale, box.top - note.y * scale, box.width, box.height);
        const fitted = fitSpaceNote(preferred, safe, obstacles);
        note.x = (fitted.left - preferred.left) / scale;
        note.y = (fitted.top - preferred.top) / scale;
        note.label.style.translate = `${note.x}px ${note.y}px`;
        note.leader.setAttribute('d', note.x || note.y
          ? spaceLeader(fitted, note.anchor.matrixTransform(toViewport), toArt)
          : note.path);
        obstacles.push(fitted);
      });
    },
    restore() {
      notes.forEach(({ label, leader, path }) => {
        label.style.removeProperty('translate');
        leader.setAttribute('d', path);
      });
    },
  };
}

export function buildJourney(track: HTMLElement, stage: HTMLElement, mobile: boolean, shortDesktop: boolean) {
  const select = gsap.utils.selector(stage);
  const building = stage.querySelector<HTMLElement>('[data-flow-building]')!;
  const office = stage.querySelector<HTMLElement>('[data-flow-office]')!;
  const cue = stage.querySelector<HTMLElement>('[data-flow-cue]')!;
  const rail = stage.querySelector<HTMLElement>('[data-flow-rail]')!;
  const studio = stage.querySelector<HTMLElement>('[data-flow-chapter="studio"]')!;
  const paper = getComputedStyle(stage).getPropertyValue('--paper').trim();
  const windowPosition = { x: deliveryWindow.x / 1000, y: deliveryWindow.y / 562.5 };

  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  const to = (target: string | HTMLElement | SVGElement, vars: gsap.TweenVars, time: number) =>
    timeline.to(typeof target === 'string' ? select(target) : target, vars, time);
  const archCenter = {
    x: () => stage.clientWidth * (mobile ? 0.5 : 0.712),
    y: () => stage.clientHeight * (mobile ? 0.204 : 0.416),
  };
  const archX = () => archCenter.x() - office.offsetLeft - office.offsetWidth / 2;
  const archY = () => archCenter.y() - office.offsetTop - office.offsetHeight / 2;
  const archRadius = () => `${office.offsetWidth / 2}px`;
  const archScale = () => stage.clientWidth * (mobile ? 0.70 : 0.38) / office.offsetWidth;
  const buildingX = () => -(mobile ? 0.08 : 0.037) * building.offsetWidth;
  const windowZoom = mobile ? 2.65 : 2.4;
  const windowScale = () => building.offsetWidth * windowZoom * deliveryWindow.width / 1000 / office.offsetWidth;

  const buildingHeaders = shortDesktop ? select('[data-flow-building-header]') as HTMLElement[] : [];
  const artInset = 0.08;
  const spaceNotes = mobile ? undefined : prepareSpaceNotes(stage, building, shortDesktop, shortDesktop ? artInset : 0);
  const shortArtRight = 0.948;
  // Allow for the incoming copy's 15px offset and leave at least 20px below both columns.
  const artTop = () => Math.max(...buildingHeaders.map(header => header.offsetTop + header.offsetHeight)) + 36;
  const shortArtWidth = () => {
    // Fit the lowest annotation (at y=444 on the 1000-unit art grid) above the viewport edge.
    const availableHeight = stage.clientHeight - artTop() - 24;
    return Math.min(stage.clientWidth * 0.98, availableHeight / (0.444 - artInset * 9 / 16));
  };

  function swap(selector: string, enter: number, leave?: number) {
    const word = selector + ' [data-flow-word]';
    const copy = selector + ' [data-flow-copy]';
    timeline.set(select(selector), { visibility: 'visible' }, enter);
    timeline.fromTo(select(word), { yPercent: 104 }, { yPercent: 0, duration: swapDuration, ease: 'power2.out' }, enter);
    timeline.fromTo(select(copy), { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: swapDuration, ease: 'power1.out' }, enter);
    if (leave === undefined) return;
    to(word, { yPercent: -104, duration: swapDuration, ease: 'power1.in' }, leave);
    to(copy, { y: -15, opacity: 0, duration: swapDuration }, leave);
    timeline.set(select(selector), { visibility: 'hidden' }, leave + swapDuration);
  }

  function wipe(layer: string, line: string, start: number, length: number) {
    to(layer, { clipPath: 'inset(0% 0% 0% 0%)', duration: length }, start);
    to(line, { opacity: 1, duration: 0.7 }, start);
    to(line, { xPercent: 100, duration: length }, start);
    to(line, { opacity: 0, duration: 0.7 }, start + length - 0.7);
  }

  for (const [id, { enter, leave }] of Object.entries(chapters)) {
    swap('[data-flow-chapter="' + id + '"]', enter, leave);
  }
  swap('[data-flow-chapter="studio"]', studioEnter);

  to('[data-flow-hero-copy]', { y: mobile ? -42 : -88, autoAlpha: 0, duration: 5.5 }, 0.5);
  if (!mobile) to('[data-flow-hero-scrim]', { autoAlpha: 0, duration: 5.5 }, 0.5);
  to(cue, { y: 12, autoAlpha: 0, duration: 4.5 }, 0);
  const spacesPose: gsap.TweenVars = shortDesktop ? {
    x: () => stage.clientWidth - shortArtWidth() * shortArtRight - building.offsetLeft,
    y: () => artTop() - shortArtWidth() * artInset * 9 / 16 - building.offsetTop,
    scale: () => shortArtWidth() / building.offsetWidth,
    '--chapter-art-inset': artInset * 100 + '%',
    '--art-fade-left': '0%',
    '--art-fade-right': shortArtRight * 100 + '%',
    '--art-fade-bottom': '100%',
    duration: 6, ease: 'power1.inOut',
  } : {
    x: buildingX,
    y: () => stage.clientHeight * (mobile ? 0.331 : 0.252) - building.offsetTop,
    ...(mobile && { '--art-progress': 1 }),
    ...(!mobile && {
      '--chapter-art-inset': '0%',
      '--art-fade-left': '0%',
      '--art-fade-right': '100%',
      '--art-fade-bottom': '100%',
    }),
    scale: mobile ? 1 : 0.88, duration: 6, ease: 'power1.inOut',
  };
  if (mobile) {
    to(building, spacesPose, 0);
  } else {
    // Resolve the desktop start from CSS again when ScrollTrigger refreshes.
    timeline.fromTo(building, { transform: 'var(--hero-art-transform)' }, spacesPose, 0);
  }
  if (mobile) {
    to('[data-flow-trees="back"]', { yPercent: -12, opacity: 0.4, duration: 12 }, 0);
    to('[data-flow-trees="front"]', { yPercent: 15, opacity: 0.56, duration: 12 }, 0);
  } else {
    to('[data-flow-trees="back"]', { yPercent: -12, duration: 12 }, 0);
    to('[data-flow-trees="front"]', { yPercent: 15, duration: 12 }, 0);
    to('[data-flow-trees="back"]', { opacity: 0.4, duration: 6 }, 0);
    to('[data-flow-trees="front"]', { opacity: 0.56, duration: 6 }, 0);
  }
  to(rail, { autoAlpha: 1, duration: 1.4 }, chapters.spaces.enter);

  to('[data-flow-spaces-art]', { opacity: 1, duration: 2 }, spacesArtEnter);
  to('[data-flow-sun]', { strokeDashoffset: 0, duration: 7 }, 8);
  to('[data-flow-spaces-art]', { opacity: 0, duration: spacesArtFade }, chapters.spaces.leave);
  to('[data-flow-trees]', { opacity: 0, duration: 5 }, 23);
  wipe('[data-flow-render]', '[data-flow-building-wipe]', 25, 8);
  timeline.set(select('[data-flow-sketch]'), { opacity: 0 }, 33);
  to('[data-flow-design-step="concept-sketch"]', { opacity: 0.65, duration: 2 }, 25);
  to('[data-flow-design-step="design-development"]', { opacity: 1, duration: 2 }, 25);
  to('[data-flow-design-step="design-development"]', { opacity: 0.65, duration: 2 }, 34);
  to('[data-flow-design-step="final-execution"]', { opacity: 1, duration: 2 }, 34);
  to('[data-flow-floor-labels]', { opacity: 1, duration: 3 }, 31);
  to('[data-flow-floor-labels]', { opacity: 0, duration: 2 }, 39);

  // Both opaque exterior images are off before the palette moves away from paper.
  to('[data-flow-render]', { opacity: 0, duration: 4 }, 38);
  to('[data-flow-lines]', { opacity: 1, duration: 4 }, 38);
  to(stage, {
    '--rail-ink': '#f3e6d6', '--rail-active': '#d4a84c',
    backgroundColor: '#3a0d10', duration: 2.2, ease: 'power1.out',
  }, 42);
  // Switching ink at the midpoint keeps the drawing legible across the palette change.
  timeline.set(stage, { '--trace-ink': '#f3e6d6' }, 42.65);
  if (!mobile && !shortDesktop) {
    to(building, {
      x: () => -0.086 * building.offsetWidth,
      y: () => stage.clientHeight * 0.235 - building.offsetTop,
      scale: 0.96, duration: 4.8, ease: 'power1.inOut',
    }, 42);
  }
  to('[data-flow-services]', { opacity: 1, duration: 1 }, 45);
  services.slice(1).forEach(({ id }, index) => {
    to('[data-flow-route="' + id + '"]', { strokeDashoffset: 0, duration: 6 }, 45.3 + index * 1.45);
  });
  to('[data-flow-sprinklers]', { opacity: 1, duration: 2.5 }, 53);
  to('[data-flow-clash-ring]', { opacity: 1, duration: 1.3 }, 54);
  timeline.set(select('[data-flow-fire-detour]'), { strokeDashoffset: 0 }, 57.5);
  to('[data-flow-fire-clash], [data-flow-clash-ring]', { opacity: 0, duration: 1.8 }, 57.5);
  to('[data-flow-fire-resolved]', { opacity: 1, duration: 1.8 }, 57.5);
  to('[data-flow-clash-pointer], [data-flow-clash-label]', { opacity: 1, duration: 1.5 }, 59.1);

  to('[data-flow-services], [data-flow-clash-label]', { opacity: 0, duration: 2.4 }, 62);
  to('[data-flow-window]', { opacity: 1, duration: 1.6 }, 63);
  to(stage, {
    '--rail-ink': '#2a1a1b', '--rail-active': '#a87b2f',
    backgroundColor: paper, duration: 4,
  }, 64);
  timeline.set(stage, { '--trace-ink': '#57372c' }, 66);
  const windowZoomStart = shortDesktop ? chapters.coordination.leave + swapDuration : 63.8;
  to(building, {
    scale: windowZoom,
    x: () => archCenter.x() - building.offsetLeft - building.offsetWidth * windowPosition.x * windowZoom,
    y: () => archCenter.y() - building.offsetTop - building.offsetHeight * windowPosition.y * windowZoom,
    duration: 68.4 - windowZoomStart, ease: 'power1.inOut',
  }, windowZoomStart);
  to(building, { opacity: 0, duration: 2.4 }, 68.4);
  to('[data-flow-window]', { opacity: 0, duration: 1.1 }, 68.4);

  timeline.set(office, { x: archX, y: archY, scale: windowScale, '--arch-radius': archRadius }, 68.4);
  to(office, { opacity: 1, duration: 2.2 }, 68.4);
  to(office, { scale: archScale, duration: 4.6, ease: 'power2.inOut' }, 68.4);
  wipe('[data-flow-photo]', '[data-flow-office-wipe]', 74.2, 9.5);

  to('[data-flow-milestone-fill]', { scaleX: 1, scaleY: 1, duration: 10.6 }, 74.5);
  select('[data-flow-milestone]').forEach((step, index) => {
    timeline.to(step, { '--step-color': '#2a1a1b', '--dot-fill': '#a87b2f', duration: 0.65 },
      74.5 + 10.6 * index / (MILESTONES.length - 1));
  });
  to('[data-flow-handover-tick]', { opacity: 1, duration: 0.8 }, 85.1);
  to('[data-flow-milestones]', { opacity: 0, y: -12, duration: swapDuration }, chapters.delivery.leave);
  to(rail, { autoAlpha: 0, duration: 2.5 }, 87.5);
  to(office, {
    x: 0, y: 0, scale: 1, '--arch-radius': '2px', duration: 8.4, ease: 'power1.inOut',
  }, 87.8);

  const links = select('[data-flow-progress]') as HTMLAnchorElement[];
  let activeLink: HTMLAnchorElement | undefined;
  let spaceNotesDirty = true;
  let spaceNotesFrame = 0;
  function updateSpaceNotes(time: number) {
    if (!spaceNotes || !spaceNotesDirty || time < spacesArtEnter || time > chapters.spaces.leave + spacesArtFade) return;
    spaceNotes.layout();
    spaceNotesDirty = false;
  }

  function refreshSpaceNotes() {
    if (!spaceNotes) return;
    cancelAnimationFrame(spaceNotesFrame);
    // Measure after ScrollTrigger has restored the pin and the building pose.
    spaceNotesFrame = requestAnimationFrame(() => {
      spaceNotesDirty = true;
      updateSpaceNotes(timeline.time());
    });
  }

  function updateChapter() {
    const time = timeline.time();
    updateSpaceNotes(time);
    const cueHidden = time >= 4.5;
    const railHidden = time < chapters.spaces.enter || time >= 90;
    const studioHidden = time < studioEnter;
    if (cue.inert !== cueHidden) cue.inert = cueHidden;
    if (rail.inert !== railHidden) rail.inert = railHidden;
    if (studio.inert !== studioHidden) studio.inert = studioHidden;
    const nextLink = links.find(link => {
      const id = link.dataset.flowProgress as keyof typeof chapters;
      const { enter, leave } = chapters[id];
      return time >= enter && time < leave + swapDuration;
    });
    if (nextLink !== activeLink) {
      activeLink?.removeAttribute('aria-current');
      nextLink?.setAttribute('aria-current', 'step');
      activeLink = nextLink;
    }
  }

  // Leave the fully assembled Studio frame in place until the pin releases.
  timeline.set({}, {}, journeyDuration);
  timeline.eventCallback('onUpdate', updateChapter);
  const trigger = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: () => '+=' + (track.offsetHeight - stage.offsetHeight),
    animation: timeline,
    pin: stage,
    pinSpacing: false,
    scrub: true,
    invalidateOnRefresh: true,
    onRefresh: refreshSpaceNotes,
  });
  updateChapter();

  let active = true;
  if (!mobile) {
    building.addEventListener('animationend', refreshSpaceNotes);
    void document.fonts.ready.then(() => {
      if (!active) return;
      if (shortDesktop) trigger.refresh();
      else refreshSpaceNotes();
    });
  }

  return () => {
    active = false;
    building.removeEventListener('animationend', refreshSpaceNotes);
    cancelAnimationFrame(spaceNotesFrame);
    spaceNotes?.restore();
    cue.inert = false;
    rail.inert = false;
    studio.inert = false;
    links.forEach(link => link.removeAttribute('aria-current'));
  };
}
