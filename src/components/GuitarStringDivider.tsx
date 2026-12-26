import React, { useRef, useState } from 'react';

interface GuitarStringDividerProps {
  noteFreq?: number;
  noteLabel?: string;
  soundEnabled: boolean;
}

/**
 * Vibrating guitar-string divider between sections.
 * Hover or tap to pluck — plays a synthesized acoustic note when sound is enabled!
 */
export const GuitarStringDivider: React.FC<GuitarStringDividerProps> = ({
  noteFreq = 196.0, // G3
  noteLabel = 'G3',
  soundEnabled,
}) => {
  const [amplitude, setAmplitude] = useState(0);
  const rafRef = useRef<number>(0);

  const playNote = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(noteFreq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2100, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 1.1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
    } catch {
      // silent fallback
    }
  };

  const pluck = () => {
    playNote();
    cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const animate = (now: number) => {
      const t = (now - start) / 1000;
      if (t > 1.1) {
        setAmplitude(0);
        return;
      }
      const decay = Math.exp(-t * 4.2);
      setAmplitude(Math.sin(t * 42) * 18 * decay);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
  };

  return (
    <div
      onMouseEnter={pluck}
      onClick={pluck}
      role="button"
      tabIndex={0}
      aria-label={`Pluck guitar string ${noteLabel}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pluck();
        }
      }}
      className="group relative max-w-[1180px] mx-auto px-5 sm:px-8 py-4 cursor-pointer select-none flex items-center gap-3"
    >
      <span className="font-mono text-[10px] text-[var(--ink-soft)] opacity-60 group-hover:text-[var(--accent)] group-hover:opacity-100 transition-colors shrink-0">
        {noteLabel}
      </span>
      <svg viewBox="0 0 1000 44" className="w-full h-8 overflow-visible">
        <path
          d={`M 0 22 Q 500 ${22 + amplitude} 1000 22`}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity={amplitude !== 0 ? 0.95 : 0.35}
          strokeWidth={amplitude !== 0 ? 2.2 : 1.3}
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--ink-soft)] opacity-0 group-hover:opacity-80 transition-opacity shrink-0 hidden sm:inline">
        {soundEnabled ? '♪ pluck' : 'muted'}
      </span>
    </div>
  );
};
