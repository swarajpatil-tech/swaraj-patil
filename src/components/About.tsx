import React, { useState } from 'react';
import { Guitar, Smartphone, Palette, Award, Volume2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const CHORDS: { name: string; label: string; freqs: number[]; color: string }[] = [
  { name: 'E Minor', label: 'Em', freqs: [164.81, 196.0, 246.94, 329.63], color: '#F26430' },
  { name: 'C Major', label: 'C', freqs: [130.81, 164.81, 196.0, 261.63], color: '#29B6D8' },
  { name: 'G Major', label: 'G', freqs: [196.0, 246.94, 293.66, 392.0], color: '#E5B567' },
  { name: 'D Major', label: 'D', freqs: [146.83, 220.0, 293.66, 369.99], color: '#9E7BFF' },
];

export const About: React.FC = () => {
  const [activeChord, setActiveChord] = useState<string | null>(null);

  // Interactive Web Audio API acoustic strum (celebrating Swaraj's Trinity Certification!)
  const playChord = (chord: (typeof CHORDS)[number]) => {
    setActiveChord(chord.label);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      chord.freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, now + idx * 0.045);
        filter.frequency.exponentialRampToValueAtTime(420, now + idx * 0.045 + 1.4);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
        gain.gain.linearRampToValueAtTime(0.11, now + idx * 0.045 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 1.5);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 1.55);
      });
      setTimeout(() => setActiveChord(null), 900);
    } catch {
      setTimeout(() => setActiveChord(null), 500);
    }
  };

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Subtle section background watermark */}
      <div className="pointer-events-none absolute -top-10 left-0 right-0 text-center select-none overflow-hidden">
        <span className="font-display text-[17vw] uppercase tracking-tighter text-stroke-subtle leading-none">
          ABOUT ME
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F26430] mb-3">
              // 01 â€” ABOUT SWARAJ
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
              Young Builder.{' '}
              <span className="text-[#29B6D8]">Serious Craft.</span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#F5EFEA]/65 max-w-md leading-relaxed">
            Built with curiosity, design instinct, and AI-native speed â€” mostly right from a
            smartphone with occasional laptop access.
          </p>
        </div>

        {/* Main Split Layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Portraits flanked by expressive waveform bars (Ref 2 homage) */}
          <div className="lg:col-span-6">
            <div className="relative flex items-center justify-center gap-3 md:gap-4">
              {/* Left Waveform Bars */}
              <div className="hidden sm:flex items-center gap-1.5 h-44">
                {[0.25, 0.55, 0.85, 0.45, 0.95, 0.6].map((h, i) => (
                  <span
                    key={i}
                    className="w-1.5 rounded-full wave-bar bg-white/15"
                    style={
                      {
                        height: `${Math.round(h * 100)}%`,
                        '--dur': `${1.1 + i * 0.18}s`,
                        '--delay': `${i * 0.1}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>

              {/* Dual Staggered Photo Cards */}
              <div className="grid grid-cols-2 gap-4 flex-1 max-w-md">
                <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl translate-y-4">
                  <img
                    src="./images/swaraj-guitar.webp"
                    alt="Swaraj with blue acoustic guitar"
                    className="w-full h-64 sm:h-72 object-cover object-top"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl -translate-y-4">
                  <img
                    src="./images/swaraj-nature.webp"
                    alt="Swaraj looking over greenery"
                    className="w-full h-64 sm:h-72 object-cover object-center"
                  />
                </div>
              </div>

              {/* Right Waveform Bars */}
              <div className="hidden sm:flex items-center gap-1.5 h-44">
                {[0.6, 0.95, 0.45, 0.85, 0.55, 0.25].map((h, i) => (
                  <span
                    key={i}
                    className="w-1.5 rounded-full wave-bar bg-gradient-to-t from-[#F26430]/70 to-[#29B6D8]/70"
                    style={
                      {
                        height: `${Math.round(h * 100)}%`,
                        '--dur': `${1.2 + i * 0.16}s`,
                        '--delay': `${i * 0.12}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            </div>

            {/* Interactive Mini Guitar Chord Lab (Web Audio API) */}
            <div className="mt-10 p-5 rounded-2xl glass-panel">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <Guitar className="w-4 h-4 text-[#E5B567]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/80">
                    Interactive Web Audio Guitar Lab
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#29B6D8]">
                  <Volume2 className="w-3.5 h-3.5" /> Tap a chord
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {CHORDS.map((chord) => {
                  const isPlaying = activeChord === chord.label;
                  return (
                    <button
                      key={chord.label}
                      onClick={() => playChord(chord)}
                      className={`py-2.5 px-2 rounded-xl border text-center transition-all active:scale-95 ${
                        isPlaying
                          ? 'bg-white text-[#09090B] border-white scale-105 shadow-lg'
                          : 'bg-white/[0.04] border-white/10 text-white hover:bg-white/10'
                      }`}
                    >
                      <div className="font-display text-xl leading-none">{chord.label}</div>
                      <div className="font-mono text-[9px] uppercase tracking-wider opacity-65 mt-1">
                        {chord.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Editorial Bio & Story Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-syne font-bold text-2xl md:text-3xl text-white leading-snug">
              Hi, Iâ€™m <span className="text-[#F26430]">{PROFILE.fullName}</span> â€” a Grade 10
              student from Nashik building websites &amp; AI tools that help real businesses win
              online.
            </h3>

            <p className="text-[#F5EFEA]/75 leading-relaxed">
              Most businesses donâ€™t just need a â€œpretty pageâ€ â€” they need a digital presence that
              builds instant confidence, automates repetitive work, and turns clicks into real
              customers. By combining modern web engineering, sharp UI/UX instincts, and AI-driven
              workflows, I deliver agency-grade digital products fast and thoughtfully.
            </p>

            {/* 4 Identity Cards */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  icon: Smartphone,
                  title: 'Mobile-First Hustle',
                  desc: 'Comfortable learning, designing, and shipping real web projects primarily from a phone, plus occasional laptop access.',
                  color: '#29B6D8',
                },
                {
                  icon: Guitar,
                  title: 'Trinity Certified Guitarist',
                  desc: 'Musical discipline fuels my pacing, rhythm, and Web Audio API interactive sound experiences.',
                  color: '#E5B567',
                },
                {
                  icon: Palette,
                  title: 'Grade B Drawing Artist',
                  desc: 'Intermediate drawing certification sharpens composition, color balance, and visual storytelling in UI/UX.',
                  color: '#F26430',
                },
                {
                  icon: Award,
                  title: 'Recognized Innovator',
                  desc: 'Exhibited at the Godavari Conclave before Nashikâ€™s District Magistrate & Collector, plus AI Fest honors.',
                  color: '#9E7BFF',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-colors"
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${item.color}1E`, color: item.color }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-semibold text-sm text-white mb-1">{item.title}</h4>
                    <p className="text-xs text-[#F5EFEA]/65 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
