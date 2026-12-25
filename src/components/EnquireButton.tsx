'use client';

import { ArrowUpRight } from 'lucide-react';
import { openContactDrawer } from './ContactDrawer';

type EnquireButtonProps = {
  service: string;
  label: string;
  className?: string;
};

export default function EnquireButton({
  service,
  label,
  className,
}: EnquireButtonProps) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => openContactDrawer('message', service)}
    >
      <span>{label}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}
