import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Generates dreamy ambient piano-like pad using WebAudio (no external file needed).
export function AmbientMusic({ start }: { start: boolean }) {
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!start || ctxRef.current) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    gainRef.current = master;

    // Reverb-ish via convolver substitute: lowpass + delay feedback
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1800;
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.45;
    const fb = ctx.createGain();
    fb.gain.value = 0.45;
    lp.connect(master);
    lp.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(master);

    // Chord notes (A minor 9 dreamy)
    const freqs = [220, 261.63, 329.63, 392, 493.88];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = 0.05 + Math.random() * 0.04;
      // Slow LFO for shimmer
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + Math.random() * 0.1;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.03;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      lfo.start();
      osc.connect(g);
      g.connect(lp);
      osc.start();
    });

    master.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 4);

    return () => {
      ctx.close();
    };
  }, [start]);

  useEffect(() => {
    if (!gainRef.current || !ctxRef.current) return;
    gainRef.current.gain.linearRampToValueAtTime(muted ? 0 : 0.35, ctxRef.current.currentTime + 0.8);
  }, [muted]);

  if (!start) return null;
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => setMuted((m) => !m)}
      className="glass-strong fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full text-xl"
      style={{ cursor: "none" }}
      aria-label="Toggle music"
    >
      {muted ? "🔇" : "🎵"}
    </motion.button>
  );
}
