"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Volume2, Sparkles } from "lucide-react";

export default function BusHornButton() {
  const [isHonking, setIsHonking] = useState(false);

  const triggerHornSound = () => {
    setIsHonking(true);

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Dual dual-tone truck/bus air horn frequency (370Hz & 440Hz typical for air horn)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "sawtooth";
      osc2.type = "square";

      // Indian bus horn rhythm: Beep-Beep-Baaaa
      const now = ctx.currentTime;
      osc1.frequency.setValueAtTime(370, now);
      osc2.frequency.setValueAtTime(444, now);

      // Horn pulse 1
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.setValueAtTime(0.01, now + 0.15);

      // Horn pulse 2
      gain.gain.setValueAtTime(0.35, now + 0.22);
      gain.gain.setValueAtTime(0.01, now + 0.37);

      // Main long horn pulse
      gain.gain.setValueAtTime(0.4, now + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.2);
      osc2.stop(now + 1.2);
    } catch (e) {
      console.warn("Audio Context error", e);
    }

    // Trigger confetti
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#fbbf24", "#ef4444", "#22c55e", "#3b82f6", "#ec4899"],
    });

    setTimeout(() => {
      setIsHonking(false);
    }, 1200);
  };

  return (
    <button
      onClick={triggerHornSound}
      title="Horn OK Please (Press H)"
      className={`group relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md bg-amber-950/40 border border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.25)] transition-all hover:scale-105 active:scale-95 ${
        isHonking ? "ring-2 ring-amber-400 scale-105 bg-amber-900/80" : ""
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
      </span>
      <span className="flex items-center gap-1">
        <span>Horn OK Please</span>
        <Volume2 className="h-3.5 w-3.5 text-amber-400 group-hover:rotate-12 transition-transform" />
      </span>
      {isHonking && (
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-amber-400 px-2 py-0.5 text-[10px] font-black text-black shadow animate-bounce">
          POPPO! 🚌💨
        </span>
      )}
    </button>
  );
}
