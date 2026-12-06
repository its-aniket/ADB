'use client';

import type { CSSProperties, ReactNode } from 'react';
import styles from './scenes.module.css';

type ParallaxLayerProps = {
  depth: number;
  x?: number;
  scale?: number;
  fade?: [number, number];
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export default function ParallaxLayer({ depth, x = 0, scale = 1, fade, className, style, children }: ParallaxLayerProps) {
  const layerStyle: CSSProperties & Record<`--${string}`, number | string> = {
    '--layer-depth': Math.max(-1, Math.min(1, depth)),
    '--layer-x': `${x}px`,
    '--layer-scale': scale,
    ...style,
  };

  if (fade) {
    const [start, end] = fade;
    const span = Math.max(end - start, 0.000001);
    layerStyle['--fade-start'] = end - span;
    layerStyle['--fade-span'] = span;
  }

  const classes = [styles.layer, fade && styles.fade, className].filter(Boolean).join(' ');

  return <div className={classes} style={layerStyle}>{children}</div>;
}
