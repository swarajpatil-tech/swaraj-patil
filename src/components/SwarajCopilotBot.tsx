import React, { useEffect, useRef, useState } from 'react';
import { X, Send, Minus, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS, SERVICES, CREDENTIALS } from '../data/portfolio';

interface SwarajCopilotBotProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

interface ChatMsg {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  source?: 'live' | 'faq';
}

// Section-aware safe roaming spots & short speech bubbles
const SECTION_SPOTS: Record<string, { pos: string; bubble: string }> = {
  top: { pos: 'bottom-6 right-5', bubble: 'scroll to light the campfire!' },
  about: { pos: 'bottom-6 right-5', bubble: 'try swinging the ID card!' },
  services: { pos: 'bottom-6 left-5', bubble: 'fast sites & automation' },
  skills: { pos: 'bottom-6 right-5', bubble: 'AI + Web Audio + 3D!' },
  projects: { pos: 'bottom-6 right-5', bubble: 'tap any card to flip it' },
  recognition: { pos: 'bottom-6 left-5', bubble: 'Godavari Excellence!' },
  gallery: { pos: 'bottom-6 right-5', bubble: 'click any photo to zoom' },
  contact: { pos: 'bottom-6 right-5', bubble: "let's build yours!" },
};

const STARTERS = [
  'What services does Swaraj offer?',
  'Show me all 10 projects',
  'What awards has he won?',
  'How do I contact Swaraj?',
];

function localFaqAnswer(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('contact') || q.includes('whatsapp') || q.includes('email') || q.includes('instagram') || q.includes('hire') || q.includes('phone')) {
    return `Public contact details for **${PROFILE.fullName}**:\n• WhatsApp: **${PROFILE.phoneDisplay}**\n• Email: **${PROFILE.email}**\n• Instagram: **${PROFILE.instagramHandle}**\n• Available for freelance work in Nashik & worldwide.`;
  }
  if (q.includes('award') || q.includes('godavari') || q.includes('eureka') || q.includes('yip') || q.includes('recognition') || q.includes('certificate')) {
    return `**Main spotlight:** Godavari Foundation — Key Certificate of Excellence (presented at the Godavari Impact & Investment Conclave, Nashik).\n\nAlso recognized with:\n${CREDENTIALS.slice(1).map((c) => `• ${c.title}`).join('\n')}`;
  }
  if (q.includes('service') || q.includes('offer') || q.includes('workflow') || q.includes('dashboard') || q.includes('website')) {
    return `Swaraj offers:\n${SERVICES.map((s) => `• **${s.title}** — ${s.subtitle}`).join('\n')}\n\nMessage him on WhatsApp (**${PROFILE.phoneDisplay}**) to discuss your site.`;
  }
  if (q.includes('project') || q.includes('work') || q.includes('10') || q.includes('quinn') || q.includes('tennis') || q.includes('madly') || q.includes('pforpix')) {
    return `All **10 creations** (live links coming soon):\n${PROJECTS.map((p) => `${p.index}. **${p.title}** — ${p.category}`).join('\n')}`;
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('ai')) {
    return `Skills: React, TypeScript, Vite, Tailwind, Three.js, Framer Motion, Node.js, Express, Netlify Functions, Supabase, Web Audio API, AI-assisted dev, AI agent integration (**Gemini, Claude, Grok**), and prompt design.`;
  }
  return `I'm **Swaraj Copilot**! Ask me only about Swaraj's real **services**, **10 projects**, **skills**, **recognition**, or **contact details** (WhatsApp ${PROFILE.phoneDisplay}).`;
}

/**
 * Original Roaming Bot: "Swaraj Copilot"
 * Small robot with headphones & a tiny guitar pick!
 * Tracks cursor with eyes, blinks, waves, naps when idle, reacts to clicks,
 * moves per section, can be minimized, and calls /.netlify/functions/chat
 * with automatic local FAQ fallback.
 */
