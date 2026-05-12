import { motion } from "framer-motion";
import m5 from "@/assets/memory-5.jpeg";
import m1 from "@/assets/memory-1.jpeg";
import m7 from "@/assets/memory-7.jpeg";

const memories = [
  {
    title: "The Traditional Dress Day",
    img: m5,
    caption:
      "That day wasn't special because of the event… it became special because you were in it 💫",
    accent: "from-amber-200 to-rose-300",
  },
  {
    title: "The Blurry Selfie Day",
    img: m1,
    caption: "The photo was blurry… but the happiness in it was perfectly clear 🥹",
    accent: "from-fuchsia-300 to-violet-300",
  },
  {
    title: "When We Laughed For No Reason",
    img: m7,
    caption:
      "Some moments don't need reasons… they just become memories your heart never forgets 🤍",
    accent: "from-pink-200 to-purple-300",
  },
];

export function Timeline() {
  return (
    <section className="relative z-10 px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-24 max-w-3xl text-center"
      >
        <h2 className="font-display text-4xl text-glow md:text-6xl bg-gradient-to-r from-pink-200 to-violet-300 bg-clip-text text-transparent">
          Memory Timeline
        </h2>
        <p className="font-hand mt-4 text-2xl text-white/70">moments that built our universe</p>
      </motion.div>

      <div className="relative mx-auto max-w-4xl">
        <div
          className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent, oklch(0.78 0.18 350 / 0.6), oklch(0.72 0.22 305 / 0.6), transparent)",
            boxShadow: "0 0 20px oklch(0.78 0.18 350 / 0.5)",
          }}
        />

        {memories.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.1 }}
            className={`relative mb-32 flex flex-col gap-6 md:flex-row md:items-center ${
              i % 2 === 0 ? "" : "md:flex-row-reverse"
            }`}
          >
            <div className="absolute left-1/2 top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white pulse-glow" />

            <div className="md:w-1/2">
              <motion.div whileHover={{ scale: 1.03 }} className="glass-strong overflow-hidden rounded-3xl p-2">
                <img
                  src={m.img}
                  alt={m.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
              </motion.div>
            </div>

            <div className="md:w-1/2 md:px-10 text-center md:text-left">
              <p className="font-hand text-xl text-rose-200/80">Memory 0{i + 1}</p>
              <h3
                className={`font-display mt-2 bg-gradient-to-r ${m.accent} bg-clip-text text-3xl text-transparent md:text-5xl`}
              >
                ✨ {m.title}
              </h3>
              <p className="mt-6 font-display text-lg italic leading-relaxed text-white/80 md:text-xl">
                {m.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
