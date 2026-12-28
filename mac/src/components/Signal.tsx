/** Barres de réseau mobile (4 barres, toutes pleines). */
export default function Signal({ bars = 4 }: { bars?: number }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-label="Réseau mobile" role="img">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 4.600} y={9 - i * 3} width="3" height={3 + i * 3} rx="0.9" opacity={i < bars ? 1 : 0.3} />)}
    </svg>
  )
}
