import { useMemo } from "react";

export function StarField({ count = 120 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2 + 0.5,
        d: Math.random() * 4,
      })),
    [count]
  );
  const galaxies = useMemo(
    () =>
      Array.from({ length: 4 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 300 + Math.random() * 400,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {galaxies.map((g) => (
        <div
          key={g.id}
          className="absolute rounded-full opacity-30 blur-3xl"
          style={{
            left: `${g.x}%`,
            top: `${g.y}%`,
            width: g.size,
            height: g.size,
            background: `radial-gradient(circle, oklch(0.72 0.22 305 / 0.5), oklch(0.78 0.18 350 / 0.2), transparent 70%)`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            animationDelay: `${s.d}s`,
            boxShadow: `0 0 ${s.s * 4}px oklch(0.98 0.01 300 / 0.8)`,
          }}
        />
      ))}
    </div>
  );
}

export function FloatingParticles({ count = 25 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 15 + Math.random() * 20,
        size: 4 + Math.random() * 8,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            background: "radial-gradient(circle, oklch(0.78 0.18 350 / 0.8), transparent)",
            animation: `drift ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
