import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const notes = [
  { msg: "Thank you for always being there 🫂", x: 8, y: 15 },
  { msg: "You made college life unforgettable 💖", x: 82, y: 25 },
  { msg: "Life became lighter with you around ✨", x: 12, y: 70 },
  { msg: "You'll always be my favorite human 👀", x: 78, y: 78 },
  { msg: "Tharshu, you're my comfort 🤍", x: 45, y: 50 },
];

export function SecretNotes() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative z-10 px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-12 max-w-3xl text-center"
      >
        <h2 className="font-display text-4xl text-glow md:text-6xl bg-gradient-to-r from-pink-200 to-violet-300 bg-clip-text text-transparent">
          Hidden Little Notes
        </h2>
        <p className="font-hand mt-4 text-xl text-white/70">tap each glowing star ✨</p>
      </motion.div>

      <div className="relative mx-auto h-[500px] max-w-5xl">
        {notes.map((n, i) => (
          <div
            key={i}
            className="absolute"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <motion.button
              animate={{ y: [0, -10, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
              whileHover={{ scale: 1.4 }}
              onClick={() => setOpen(open === i ? null : i)}
              style={{ cursor: "none" }}
              className="text-3xl drop-shadow-[0_0_15px_oklch(0.78_0.18_350/0.9)]"
            >
              ✨
            </motion.button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: 0, rotateX: 90 }}
                  animate={{ opacity: 1, scale: 1, y: -20, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotateX: 90 }}
                  transition={{ duration: 0.5 }}
                  className="glass-strong absolute left-1/2 top-8 z-30 w-64 -translate-x-1/2 rounded-2xl p-5"
                >
                  <p className="font-hand text-center text-xl text-white">{n.msg}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
