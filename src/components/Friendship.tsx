import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: "💖", label: "Years of Friendship", value: 2, suffix: "" },
  { icon: "😂", label: "Random Laughs", value: 999, suffix: "+" },
  { icon: "🫂", label: "Support Moments", value: 365, suffix: "" },
  { icon: "🌌", label: "Beautiful Bond", value: 1, suffix: "" },
  { icon: "♾️", label: "Friendship Till The End", value: 0, suffix: "∞", forever: true },
];

function Counter({ to, suffix, forever }: { to: number; suffix: string; forever?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || forever) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, forever]);
  return (
    <span ref={ref}>
      {forever ? "" : n}
      {suffix}
    </span>
  );
}

export function Friendship() {
  return (
    <section className="relative z-10 px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-16 max-w-3xl text-center"
      >
        <h2 className="font-display text-4xl text-glow md:text-6xl bg-gradient-to-r from-pink-200 to-violet-300 bg-clip-text text-transparent">
          Our Friendship
        </h2>
      </motion.div>

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            whileHover={{ y: -8, scale: 1.04 }}
            className="glass-strong neon-border rounded-3xl p-6 text-center"
          >
            <div className="text-4xl">{s.icon}</div>
            <div className="font-display mt-3 text-4xl font-semibold text-white text-glow">
              <Counter to={s.value} suffix={s.suffix} forever={s.forever} />
            </div>
            <div className="mt-2 text-sm text-white/70">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 1.2 }}
        className="font-display mx-auto mt-20 max-w-2xl text-center text-2xl italic text-white/80 md:text-3xl"
      >
        "Some friendships are temporary…
        <br />
        but ours feels like forever ✨"
      </motion.p>
    </section>
  );
}
