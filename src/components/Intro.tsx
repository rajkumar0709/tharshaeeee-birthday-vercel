import { motion, AnimatePresence } from "framer-motion";

export function Intro({ onEnter }: { onEnter: () => void }) {
  return (
    <AnimatePresence>
      <motion.section
        key="intro"
        exit={{ scale: 1.5, opacity: 0, filter: "blur(20px)" }}
        transition={{ duration: 1.2 }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="font-display text-2xl italic leading-relaxed text-white/85 md:text-4xl text-glow-soft max-w-3xl"
        >
          Some people become memories…
          <br />
          but some people become a whole universe ✨
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 3 }}
          className="font-display mt-12 bg-gradient-to-r from-pink-200 via-fuchsia-300 to-violet-300 bg-clip-text text-5xl font-semibold tracking-wide text-transparent md:text-7xl text-glow"
        >
          Happy Birthday Tharshaeeee 💖
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 4.5 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          onClick={onEnter}
          style={{ cursor: "none" }}
          className="pulse-glow gradient-aurora mt-14 rounded-full px-10 py-5 font-display text-xl font-medium text-white shadow-lg md:text-2xl"
        >
          ✨ Open Your Birthday Universe ✨
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 5.5 }}
          className="font-hand mt-8 text-lg text-white/60"
        >
          (turn up your sound 🎵)
        </motion.p>
      </motion.section>
    </AnimatePresence>
  );
}