export const SwarajCopilotBot: React.FC<SwarajCopilotBotProps> = ({
  isOpen,
  onOpen,
  onClose,
}) => {
  const [spot, setSpot] = useState(SECTION_SPOTS.top);
  const [minimized, setMinimized] = useState(false);
  const [napping, setNapping] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [hop, setHop] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'init',
      role: 'assistant',
      text: `Hey! I’m **Swaraj Copilot** — ask me about Swaraj’s projects, services, skills, awards, or contact details.`,
      source: 'faq',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const botRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<number>(0);

  // Move to a thoughtful spot per section
  useEffect(() => {
    const onScroll = () => {
      let current = 'top';
      for (const id of Object.keys(SECTION_SPOTS)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.48) {
          current = id;
        }
      }
      setSpot(SECTION_SPOTS[current]);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Eyes track cursor + idle nap detector
  useEffect(() => {
    const resetIdle = () => {
      setNapping(false);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setNapping(true), 14000);
    };
    const onMove = (e: MouseEvent) => {
      resetIdle();
      const box = botRef.current?.getBoundingClientRect();
      if (!box) return;
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const a = Math.atan2(e.clientY - cy, e.clientX - cx);
      setEyeOffset({ x: Math.cos(a) * 2.5, y: Math.sin(a) * 2 });
    };
    resetIdle();
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', resetIdle, { passive: true });
    return () => {
      window.clearTimeout(idleTimer.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', resetIdle);
    };
  }, []);

  // Natural blinking
  useEffect(() => {
    const id = window.setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  const sendMessage = async (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text }]);
    if (!override) setInput('');
    setLoading(true);

    // Try Netlify Function first with a 4.5s timeout; seamlessly fall back to grounded local FAQ
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
        signal: controller.signal,
      });
      window.clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) {
          setMessages((prev) => [
            ...prev,
            { id: `a-${Date.now()}`, role: 'assistant', text: data.reply!, source: 'live' },
          ]);
          setLoading(false);
          return;
        }
      }
    } catch {
      // silent fallback
    } finally {
      window.clearTimeout(timer);
    }

    // Guaranteed local FAQ fallback
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: localFaqAnswer(text), source: 'faq' },
      ]);
      setLoading(false);
    }, 260);
  };

  if (minimized && !isOpen) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-5 right-5 z-[75] px-3 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] shadow-lg text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 hover:border-[var(--accent)]"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
        Copilot
      </button>
    );
  }

  return (
    <>
      {!isOpen && (
        <div
          ref={botRef}
          className={`fixed z-[75] transition-all duration-700 ease-out flex flex-col items-end gap-1.5 ${spot.pos}`}
        >
          {/* Short speech bubble */}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              onClick={() => setMinimized(true)}
              title="Minimize Copilot"
              aria-label="Minimize Copilot"
              className="w-5 h-5 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--ink)] flex items-center justify-center shadow"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              onClick={onOpen}
              className="px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--ink)] text-[11px] font-semibold shadow-lg whitespace-nowrap"
            >
              {napping ? 'zZz... tap to wake' : spot.bubble}
            </button>
          </div>

          {/* Original SVG Small Robot with Headphones & Tiny Guitar Pick */}
          <button
            onClick={() => {
              setHop(true);
              setNapping(false);
              setTimeout(() => setHop(false), 320);
              onOpen();
            }}
            aria-label="Open Swaraj Copilot chat"
            className={`relative transition-transform duration-300 ${
              hop ? '-translate-y-3 scale-105' : 'hover:scale-105'
            }`}
          >
            <svg width="64" height="64" viewBox="0 0 80 80" className="drop-shadow-xl">
              {/* Headphone band */}
              <path
                d="M17,39 C17,18 63,18 63,39"
                fill="none"
                stroke="#ea580c"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Left & Right earcups */}
              <rect x="11" y="34" width="9" height="17" rx="4.5" fill="#1d1020" stroke="#fb923c" strokeWidth="1.5" />
              <rect x="60" y="34" width="9" height="17" rx="4.5" fill="#1d1020" stroke="#fb923c" strokeWidth="1.5" />
              {/* Robot body/head */}
              <rect x="19" y="26" width="42" height="34" rx="14" fill="#fffdf9" stroke="#1d1020" strokeWidth="2.5" />
              {/* Visor screen */}
              <rect x="25" y="33" width="30" height="18" rx="7" fill="#111827" />
              {/* Tracking eyes */}
              {blinking || napping ? (
                <>
                  <line x1="31" y1="42" x2="36" y2="42" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="44" y1="42" x2="49" y2="42" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx={33.5 + eyeOffset.x} cy={42 + eyeOffset.y} r="3" fill="#2dd4bf" />
                  <circle cx={46.5 + eyeOffset.x} cy={42 + eyeOffset.y} r="3" fill="#2dd4bf" />
                </>
              )}
              {/* Tiny guitar pick badge on chest */}
              <path
                d="M40,60 C46,60 48,66 40,74 C32,66 34,60 40,60 Z"
                fill="#fbbf24"
                stroke="#1d1020"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>
      )}

      {/* AI Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[90] w-[calc(100vw-2rem)] sm:w-[395px] h-[500px] max-h-[82vh] rounded-[24px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-2xl flex flex-col">
          <div className="px-4 py-3.5 border-b border-[var(--line)] flex items-center justify-between bg-[var(--bg-alt)]">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[var(--accent)] text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <h4 className="font-head font-bold text-sm text-[var(--ink)] leading-none">
                  Swaraj Copilot
                </h4>
                <span className="font-mono text-[10px] text-[var(--ink-soft)]">
                  Grounded · Netlify + FAQ fallback
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close chat"
              className="p-1.5 rounded-full hover:bg-[var(--bg)] text-[var(--ink-soft)] hover:text-[var(--ink)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[84%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[var(--accent)] text-white rounded-br-sm'
                      : 'bg-[var(--bg-alt)] text-[var(--ink)] border border-[var(--line)] rounded-bl-sm'
                  }`}
                >
                  {m.text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
                    part.startsWith('**') && part.endsWith('**') ? (
                      <strong key={i} className="font-bold">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-[11px] font-mono text-[var(--ink-soft)]">Thinking…</div>
            )}
            <div ref={endRef} />
          </div>

          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {STARTERS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="shrink-0 px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--line)] text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-[var(--line)] flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Swaraj..."
              className="flex-1 px-4 py-2 rounded-full bg-[var(--bg)] border border-[var(--line)] text-xs text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-full bg-[var(--accent)] text-white hover:opacity-90"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
