import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CursorGlow } from "@/components/CursorGlow";
import { StarField, FloatingParticles } from "@/components/StarField";
import { AmbientMusic } from "@/components/AmbientMusic";
import { Intro } from "@/components/Intro";
import { Scrapbook } from "@/components/Scrapbook";
import { Timeline } from "@/components/Timeline";
import { Friendship } from "@/components/Friendship";
import { SecretNotes } from "@/components/SecretNotes";
import { FinalReveal } from "@/components/FinalReveal";

export default function App() {
  const [entered, setEntered] = useState(false);
  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarField count={150} />
      <FloatingParticles count={30} />
      <CursorGlow />
      <AmbientMusic start={entered} />
      <AnimatePresence mode="wait">
        {!entered ? (
          <Intro key="intro" onEnter={() => setEntered(true)} />
        ) : (
          <motion.div
            key="universe"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6 }}
          >
            <Scrapbook />
            <Timeline />
            <Friendship />
            <SecretNotes />
            <FinalReveal />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
