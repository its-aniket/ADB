'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const options = ['Not sure yet', 'Interior design', 'Design review', 'Site quality management', 'Completion & handover'];

export default function ServiceSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef('');
  const searchTime = useRef(0);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    if (open) root.current?.querySelector(`#service-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);
  const choose = (index: number) => { onChange(options[index]); setOpen(false); trigger.current?.focus(); };
  function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const index = options.indexOf(value);
    if (event.key === 'Tab') { setOpen(false); return; }
    if (event.key === 'Escape') { if (open) event.preventDefault(); setOpen(false); return; }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'Enter' || event.key === ' ') { if (open) choose(active); else { setActive(index); setOpen(true); } return; }
      setOpen(true);
      if (event.key === 'Home') setActive(0);
      else if (event.key === 'End') setActive(options.length - 1);
      else setActive(open ? Math.max(0, Math.min(options.length - 1, active + (event.key === 'ArrowDown' ? 1 : -1))) : index);
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      search.current = Date.now() - searchTime.current > 700 ? event.key : search.current + event.key;
      searchTime.current = Date.now();
      const match = options.findIndex(option => option.toLowerCase().startsWith(search.current.toLowerCase()));
      if (match >= 0) { setActive(match); setOpen(true); }
    }
  }
  return <div className="service-select" ref={root} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}>
    <label id="service-select-label" htmlFor="enquiry-service">How can we help?</label>
    <input type="hidden" name="service" value={value}/>
    <button ref={trigger} type="button" id="enquiry-service" className="service-select-trigger" role="combobox" aria-labelledby="service-select-label" aria-haspopup="listbox" aria-controls="service-options" aria-expanded={open} aria-activedescendant={open ? `service-option-${active}` : undefined} onKeyDown={keyDown} onClick={() => { setActive(options.indexOf(value)); setOpen(!open); }}><span>{value}</span><ChevronDown size={17} aria-hidden="true"/></button>
    {open && <ul className="service-select-options" role="listbox" id="service-options" aria-labelledby="service-select-label">{options.map((option, index) => <li id={`service-option-${index}`} role="option" aria-selected={option === value} className={active === index ? 'is-active' : ''} key={option} onPointerMove={() => setActive(index)} onMouseDown={event => event.preventDefault()} onClick={() => choose(index)}><span>{option}</span>{option === value && <Check size={15} aria-hidden="true"/>}</li>)}</ul>}
  </div>;
}
