import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  Send,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const ContactFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Swaraj! My name is ${name || 'a visitor'}${
      business ? ` (${business})` : ''
    }. ${message || 'I would love to build a website / digital system with you.'}`;
    const waUrl = `https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <footer id="contact" className="relative pt-24 pb-8 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Bold Ribbon CTA Banner (Portfolio Ref 2 signature!) */}
        <div className="relative rounded-3xl overflow-hidden ribbon-gradient p-8 md:p-14 mb-16 shadow-2xl border border-white/15">
          <div className="relative z-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/85 mb-3">
              // 05 — LET’S BUILD TOGETHER
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white mb-4">
              It’s More Than A Website. It’s Your Growth Engine.
            </h2>
            <p className="text-sm md:text-base text-white/85 leading-relaxed mb-7">
              Want a modern website, business dashboard, or automated WhatsApp workflow that gives
              customers instant confidence in your brand? Let’s talk directly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#09090B] font-bold text-sm hover:scale-[1.03] transition-transform shadow-xl"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send an Email
              </a>
            </div>
          </div>
        </div>

        {/* Contact Grid: Direct Social Links + Quick Project Brief Form */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: MessageCircle,
                label: 'Phone / WhatsApp',
                value: PROFILE.phoneDisplay,
                href: PROFILE.whatsappUrl,
                accent: '#22C55E',
              },
              {
                icon: Mail,
                label: 'Contact Email',
                value: PROFILE.email,
                href: `mailto:${PROFILE.email}`,
                accent: '#F26430',
              },
              {
                icon: Instagram,
                label: 'Instagram',
                value: PROFILE.instagramHandle,
                href: PROFILE.instagramUrl,
                accent: '#E1306C',
              },
              {
                icon: MapPin,
                label: 'Based In',
                value: PROFILE.location,
                href: '#top',
                accent: '#29B6D8',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.06] transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${item.accent}20`, color: item.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                        {item.label}
                      </div>
                      <div className="font-semibold text-sm md:text-base text-white mt-0.5 break-all">
                        {item.value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/35 group-hover:text-white transition-colors shrink-0" />
                </a>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-6 md:p-8 rounded-3xl glass-panel border border-white/10 space-y-4"
          >
            <div>
              <h3 className="font-syne font-bold text-xl text-white">Start a Project Brief</h3>
              <p className="text-xs text-[#F5EFEA]/60 mt-1">
                Fill this in and it opens a pre-written WhatsApp chat directly with Swaraj.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-white/60 block mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Deshmukh"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F26430] transition-colors"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-white/60 block mb-1.5">
                  Business / School / Brand
                </label>
                <input
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="e.g. Nashik Academy"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F26430] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-wider text-white/60 block mb-1.5">
                What do you want to build?
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your website, dashboard, or automation idea..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F26430] transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F26430] hover:bg-[#ff7340] text-white font-semibold text-sm transition-all shadow-lg shadow-[#F26430]/25"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>

              {sent && (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  Opening WhatsApp chat with your brief!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Bottom Links Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-t border-white/10 text-xs text-[#F5EFEA]/55">
          <span>© 2026 {PROFILE.fullName} · Nashik, Maharashtra, India</span>
          <div className="flex items-center gap-5 font-mono uppercase tracking-wider">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#projects" className="hover:text-white transition-colors">Work</a>
            <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
          </div>
        </div>

        {/* Oversized Wordmark Footer (Portfolio Ref 2 Signature!) */}
        <div className="pt-4 select-none overflow-hidden text-center">
          <div className="font-display uppercase text-[22vw] md:text-[18vw] leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#F26430] via-[#F26430]/80 to-[#09090B]">
            SWARAJ
          </div>
        </div>
      </div>
    </footer>
  );
};
