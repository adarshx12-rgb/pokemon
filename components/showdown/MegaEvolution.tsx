import { useId } from 'react';
import styles from './showdown.module.css';

const ARM = 'M50 50C47 33 58 17 77 19C66 25 60 36 50 50Z';
const ARM_COLORS = ['#ff5a36', '#a855f7', '#2fa8ff'];

/** The Mega Evolution emblem: a three-coloured swirl in a glowing ring, matching the Mega Stone. Decorative. */
export function MegaSymbol({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5a36" />
          <stop offset="0.5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#2fa8ff" />
        </linearGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f3e6ff" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill="#1a0b2e99" stroke={`url(#${id}-ring)`} strokeWidth="6" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
      {ARM_COLORS.map((color, i) => (
        <path key={color} d={ARM} fill={color} stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" transform={`rotate(${i * 120} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="9" fill={`url(#${id}-core)`} stroke="#4a2a7a" strokeWidth="1.5" />
    </svg>
  );
}

/** The energy that wraps a Pokémon as it Mega Evolves: two spinning rainbow rings, a burst of light and the emblem. */
export function MegaAura() {
  return (
    <div aria-hidden className={styles.megaAura}>
      <span className={styles.megaRing} />
      <span className={`${styles.megaRing} ${styles.megaRingInner}`} />
      <span className={styles.megaBurst} />
      <MegaSymbol className={styles.megaSymbol} />
    </div>
  );
}
