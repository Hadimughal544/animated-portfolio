"use client";

import { useEffect, useRef } from "react";
import { useUIStore } from "@/lib/store";

type AmbientEngine = {
  ctx: AudioContext;
  master: GainNode;
};

/**
 * Synthesizes a quiet ambient pad with the Web Audio API — detuned sine
 * voices on an open A-chord through a slowly breathing lowpass filter.
 * No audio file required.
 */
function createAmbientEngine(): AmbientEngine {
  const ctx = new AudioContext();

  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 850;
  filter.Q.value = 0.5;
  filter.connect(master);

  // Slow shimmer: the filter opens and closes over ~15s.
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.065;
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.value = 320;
  lfo.connect(lfoDepth);
  lfoDepth.connect(filter.frequency);
  lfo.start();

  // A2 · E3 · A3 · E4 — an open fifth, calm and unresolved.
  const voices = [110, 164.81, 220, 329.63];
  voices.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.detune.value = i % 2 === 0 ? -5 : 5;

    const gain = ctx.createGain();
    gain.gain.value = i === 0 ? 0.5 : 0.35 / i;

    // Each voice swells independently so the pad never sounds static.
    const swell = ctx.createOscillator();
    swell.frequency.value = 0.03 + i * 0.019;
    const swellDepth = ctx.createGain();
    swellDepth.gain.value = 0.13;
    swell.connect(swellDepth);
    swellDepth.connect(gain.gain);
    swell.start();

    osc.connect(gain);
    gain.connect(filter);
    osc.start();
  });

  return { ctx, master };
}

const TARGET_VOLUME = 0.055;

export function MusicPlayer() {
  const enabled = useUIStore((s) => s.musicEnabled);
  const engineRef = useRef<AmbientEngine | null>(null);

  useEffect(() => {
    if (enabled) {
      const engine = (engineRef.current ??= createAmbientEngine());
      const { ctx, master } = engine;

      const fadeIn = () => {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(TARGET_VOLUME, ctx.currentTime, 1.2);
      };

      if (ctx.state === "suspended") {
        // Autoplay policy: if music was enabled on page load (persisted
        // state), the context can only start after a user gesture.
        const unlock = () => {
          ctx.resume().then(fadeIn).catch(() => undefined);
        };
        ctx.resume().then(fadeIn).catch(() => undefined);
        window.addEventListener("pointerdown", unlock, { once: true });
        window.addEventListener("keydown", unlock, { once: true });
        return () => {
          window.removeEventListener("pointerdown", unlock);
          window.removeEventListener("keydown", unlock);
        };
      }

      fadeIn();
    } else if (engineRef.current) {
      const { ctx, master } = engineRef.current;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
    }
  }, [enabled]);

  useEffect(() => {
    return () => {
      engineRef.current?.ctx.close().catch(() => undefined);
      engineRef.current = null;
    };
  }, []);

  return null;
}
