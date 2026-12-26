'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';

type Work = { image: string; title: string; category: string; description: string; gallery?: string[] };

const works: Work[] = [
  { image: 'p9-Image276.jpg', title: 'A place for perspective', category: 'Meeting spaces', description: 'Natural light, warm timber and a considered setting for conversation.' },
  { image: 'p11-Image297.jpg', title: 'Room to do your best work', category: 'Workplaces', description: 'Open workspaces shaped by light, greenery and a clear material palette.' },
  { image: 'p5-Image221.jpg', title: 'Beyond the desk', category: 'Social spaces', description: 'Informal spaces that bring a different rhythm to the working day.' },
  { image: 'p12-Image304.jpg', title: 'Details that make a difference', category: 'Meeting spaces', description: 'Layered lighting and carefully resolved finishes for focused meetings.' },
  { image: 'p8-Image263.jpg', title: 'A little closer to nature', category: 'Workplaces', description: 'Daylit interiors with planting integrated into everyday work.' },
  { image: 'p6-Image236.jpg', title: 'Space for a new idea', category: 'Social spaces', description: 'A collaborative corner with character and a sense of possibility.' },
  { image: '/images/interior-resedential/10.jpg', title: 'A home, thoughtfully layered', category: 'Residential', description: 'A residential collection exploring warm living spaces, a detailed dining area and personal rooms.', gallery: ['10', '1', '3', '8', '11', '12', '13', '7', '9'].map(n => `/images/interior-resedential/${n}.jpg`) },
  { image: '/images/interior-office/14.jpg', title: 'A warmer welcome', category: 'Social spaces', description: 'A lounge collection with upholstered seating, illuminated arches and carefully detailed finishes.', gallery: ['14', '2', '22'].map(n => `/images/interior-office/${n}.jpg`) },
  { image: '/images/interior-office/13.jpg', title: 'Around the table', category: 'Meeting spaces', description: 'Meeting-room views with geometric lighting, generous tables and a warm feature wall.', gallery: ['13', '19', '21'].map(n => `/images/interior-office/${n}.jpg`) },
  { image: '/images/interior-office/23.jpg', title: 'Space to work together', category: 'Workplaces', description: 'Open-office views bringing together shared workstations, color and spaces to pause.', gallery: ['23', '24', '25', '6', '7', '3'].map(n => `/images/interior-office/${n}.jpg`) },
];

const imagePath = (file: string) => (file.startsWith('/') ? file : `/images/interiors/${file}`);

export default function WorkSection({ onFilterChange }: { onFilterChange?: (category: string) => void }) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [dialogClosing, setDialogClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<(typeof works)[number] | null>(null);
  const gallery = selected ? selected.gallery ?? [selected.image] : [];
  const changeImage = (direction: number) => setGalleryIndex(index => (index + direction + gallery.length) % gallery.length);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selected]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const closeDialog = () => {
    if (closeTimer.current) return;
    if (reduceMotion) {
      dialog.current?.close();
      setSelected(null);
      return;
    }
    setDialogClosing(true);
    closeTimer.current = setTimeout(() => {
      dialog.current?.close();
      setSelected(null);
      setDialogClosing(false);
      closeTimer.current = null;
    }, 350);
  };

  return (
    <>
      <section id="work" className="work-section section-wrap">
        <div className="section-intro">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED SPACES</p>
              <h2>Work, <em>with feeling.</em></h2>
            </div>
            <div>
              <Link href="/case-studies" className="text-link">
                Read case studies <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <div className="filters" aria-label="Filter portfolio">
          {['All', 'Workplaces', 'Meeting spaces', 'Social spaces', 'Residential'].map(category => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => {
                setFilter(category);
                onFilterChange?.(category);
              }}
            >
              {category}
              {category === 'All' && <sup>{String(works.length).padStart(2, '0')}</sup>}
            </button>
          ))}
        </div>
        <motion.div layout={!reduceMotion} className="work-grid" transition={{ duration: reduceMotion ? 0 : 0.35 }}>
          <AnimatePresence initial={false} mode="popLayout">
            {works
              .filter(work => filter === 'All' || work.category === filter)
              .map(work => (
                <motion.button
                  layout={!reduceMotion}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, layout: { duration: reduceMotion ? 0 : 0.35 } }}
                  className="work-card"
                  key={work.image}
                  onClick={() => {
                    setGalleryIndex(0);
                    setSelected(work);
                  }}
                  aria-label={`View ${work.title}`}
                >
                  <div className="work-image">
                    <Image src={imagePath(work.image)} alt={work.description} fill sizes="(max-width: 700px) 100vw, 50vw" />
                    <span className="collection-count">{work.gallery ? `${work.gallery.length} photos` : 'View space'}</span>
                    <span className="image-arrow"><ArrowUpRight size={24} /></span>
                  </div>
                  <div className="work-caption">
                    <h3>{work.title}</h3>
                    <span>{work.category}</span>
                  </div>
                </motion.button>
              ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <dialog
        onKeyDown={event => {
          if (gallery.length > 1 && event.key === 'ArrowRight') {
            event.preventDefault();
            changeImage(1);
          }
          if (gallery.length > 1 && event.key === 'ArrowLeft') {
            event.preventDefault();
            changeImage(-1);
          }
        }}
        ref={dialog}
        className={`project-dialog${dialogClosing ? ' is-closing' : ''}`}
        onCancel={event => {
          event.preventDefault();
          closeDialog();
        }}
        aria-label={selected?.title || 'Portfolio image'}
        onClose={() => setSelected(null)}
        onClick={event => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        {selected && (
          <div className="dialog-inner">
            <button className="dialog-close" onClick={closeDialog} aria-label="Close project">
              <X />
            </button>
            <div className="dialog-image">
              <Image
                key={gallery[galleryIndex]}
                src={imagePath(gallery[galleryIndex])}
                alt={`${selected.title} — image ${galleryIndex + 1} of ${gallery.length}`}
                fill
                sizes="90vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
            {gallery.length > 1 && (
              <div className="gallery-controls">
                <button aria-label="Previous photo" onClick={() => changeImage(-1)}>
                  <ChevronLeft size={20} />
                </button>
                <span aria-live="polite" aria-atomic="true">
                  {galleryIndex + 1} / {gallery.length}
                </span>
                <button aria-label="Next photo" onClick={() => changeImage(1)}>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
            <div className="dialog-caption">
              <p className="eyebrow">{selected.category}</p>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
