import styles from './showdown.module.css';

export const MEGA_SYMBOL_SRC = '/mega-symbol.png';

/** The energy that wraps a Pokémon as it Mega Evolves: two spinning rainbow rings, a burst of light, then the glowing emblem. */
export function MegaAura() {
  return (
    <div aria-hidden className={styles.megaAura}>
      <span className={styles.megaRing} />
      <span className={`${styles.megaRing} ${styles.megaRingInner}`} />
      <span className={styles.megaBurst} />
      <span className={styles.megaSymbol}>
        <span className={styles.megaRays} />
        <span className={styles.megaHalo} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.megaSymbolImage} src={MEGA_SYMBOL_SRC} alt="" draggable={false} />
      </span>
    </div>
  );
}
