/**
 * Picture beside the hero headline. For now a still drawing of the three
 * sheets (white = prepared, yellow = review, pink = approved); the 3D animation
 * will replace the contents of this component. The frame keeps a fixed 4:3
 * shape, so the swap won't move the page.
 */

// Flat 400×400 sheet laid on the desk in isometric view.
const sheet = (y: number) => `matrix(0.7 0.4 -0.7 0.4 400 ${y})`;
const stroke = { stroke: "var(--ink)", strokeWidth: 1.5, vectorEffect: "non-scaling-stroke" } as const;

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <svg viewBox="0 0 800 600" aria-hidden="true" focusable="false">
        <rect transform={sheet(220)} width="400" height="400" fill="var(--pink)" {...stroke} />
        <rect transform={sheet(180)} width="400" height="400" fill="var(--canary)" {...stroke} />
        <g transform={sheet(140)}>
          <rect width="400" height="400" fill="var(--white)" {...stroke} />
          <rect x="48" y="44" width="180" height="26" fill="var(--ink)" />
          {[112, 156, 200, 244].map((y) => (
            <line key={y} x1="48" x2="352" y1={y} y2={y} stroke="var(--rule)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          ))}
          <rect x="216" y="282" width="136" height="76" rx="6" fill="none" stroke="var(--copper-dark)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
          <rect x="240" y="312" width="88" height="16" fill="var(--copper-dark)" />
        </g>
      </svg>
    </div>
  );
}
