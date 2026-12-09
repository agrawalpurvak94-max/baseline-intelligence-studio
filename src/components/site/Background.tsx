/**
 * Deterministic PRNG so the server and client render identical star fields.
 * Math.random() here caused a React hydration mismatch on every page using PageHero.
 */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function StarField({ density = 60, seed = 11 }: { density?: number; seed?: number }) {
  const rand = seededRandom(seed + density);
  const stars = Array.from({ length: density }, (_, i) => {
    const top = rand() * 100;
    const left = rand() * 100;
    const size = rand() * 1.6 + 0.4;
    const opacity = rand() * 0.6 + 0.15;
    const delay = rand() * 6;
    const duration = 6 + rand() * 6;
    return (
      <span
        key={i}
        className="absolute rounded-full bg-white"
        style={{
          top: `${top}%`,
          left: `${left}%`,
          width: size,
          height: size,
          opacity,
          animation: `particle-drift ${duration}s ease-in-out ${delay}s infinite`,
        }}
      />
    );
  });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars}
    </div>
  );
}

export function PurpleAurora({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--purple) 45%, transparent), transparent 70%)",
          filter: "blur(60px)",
          animation: "pulse-glow 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute left-1/4 top-3/4 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--purple-deep) 55%, transparent), transparent 70%)",
          filter: "blur(80px)",
          opacity: 0.7,
        }}
      />
    </div>
  );
}
