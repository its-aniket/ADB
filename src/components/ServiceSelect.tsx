'use client';

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { enquiryServices } from '@/constants/enquiry';
import styles from './ServiceSelect.module.css';

type ServiceSelectProps = {
  value: string;
  onChange: (value: string) => void;
};

const options: readonly string[] = enquiryServices;

function clampIndex(index: number): number {
  return Math.max(0, Math.min(options.length - 1, index));
}

function getSelectedIndex(value: string): number {
  const index = options.indexOf(value);
  return index >= 0 ? index : 0;
}

export default function ServiceSelect({ value, onChange }: ServiceSelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => getSelectedIndex(value));

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef('');
  const searchTimeRef = useRef(0);

  useEffect(() => {
    if (!open) return;

    function handleOutsidePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && rootRef.current?.contains(event.target)) {
        return;
      }
      setOpen(false);
    }

    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      listRef.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      rootRef.current
        ?.querySelector(`#contact-service-option-${active}`)
        ?.scrollIntoView({ block: 'nearest' });
    }
  }, [active, open]);

  function selectOption(index: number) {
    const nextValue = options[index];
    if (nextValue !== undefined) {
      onChange(nextValue);
    }
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleTriggerClick() {
    setActive(getSelectedIndex(value));
    setOpen(previous => !previous);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const selectedIndex = getSelectedIndex(value);

    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }

    if (event.key === 'Escape') {
      if (!open) return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }

    if (
      event.key === 'ArrowDown'
      || event.key === 'ArrowUp'
      || event.key === 'Home'
      || event.key === 'End'
      || event.key === 'Enter'
      || event.key === ' '
    ) {
      event.preventDefault();

      if (event.key === 'Enter' || event.key === ' ') {
        if (open) {
          selectOption(active);
        } else {
          setActive(selectedIndex);
          setOpen(true);
        }
        return;
      }

      setOpen(true);
      if (event.key === 'Home') {
        setActive(0);
      } else if (event.key === 'End') {
        setActive(options.length - 1);
      } else {
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        setActive(open ? clampIndex(active + delta) : selectedIndex);
      }
      return;
    }

    if (
      event.key.length === 1
      && !event.ctrlKey
      && !event.metaKey
      && !event.altKey
    ) {
      event.preventDefault();
      const now = Date.now();
      searchRef.current = now - searchTimeRef.current > 700
        ? event.key
        : searchRef.current + event.key;
      searchTimeRef.current = now;

      const query = searchRef.current.toLowerCase();
      const match = options.findIndex(option =>
        option.toLowerCase().startsWith(query),
      );
      if (match >= 0) {
        setActive(match);
        setOpen(true);
      }
    }
  }

  return (
    <div
      ref={rootRef}
      className={styles.wrapper}
      onBlur={event => {
        if (
          event.relatedTarget instanceof Node
          && event.currentTarget.contains(event.relatedTarget)
        ) {
          return;
        }
        setOpen(false);
      }}
    >
      <label
        id="contact-service-label"
        htmlFor="contact-service"
        className={styles.label}
      >
        How can we help?
      </label>

      <button
        ref={triggerRef}
        id="contact-service"
        type="button"
        className={styles.trigger}
        role="combobox"
        aria-labelledby="contact-service-label"
        aria-haspopup="listbox"
        aria-controls="contact-service-options"
        aria-expanded={open}
        aria-activedescendant={open ? `contact-service-option-${active}` : undefined}
        onKeyDown={handleKeyDown}
        onClick={handleTriggerClick}
      >
        <span className={styles.value}>{value}</span>
        <ChevronDown
          size={17}
          className={styles.chevron}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id="contact-service-options"
          role="listbox"
          aria-labelledby="contact-service-label"
          className={styles.list}
        >
          {options.map((option, index) => {
            const isSelected = option === value;
            const isActive = active === index;

            return (
              <li
                key={option}
                id={`contact-service-option-${index}`}
                role="option"
                aria-selected={isSelected}
                className={
                  isActive
                    ? `${styles.option} ${styles.optionActive}`
                    : styles.option
                }
                onPointerMove={() => setActive(index)}
                onMouseDown={event => event.preventDefault()}
                onClick={() => selectOption(index)}
              >
                <span>{option}</span>
                {isSelected && (
                  <Check
                    size={15}
                    className={styles.check}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
