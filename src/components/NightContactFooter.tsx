import React, { useEffect, useState } from 'react';
import { Mail, MessageCircle, Instagram, Phone, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const NightContactFooter: React.FC = () => {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="contact"
      className="relative bg-[#07070d] text-white pt-28 pb-10 overflow-hidden"
    >
      {/* Subtle Night Starry Dots */}
      <div className="pointer-events-none absolute inset-0 opacity-45">
        {Array.from({ length: 34 }, (_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white star-twinkle"
            style={
              {
                left: `${(i * 41.7) % 100}%`,
                top: `${(i * 19.3) % 58}%`,
                width: i % 4 === 0 ? 2.5 : 1.5,
                height: i % 4 === 0 ? 2.5 : 1.5,
                '--dur': `${2.4 + (i % 4) * 0.8}s`,
                '--delay': `${(i % 6) * 0.35}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Glowing Moon top-right (exact porfoliorx signature!) */}
      <div
        className="pointer-events-none absolute -top-10 right-[6%] w-40 h-40 sm:w-52 sm:h-52 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 38% 35%, #ffffff 0%, #f3efe2 56%, #bdb6a0 100%)',
          boxShadow: '0 0 110px 30px rgba(243,239,226,0.18)',
        }}
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-8">
        {/* Giant "HAVE AN IDEA?" with tilted crimson V + italic gold "LET'S CONNECT" */}
        <div className="text-center mb-14">
          <h2 className="font-display uppercase text-[clamp(3.6rem,11vw,8.6rem)] leading-[0.88] tracking-tight select-none">
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-[#eef0ff] to-[#b9c0f5]">
              HA
            </span>
            <span className="inline-block text-[#e3141e] -rotate-6 mx-[1px] drop-shadow-[0_0_24px_rgba(227,20,30,0.45)]">
              V
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-[#eef0ff] to-[#b9c0f5]">
              E AN IDEA?
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-xl font-black italic tracking-[0.22em] uppercase text-[#ffd24d]">
            LET’S CONNECT
          </p>
        </div>

        {/* Exact 3-Column Dark Bento Card (porfoliorx signature!) */}
        <div className="rounded-[26px] bg-[#111122]/90 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl grid lg:grid-cols-12">
          {/* Left Col: Top Email Tile + Bottom 3 Social Split */}
          <div className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex-1 p-7 flex flex-col items-center justify-center text-center border-b border-white/10 hover:bg-white/[0.04] transition-colors"
            >
              <Mail className="w-7 h-7 text-white mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-sm sm:text-base text-white break-all">
                {PROFILE.email}
              </div>
              <div className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 group-hover:text-[#ef3a41] transition-colors">
                Send me an email <ArrowRight className="w-3 h-3" />
              </div>
            </a>

            <div className="grid grid-cols-3 divide-x divide-white/10">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="p-5 flex flex-col items-center justify-center gap-2 hover:bg-white/[0.05] transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-semibold text-white/85">WhatsApp</span>
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-5 flex flex-col items-center justify-center gap-2 hover:bg-white/[0.05] transition-colors"
              >
                <Instagram className="w-5 h-5 text-pink-400" />
                <span className="text-xs font-semibold text-white/85">Instagram</span>
              </a>
              <a
                href={`tel:+${PROFILE.phoneRaw}`}
                className="p-5 flex flex-col items-center justify-center gap-2 hover:bg-white/[0.05] transition-colors"
              >
                <Phone className="w-5 h-5 text-sky-400" />
                <span className="text-xs font-semibold text-white/85">Call</span>
              </a>
            </div>
          </div>

          {/* Center Col: Night Coder Desk SVG + Live IST Clock */}
          <div className="lg:col-span-4 p-6 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
            <svg
              viewBox="0 0 280 155"
              className="w-full max-w-[260px] rounded-2xl border border-white/10 mb-5"
            >
              <rect width="280" height="155" fill="#181534" />
              {/* City skyline */}
              <rect x="0" y="92" width="38" height="63" fill="#0e0c22" />
              <rect x="44" y="68" width="42" height="87" fill="#12102b" />
              <rect x="94" y="84" width="32" height="71" fill="#0e0c22" />
              <rect x="190" y="60" width="46" height="95" fill="#12102b" />
              <rect x="242" y="80" width="38" height="75" fill="#0e0c22" />
              {/* Tiny glowing windows */}
              <rect x="54" y="78" width="5" height="5" fill="#ffd24d" opacity="0.8" />
              <rect x="68" y="90" width="5" height="5" fill="#ffd24d" opacity="0.55" />
              <rect x="202" y="72" width="5" height="5" fill="#ffd24d" opacity="0.7" />
              {/* Window moon */}
              <circle cx="230" cy="34" r="14" fill="#f3efe2" />
              <circle cx="236" cy="30" r="12" fill="#181534" />
              {/* Desk */}
              <rect x="20" y="128" width="240" height="27" fill="#0b0a17" />
              {/* Dual glowing monitors */}
              <rect x="74" y="82" width="60" height="38" rx="4" fill="#e3141e" opacity="0.9" />
              <rect x="148" y="82" width="60" height="38" rx="4" fill="#2563eb" opacity="0.9" />
              {/* Code lines */}
              <line x1="82" y1="94" x2="112" y2="94" stroke="white" strokeWidth="2.5" opacity="0.75" />
              <line x1="82" y1="103" x2="124" y2="103" stroke="white" strokeWidth="2.5" opacity="0.55" />
              <line x1="156" y1="94" x2="188" y2="94" stroke="white" strokeWidth="2.5" opacity="0.75" />
              <line x1="156" y1="103" x2="196" y2="103" stroke="white" strokeWidth="2.5" opacity="0.55" />
              {/* Developer silhouette with headphones */}
              <circle cx="140" cy="110" r="15" fill="#090814" />
              <path
                d="M124,110 A16,16 0 0,1 156,110"
                fill="none"
                stroke="#e3141e"
                strokeWidth="3"
              />
              <path d="M116,155 Q140,122 164,155 Z" fill="#090814" />
            </svg>

            <div className="font-display text-3xl sm:text-4xl tracking-wider text-white">
              {istTime || '12:00:00 AM'}
            </div>
            <p className="text-[11px] text-white/50 mt-1">
              IST (UTC +5:30) · Replies fast on WhatsApp
            </p>
          </div>

          {/* Right Col: Wireframe Globe + Nashik Location + Green Status */}
          <div className="lg:col-span-3 p-6 flex flex-col items-center justify-center text-center">
            <svg viewBox="0 0 140 140" className="w-28 h-28 mb-4">
              <circle
                cx="70"
                cy="70"
                r="52"
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(185,192,245,0.35)"
                strokeWidth="1.2"
              />
              <ellipse
                cx="70"
                cy="70"
                rx="52"
                ry="22"
                fill="none"
                stroke="rgba(185,192,245,0.22)"
                strokeWidth="1"
              />
              <ellipse
                cx="70"
                cy="70"
                rx="22"
                ry="52"
                fill="none"
                stroke="rgba(185,192,245,0.22)"
                strokeWidth="1"
              />
              <line x1="18" y1="70" x2="122" y2="70" stroke="rgba(185,192,245,0.2)" />
              <line x1="70" y1="18" x2="70" y2="122" stroke="rgba(185,192,245,0.2)" />
              {/* Glowing red pin dot */}
              <circle cx="96" cy="54" r="9" fill="#e3141e" opacity="0.28" />
              <circle cx="96" cy="54" r="4" fill="#ef3a41" />
            </svg>
            <div className="font-bold text-sm text-white">{PROFILE.location}</div>
            <div className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-white/75">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.availability}
            </div>
          </div>
        </div>

        {/* Pull Quote with Crimson Quotes (exact porfoliorx touch!) */}
        <div className="my-20 text-center max-w-3xl mx-auto">
          <p className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            <span className="text-[#e3141e] mr-1">“</span>
            Today I build the websites. Tomorrow, the AI.
            <span className="text-[#e3141e] ml-1">”</span>
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
            — {PROFILE.brandName} · {PROFILE.phoneDisplay}
          </p>
        </div>

        {/* Bottom Footer Bar */}
        <footer className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <span>© 2026 {PROFILE.fullName}. All rights reserved.</span>
          <span>Designed and built by {PROFILE.brandName}</span>
        </footer>
      </div>
    </section>
  );
};
