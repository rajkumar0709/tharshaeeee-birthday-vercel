import { motion } from "framer-motion";
import m1 from "@/assets/memory-1.jpeg";
import m2 from "@/assets/memory-2.jpeg";
import m3 from "@/assets/memory-3.jpeg";
import m4 from "@/assets/memory-4.jpeg";
import m5 from "@/assets/memory-5.jpeg";
import m6 from "@/assets/memory-6.jpeg";
import m7 from "@/assets/memory-7.jpeg";
import m8 from "@/assets/memory-8.jpeg";
import m9 from "@/assets/memory-9.jpeg";
import m10 from "@/assets/memory-10.jpeg";

const photos = [
  { src: m5, caption: "Best memories ever 🫂", rotate: -6 },
  { src: m4, caption: "Core memory unlocked ✨", rotate: 4 },
  { src: m7, caption: "Our chaos era 👀", rotate: -3 },
  { src: m9, caption: "Forever besties 💖", rotate: 5 },
  { src: m1, caption: "love.. 💫", rotate: -4 },
  { src: m8, caption: "Comfort soul 🤍", rotate: 3 },
  { src: m6, caption: "Comfort zone 🩵", rotate: -5 },
  { src: m2, caption: "With my bestfriend 🌍", rotate: 6 },
  { src: m10, caption: "Soft moments 🌸", rotate: -2 },
  { src: m3, caption: "Endless laughs 😂", rotate: 4 },
];

export function Scrapbook() {
  return (
    <section className="relative z-10 px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mx-auto mb-20 max-w-3xl text-center"
      >
        <h2 className="font-display text-4xl text-glow md:text-6xl bg-gradient-to-r from-pink-200 to-violet-300 bg-clip-text text-transparent">
          Our Memory Wall
        </h2>
        <p className="font-hand mt-4 text-2xl text-white/70">a wall full of you & me ✨</p>
      </motion.div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.1 }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 20 }}
            className="float-slow group relative"
            style={{ ["--r" as string]: `${p.rotate}deg`, animationDelay: `${i * 0.4}s` }}
          >
            <div className="glass relative rounded-sm p-3 pb-12 shadow-2xl">
              <div className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-yellow-100/30 backdrop-blur-sm" />
              <div className="aspect-[3/4] overflow-hidden rounded-sm bg-black/40">
                <img
                  src={p.src}
                  alt={p.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                  style={{ filter: "saturate(0.9) contrast(1.05)" }}
                />
              </div>
              <p className="font-hand absolute bottom-2 left-0 right-0 text-center text-lg text-white/80">
                {p.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
