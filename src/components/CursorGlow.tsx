import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    let id = 0;
    let last = 0;
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const now = Date.now();
      if (now - last > 120) {
        last = now;
        const nid = id++;
        setHearts((h) => [...h, { id: nid, x: e.clientX, y: e.clientY }]);
        setTimeout(() => setHearts((h) => h.filter((p) => p.id !== nid)), 1200);
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[100] h-8 w-8 rounded-full"
        style={{
          left: pos.x - 16,
          top: pos.y - 16,
          background: "radial-gradient(circle, oklch(0.78 0.18 350 / 0.7), transparent 70%)",
          mixBlendMode: "screen",
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <div
        className="pointer-events-none fixed z-[99] h-64 w-64 rounded-full"
        style={{
          left: pos.x - 128,
          top: pos.y - 128,
          background: "radial-gradient(circle, oklch(0.72 0.22 305 / 0.15), transparent 70%)",
        }}
      />
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="pointer-events-none fixed z-[98] text-rose-300"
          style={{ left: h.x, top: h.y }}
          initial={{ opacity: 1, y: 0, scale: 0.5 }}
          animate={{ opacity: 0, y: -60, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          💖
        </motion.div>
      ))}
    </>
  );
}
