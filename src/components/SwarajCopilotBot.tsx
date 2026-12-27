import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Minus, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS, SERVICES, CREDENTIALS } from '../data/portfolio';

const Bot3D = lazy(() => import('./Bot3D'));

interface SwarajCopilotBotProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  activeDoorLabel?: string | null;
}

interface ChatMsg {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

interface SectionConfig {
  side: 'right' | 'left';
  bubble: string;
}

// Calm roaming spots: stays smoothly on the right except 2 quiet moments on the left
const SECTION_MAP: Record<string, SectionConfig> = {
  top: { side: 'right', bubble: "Hi! I'm Swaraj's buddy." },
  about: { side: 'right', bubble: 'Try swinging the ID card!' },
  services: { side: 'left', bubble: 'Need a website? Look here.' },
  doors: { side: 'right', bubble: 'Pick a door!' },
  automation: { side: 'right', bubble: 'Watch the automation work.' },
  'models-3d': { side: 'right', bubble: 'Spin the 3D model!' },
  recognition: { side: 'left', bubble: 'Proud moments.' },
  timeline: { side: 'right', bubble: "Here's the journey so far." },
  estimator: { side: 'right', bubble: 'Plan your project here.' },
  social: { side: 'right', bubble: 'Photos of Swaraj.' },
  contact: { side: 'right', bubble: "Let's build yours!" },
};

const STARTERS = [
  'What services does Swaraj offer?',
  'Show me all 14 projects & live links',
  'What awards has he won?',
  'How do I contact Swaraj?',
];

function localFaqAnswer(input: string): string {
  const q = input.toLowerCase();
  if (
    q.includes('contact') ||
    q.includes('whatsapp') ||
    q.includes('email') ||
    q.includes('instagram') ||
    q.includes('hire') ||
    q.includes('phone')
  ) {
    return `Public contact details for **${PROFILE.fullName}**:\n• WhatsApp: **${PROFILE.phoneDisplay}**\n• Email: **${PROFILE.email}**\n• Instagram: **${PROFILE.instagramHandle}**\n• Available for freelance work in Nashik & remote worldwide.`;
  }
  if (
    q.includes('award') ||
    q.includes('godavari') ||
    q.includes('eureka') ||
    q.includes('yip') ||
    q.includes('recognition') ||
    q.includes('certificate')
  ) {
    return `**Main spotlight:** Godavari Foundation — Key Certificate of Excellence (presented at the Godavari Impact & Investment Conclave, Nashik).\n\nAlso recognized with:\n${CREDENTIALS.slice(1)
      .map((c) => `• ${c.title}`)
      .join('\n')}`;
  }
  if (
    q.includes('service') ||
    q.includes('offer') ||
    q.includes('workflow') ||
    q.includes('dashboard') ||
    q.includes('website')
  ) {
    return `Swaraj offers:\n${SERVICES.map((s) => `• **${s.title}** — ${s.subtitle}`).join('\n')}\n\nMessage him on WhatsApp (**${PROFILE.phoneDisplay}**) to discuss your project.`;
  }
  if (
    q.includes('project') ||
    q.includes('work') ||
    q.includes('14') ||
    q.includes('10') ||
    q.includes('link') ||
    q.includes('jarvis') ||
    q.includes('physica') ||
    q.includes('tennis') ||
    q.includes('madly') ||
    q.includes('pforpix') ||
    q.includes('nees')
  ) {
    return `All **${PROJECTS.length} builds** from Swaraj's portfolio:\n${PROJECTS.map((p) => {
      const link = p.liveUrl || p.repoUrl;
      return `${p.index}. **${p.title}** — ${link ? link.replace(/^https?:\/\//, '') : p.status}`;
    }).join('\n')}`;
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('ai')) {
    return `Core stack: React, TypeScript, Vite, Tailwind CSS, Three.js / WebGL, Framer Motion, GSAP, Node.js, Express, Supabase, Web Audio API, and AI agent workflows (**Gemini, Claude, Grok**).`;
  }
  return `I'm **Swaraj Copilot**! Ask me about Swaraj's **services**, **${PROJECTS.length} projects & live links**, **skills**, **recognition**, or **contact details** (WhatsApp ${PROFILE.phoneDisplay}).`;
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export const SwarajCopilotBot: React.FC<SwarajCopilotBotProps> = ({
  isOpen,
  onOpen,
  onClose,
  activeDoorLabel,
}) => {
  const [sectionId, setSectionId] = useState<string>('top');
  const [side, setSide] = useState<'right' | 'left'>('right');
  const [minimized, setMinimized] = useState(false);
  const [napping, setNapping] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [waving, setWaving] = useState(false);
  const [excited, setExcited] = useState(false);
  const [jumpPhase, setJumpPhase] = useState<'idle' | 'crouch' | 'air' | 'land'>('idle');
  const [tabHidden, setTabHidden] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);

  // Typewriter bubble state (shown on phones too, auto-fades after 4s)
  const [targetLine, setTargetLine] = useState(SECTION_MAP.top.bubble);
  const [typedLine, setTypedLine] = useState('');
  const [bubbleVisible, setBubbleVisible] = useState(true);

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'init',
      role: 'assistant',
      text: `Hey! I'm **Swaraj Copilot** — ask me about Swaraj's **${PROJECTS.length} projects**, live links, services, skills, awards, or contact details.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<number>(0);
  const scrollDebounce = useRef<number>(0);
  const fadeTimer = useRef<number>(0);
  const botRef = useRef<HTMLDivElement>(null);

  // Check WebGL & reduced motion & tab visibility
  useEffect(() => {
    setWebglOk(canUseWebGL());
    setReducedMotion(
      typeof window !== 'undefined' &&
        Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    );
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Typewriter effect + auto-fade after 4s
  useEffect(() => {
    if (isOpen || minimized) return;
    window.clearTimeout(fadeTimer.current);
    setBubbleVisible(true);
    setTypedLine('');

    if (reducedMotion) {
      setTypedLine(targetLine);
      fadeTimer.current = window.setTimeout(() => setBubbleVisible(false), 4000);
      return;
    }

    let idx = 0;
    const typeId = window.setInterval(() => {
      idx++;
      setTypedLine(targetLine.slice(0, idx));
      if (idx >= targetLine.length) {
        window.clearInterval(typeId);
        fadeTimer.current = window.setTimeout(() => setBubbleVisible(false), 4000);
      }
    }, 28);

    return () => {
      window.clearInterval(typeId);
      window.clearTimeout(fadeTimer.current);
    };
  }, [targetLine, isOpen, minimized, reducedMotion]);

  // Trigger gentle, calm glide between sides (no bouncy/annoying constant jumping!)
  const lastMoveRef = useRef<number>(0);
  const triggerJumpToSide = (nextSide: 'left' | 'right') => {
    if (nextSide === side || reducedMotion) {
      setSide(nextSide);
      return;
    }
    const now = Date.now();
    if (now - lastMoveRef.current < 2600) return;
    lastMoveRef.current = now;
    setJumpPhase('air');
    setSide(nextSide);
    window.setTimeout(() => setJumpPhase('idle'), 520);
  };

  // IntersectionObserver across all real section IDs (debounced so fast scrolling lands once!)
  useEffect(() => {
    const ids = Object.keys(SECTION_MAP);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const nextId = visible[0].target.id;
        window.clearTimeout(scrollDebounce.current);
        scrollDebounce.current = window.setTimeout(() => {
          setSectionId((prev) => {
            if (prev === nextId) return prev;
            const cfg = SECTION_MAP[nextId];
            if (cfg) {
              setTargetLine(cfg.bubble);
              triggerJumpToSide(cfg.side);
            }
            return nextId;
          });
        }, 150);
      },
      { threshold: [0.22, 0.45, 0.65] }
    );

    elements.forEach((el) => obs.observe(el));
    return () => {
      window.clearTimeout(scrollDebounce.current);
      obs.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side, reducedMotion]);

  // React excitedly when a door is opened in ThreeDoorsSection!
  useEffect(() => {
    if (!activeDoorLabel) return;
    setNapping(false);
    setExcited(true);
    setWaving(true);
    setTargetLine(`Opening ${activeDoorLabel}!`);
    setJumpPhase('air');
    const t1 = window.setTimeout(() => setJumpPhase('land'), 360);
    const t2 = window.setTimeout(() => setJumpPhase('idle'), 600);
    const t3 = window.setTimeout(() => {
      setExcited(false);
      setWaving(false);
    }, 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [activeDoorLabel]);

  // Track mouse / last touch + 14-second idle nap detector
  useEffect(() => {
    const resetIdle = () => {
      setNapping(false);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        setNapping(true);
        setTargetLine('zZz...');
      }, 14000);
    };

    const updatePointer = (cx: number, cy: number) => {
      resetIdle();
      const box = botRef.current?.getBoundingClientRect();
      if (!box) return;
      const nx = THREE_CLAMP((cx - (box.left + box.width / 2)) / 240, -1, 1);
      const ny = THREE_CLAMP((-(cy - (box.top + box.height / 2))) / 240, -1, 1);
      setPointer({ x: nx, y: ny });
    };

    const onMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    resetIdle();
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('scroll', resetIdle, { passive: true });
    return () => {
      window.clearTimeout(idleTimer.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('scroll', resetIdle);
    };
  }, []);

  // SVG fallback blinking
  useEffect(() => {
    if (webglOk) return;
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 3600);
    return () => window.clearInterval(id);
  }, [webglOk]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  const handleBotClick = () => {
    setNapping(false);
    setWaving(true);
    setExcited(true);
    window.setTimeout(() => {
      setWaving(false);
      setExcited(false);
      onOpen();
    }, 260);
  };

  // Instant, zero-error local FAQ response (works cleanly on static GitHub Pages)
  const sendMessage = (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text }]);
    if (!override) setInput('');
    setLoading(true);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: localFaqAnswer(text) },
      ]);
      setLoading(false);
    }, 240);
  };

  if (minimized && !isOpen) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 right-4 z-[140] px-3.5 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] shadow-lg text-xs font-bold text-[var(--ink)] flex items-center gap-1.5 hover:border-[var(--accent)]"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
        Copilot
      </button>
    );
  }

  // Keep cleanly above bottom-left sound/theme buttons when resting on the left side!
  const posClass =
    side === 'left'
      ? 'bottom-20 sm:bottom-20 left-3 sm:left-5 items-start'
      : 'bottom-4 sm:bottom-5 right-3 sm:right-5 items-end';

  const jumpAnim =
    jumpPhase === 'crouch'
      ? { scaleX: 1.06, scaleY: 0.94, y: 4 }
      : jumpPhase === 'air'
        ? { scaleX: 0.98, scaleY: 1.03, y: -16 }
        : jumpPhase === 'land'
          ? { scaleX: 1.04, scaleY: 0.96, y: 2 }
          : { scaleX: 1, scaleY: 1, y: 0 };

  const paused = tabHidden || minimized || isOpen;

  return (
    <>
      {/* KEEP Bot3D MOUNTED across chat open/close so WebGL context is never lost or replaced by SVG! */}
      <motion.div
        ref={botRef}
        layout
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 110, damping: 22 }
        }
        className={`fixed z-[140] flex flex-col gap-1 max-w-[calc(100vw-24px)] transition-opacity duration-300 ${posClass} ${
          isOpen ? 'opacity-0 pointer-events-none scale-90' : 'opacity-100 pointer-events-none'
        }`}
        aria-hidden={isOpen}
        data-section={sectionId}
      >
          {/* Speech Bubble + Minimize Button (visible on phones too, clamped on screen) */}
          <div
            className={`flex items-center gap-1.5 pointer-events-auto ${
              side === 'left' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <button
              type="button"
              onClick={() => setMinimized(true)}
              title="Minimize Copilot"
              aria-label="Minimize Copilot"
              className="w-6 h-6 rounded-full bg-[var(--card)]/90 backdrop-blur-md border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--ink)] flex items-center justify-center shadow shrink-0"
            >
              <Minus className="w-3 h-3" />
            </button>

            <AnimatePresence>
              {(bubbleVisible || napping) && (
                <motion.button
                  key={napping ? 'nap' : targetLine}
                  type="button"
                  initial={{ opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={handleBotClick}
                  className="px-3 py-1.5 rounded-2xl bg-[var(--card)]/95 backdrop-blur-md border border-[var(--line)] text-[var(--ink)] text-[11px] font-semibold shadow-xl max-w-[200px] sm:max-w-[240px] text-left leading-snug"
                >
                  {napping ? 'zZz… tap to wake' : typedLine}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* 3D Bot Container (140px desktop, 88px phones) with subtle glow */}
          <motion.button
            type="button"
            onClick={handleBotClick}
            onMouseEnter={() => {
              setHovered(true);
              setNapping(false);
            }}
            onMouseLeave={() => setHovered(false)}
            animate={jumpAnim}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            aria-label="Open Swaraj Copilot chat"
            className="pointer-events-auto relative w-[88px] h-[88px] sm:w-[140px] sm:h-[140px] cursor-pointer focus:outline-none select-none"
          >
            {/* Soft warm/teal glow behind the buddy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-full blur-2xl opacity-35"
              style={{
                background:
                  'radial-gradient(circle, rgba(45,212,191,0.55) 0%, rgba(234,88,12,0.35) 55%, transparent 75%)',
              }}
            />

            {webglOk ? (
              <Suspense fallback={null}>
                <Bot3D
                  pointer={pointer}
                  napping={napping}
                  hovered={hovered}
                  excited={excited}
                  waving={waving}
                  paused={paused}
                  reducedMotion={reducedMotion}
                  onWebGLFail={() => setWebglOk(false)}
                />
              </Suspense>
            ) : (
              /* Clean SVG fallback if WebGL fails */
              <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-xl">
                <path
                  d="M17,39 C17,18 63,18 63,39"
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <rect
                  x="11"
                  y="34"
                  width="9"
                  height="17"
                  rx="4.5"
                  fill="#1d1020"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
                <rect
                  x="60"
                  y="34"
                  width="9"
                  height="17"
                  rx="4.5"
                  fill="#1d1020"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
                <rect
                  x="19"
                  y="26"
                  width="42"
                  height="34"
                  rx="14"
                  fill="#fff6e8"
                  stroke="#1d1020"
                  strokeWidth="2.5"
                />
                <rect x="25" y="33" width="30" height="18" rx="7" fill="#120c16" />
                {blinking || napping ? (
                  <>
                    <line x1="31" y1="42" x2="36" y2="42" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="44" y1="42" x2="49" y2="42" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx={33.5 + pointer.x * 2.5} cy={42 - pointer.y * 2} r="3" fill="#2dd4bf" />
                    <circle cx={46.5 + pointer.x * 2.5} cy={42 - pointer.y * 2} r="3" fill="#2dd4bf" />
                  </>
                )}
                <path
                  d="M40,60 C46,60 48,66 40,74 C32,66 34,60 40,60 Z"
                  fill="#fbbf24"
                  stroke="#1d1020"
                  strokeWidth="1.8"
                />
              </svg>
            )}
          </motion.button>
        </motion.div>

      {/* Clean FAQ Chat Drawer (no Netlify label, no dead API call) */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-[150] w-[calc(100vw-2rem)] sm:w-[395px] h-[500px] max-h-[82vh] rounded-[24px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-2xl flex flex-col">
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
                  Portfolio Guide · Instant FAQ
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
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line ${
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

function THREE_CLAMP(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}
