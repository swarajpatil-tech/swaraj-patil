import React, { useState } from 'react';
import { MapPin, GraduationCap, Guitar, Palette, Smartphone, Volume2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const CHORDS = [
  { label: 'Em', freqs: [164.81, 196.0, 246.94, 329.63] },
  { label: 'C', freqs: [130.81, 164.81, 196.0, 261.63] },
  { label: 'G', freqs: [196.0, 246.94, 293.66, 392.0] },
  { label: 'D', freqs: [146.83, 220.0, 293.66, 369.99] },
];

export const AboutLanyard: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [activeChord, setActiveChord] = useState<string | null>(null);

  const playChord = (chord: (typeof CHORDS)[number]) => {
    setActiveChord(chord.label);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      chord.freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.04);
        gain.gain.setValueAtTime(0.0001, now + i * 0.04);
        gain.gain.linearRampToValueAtTime(0.1, now + i * 0.04 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 1.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 1.45);
      });
    } catch {
      // silent fallback
    }
    setTimeout(() => setActiveChord(null), 650);
  };

  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 max-w-[1180px] mx-auto">
      <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-12 lg:gap-16 items-center">
        {/* Left: Hanging Interactive 3D Flippable Lanyard ID Card */}
        <div className="flex flex-col items-center">
          <div className="lanyard-sway flex flex-col items-center">
            {/* Top Pin + Ribbon String */}
            <div className="w-4 h-4 rounded-full bg-[#e3141e] border-2 border-white shadow-md z-10" />
            <div className="w-[3px] h-16 bg-gradient-to-b from-[#e3141e] to-[#7c0c12]" />
            {/* Metallic Clip */}
            <div className="w-10 h-4 rounded-t-md bg-gradient-to-b from-zinc-200 to-zinc-400 border border-zinc-500/40 -mb-2 z-10 shadow" />

            {/* 3D Flip Container */}
            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              aria-label="Flip Swaraj Developer ID card"
              className="perspective-1200 cursor-pointer w-[290px] sm:w-[320px] h-[410px] select-none"
            >
              <div
                className={`relative w-full h-full preserve-3d transition-transform duration-700 ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT */}
                <div className="absolute inset-0 backface-hidden rounded-[28px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.35)] flex flex-col">
                  <div className="h-3 bg-[#e3141e] w-full" />
                  <div className="flex-1 p-4 flex flex-col">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-soft)] mb-3">
                      <span>Creator Pass</span>
                      <span className="text-[#e3141e] font-bold">2026</span>
                    </div>
                    <div className="relative flex-1 rounded-2xl overflow-hidden bg-zinc-900">
                      <img
                        src="./images/swaraj-night.webp"
                        alt="Swaraj Deepak Patil"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="pt-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-display text-2xl tracking-wide text-[var(--ink)] leading-none">
                          SWARAJ PATIL
                        </h3>
                        <p className="text-[11px] font-semibold text-[var(--ink-soft)] mt-1">
                          Web Â· UI/UX Â· AI Builder
                        </p>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
                    </div>
                  </div>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[28px] overflow-hidden bg-[#10101e] text-white border border-white/15 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)] p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ef3a41]">
                        Developer ID
                      </span>
                      <span className="font-mono text-[10px] text-white/50">ID-NSHK-016</span>
                    </div>

                    <div className="space-y-3.5 text-sm">
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                          Full Name
                        </div>
                        <div className="font-bold text-white">{PROFILE.fullName}</div>
                      </div>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                          Role
                        </div>
                        <div className="font-semibold text-white/90">
                          Web Developer &amp; AI Builder
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                          Based In
                        </div>
                        <div className="font-semibold text-white/90">{PROFILE.location}</div>
                      </div>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                          Studying
                        </div>
                        <div className="font-semibold text-white/90">
                          Grade 10 Student Â· 16 Years Old
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                          Creative Roots
                        </div>
                        <div className="font-semibold text-white/90">
                          Trinity Guitarist Â· Grade B Drawing
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Barcode visual */}
                    <div className="flex items-end gap-[2px] h-9 mb-3 opacity-85">
                      {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 2, 1, 4, 2, 1, 3, 2, 1, 3, 4, 1, 2].map(
                        (w, idx) => (
                          <span
                            key={idx}
                            className="bg-white h-full rounded-[1px]"
                            style={{ width: `${w * 2}px`, opacity: idx % 3 === 0 ? 0.95 : 0.6 }}
                          />
                        )
                      )}
                    </div>
                    <div className="font-mono text-[10px] text-white/60 truncate">
                      {PROFILE.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 font-mono text-[11px] text-[var(--ink-soft)]">
            â†³ tap the card to flip
          </p>
        </div>

        {/* Right: About Bio, Chips & Guitar Lab */}
        <div className="space-y-6">
          <span className="rx-chip">Hello!</span>

          <h2 className="rx-h2">
            A little about <span className="text-[#e3141e]">me</span>
          </h2>

          <p className="text-base sm:text-[17px] text-[var(--ink-soft)] leading-[1.7] max-w-xl">
            Iâ€™m <strong className="text-[var(--ink)] font-bold">{PROFILE.fullName}</strong> â€” a{' '}
            {PROFILE.age}-year-old Grade 10 student and self-taught web developer &amp; AI builder
            from Nashik. I design fast, high-converting websites, real-time dashboards, and
            automated workflows that give local businesses, schools, and creators a seriously
            strong digital presence.
          </p>

          <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-[1.65] max-w-xl">
            Most of my building happens primarily from a smartphone (with occasional laptop
            access), paired with an AI-native workflow that lets me ship ambitious ideas rapidly.
          </p>

          {/* Playful Skill Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {['React', 'TypeScript', 'Three.js', 'Tailwind', 'Supabase', 'Web Audio', 'AI Agents'].map(
              (skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[var(--card)] border border-[var(--line)] text-[var(--ink)] shadow-sm hover:-translate-y-0.5 hover:border-[#e3141e] transition-all cursor-default"
                >
                  {skill}
                </span>
              )
            )}
          </div>

          {/* Metadata Pills */}
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {[
              { icon: MapPin, label: 'Nashik, Maharashtra, India' },
              { icon: GraduationCap, label: 'Grade 10 Â· Self-Taught Dev' },
              { icon: Guitar, label: 'Trinity Certified Acoustic Guitarist' },
              { icon: Palette, label: 'Grade B â€” Intermediate Drawing' },
              { icon: Smartphone, label: 'Mobile-First AI Builder' },
            ].map((meta) => {
              const Icon = meta.icon;
              return (
                <div
                  key={meta.label}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--ink)]"
                >
                  <Icon className="w-4 h-4 text-[#e3141e] shrink-0" />
                  <span>{meta.label}</span>
                </div>
              );
            })}
          </div>

          {/* Compact Web Audio Guitar Chord Lab */}
          <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
                <Guitar className="w-4 h-4 text-[#e3141e]" />
                Mini Guitar Chord Lab
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-soft)]">
                <Volume2 className="w-3.5 h-3.5 text-[#e3141e]" /> Tap to strum
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {CHORDS.map((c) => {
                const playing = activeChord === c.label;
                return (
                  <button
                    key={c.label}
                    onClick={() => playChord(c)}
                    className={`py-2 rounded-xl font-display text-lg tracking-wide border transition-all active:scale-95 ${
                      playing
                        ? 'bg-[#e3141e] text-white border-[#e3141e] scale-105'
                        : 'bg-[var(--paper)] text-[var(--ink)] border-[var(--line)] hover:border-[#e3141e]'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
