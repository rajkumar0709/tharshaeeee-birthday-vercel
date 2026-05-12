import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import favPhoto from "@/assets/memory-5.jpeg";

const letter = `Hyyyy Tharshaeeee 🫂

Wishing your special day full of blessings, love, and happiness…
Happy birthday to yeww special gurl 🫂🍂🍂

Froudaeee 👀

Apomaeee happy la erukanum…
Entha situation vanthalum feel panama…
Be happy forever 🤍

I wish yew all the happiness in life and hope that all your wishes come true 👀💖😇

Like yew lotzzz 🥹💗

Apomaeee… in all your worst and happy situations la yum na erupen unkuda…
Apomaeee erupa..!! :)) 🥹😍

Maybe these are just memories to everyone else…
but to me, they're moments I'll always keep safe.

The blurry selfies…
the random laughs…
the traditional dress day…
every small moment somehow became special because it had you in it ✨

Thank you for being part of my life, Tharshu 💫

Once again…
Happy Birthday My Gurl 🤌🩵🫶🫂👀`;

function TypeWriter({ text, speed = 28 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [n, text, speed]);
  return (
    <span className="whitespace-pre-wrap">
      {text.slice(0, n)}
      <span className="animate-pulse text-rose-300">|</span>
    </span>
  );
}

export function FinalReveal() {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  return (
    <section className="relative z-10 min-h-screen px-6 py-32">
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.div
            key="btn"
            exit={{ opacity: 0, scale: 1.4, filter: "blur(20px)" }}
            transition={{ duration: 1.2 }}
            className="flex min-h-[60vh] flex-col items-center justify-center text-center"
          >
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-hand mb-8 text-2xl text-white/70"
            >
              there's something I still want to tell you…
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setStage(1)}
              style={{ cursor: "none" }}
              className="pulse-glow gradient-aurora rounded-full px-12 py-6 font-display text-2xl text-white md:text-3xl"
            >
              ✨ One Last Thing… ✨
            </motion.button>
          </motion.div>
        )}

        {stage === 1 && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="mx-auto max-w-3xl"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="glass-strong mx-auto mb-12 h-56 w-56 overflow-hidden rounded-full p-2"
            >
              <img src={favPhoto} alt="Tharshu" className="h-full w-full rounded-full object-cover" />
            </motion.div>

            <div className="glass-strong rounded-3xl p-8 md:p-12">
              <p className="font-display text-lg leading-loose text-white/90 md:text-xl">
                <TypeWriter text={letter} />
              </p>
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 6 }}
              onClick={() => setStage(2)}
              whileHover={{ scale: 1.05 }}
              style={{ cursor: "none" }}
              className="gradient-aurora mx-auto mt-12 block rounded-full px-8 py-4 font-display text-xl text-white"
            >
              continue ✨
            </motion.button>
          </motion.div>
        )}

        {stage === 2 && <FinalEnding key="end" />}
      </AnimatePresence>
    </section>
  );
}

function FinalEnding() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="flex min-h-[80vh] flex-col items-center justify-center text-center"
    >
      {/* Rising lanterns */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-20vh", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 12 + Math.random() * 6, delay: i * 0.6, repeat: Infinity }}
            className="absolute text-2xl"
            style={{ left: `${5 + i * 7}%` }}
          >
            🏮
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 1 }}
        className="font-display max-w-2xl text-2xl italic leading-relaxed text-white/85 md:text-4xl text-glow-soft"
      >
        Maybe these are just photos to everyone else…
        <br />
        but to me, they're pieces of a universe I never want to forget 💖
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 4 }}
        className="font-display mt-16 bg-gradient-to-r from-pink-200 via-fuchsia-300 to-violet-300 bg-clip-text text-5xl font-semibold text-transparent md:text-7xl text-glow"
      >
        ✨ Happy Birthday Tharshaeeee ✨
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, delay: 7 }}
        className="font-hand mt-16 text-2xl text-white/70 md:text-3xl"
      >
        For Tharshaeeee —
        <br />
        A Birthday Universe Made Just For You 💖
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, delay: 10 }}
        className="font-display mt-20 text-3xl tracking-[0.4em] text-white/40"
      >
        ✦ END ✦
      </motion.p>
    </motion.div>
  );
}
