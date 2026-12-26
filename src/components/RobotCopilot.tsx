import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Terminal, X, Send, Bot } from 'lucide-react';
import { PROFILE, PROJECTS, SERVICES, CREDENTIALS } from '../data/portfolio';

interface RobotCopilotProps {
  isOpen: boolean;
  activeTab: 'chat' | 'terminal';
  onOpen: (tab: 'chat' | 'terminal') => void;
  onClose: () => void;
  onToggleTheme: () => void;
}

interface ChatMsg {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const SECTION_HINTS: Record<string, string> = {
  top: 'scroll to see nightfall!',
  about: "beep! that's Swaraj",
  services: "here's how he helps",
  stack: 'his favourite tools',
  work: 'tap a poster to flip!',
  gallery: 'optimized photos',
  certificates: 'Godavari honor!',
  contact: 'say hi! 👋',
};

const STARTERS = [
  'What services does Swaraj offer?',
  'Show all 10 projects',
  'Awards & Godavari certificate',
  'How do I contact him?',
];

function copilotAnswer(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('contact') || q.includes('hire') || q.includes('whatsapp') || q.includes('email') || q.includes('instagram')) {
    return `Reach **${PROFILE.fullName}**:\n• WhatsApp: **${PROFILE.phoneDisplay}**\n• Email: **${PROFILE.email}**\n• Instagram: **${PROFILE.instagramHandle}**\n• Location: ${PROFILE.location}\n\nCurrently **available for freelance**!`;
  }
  if (q.includes('award') || q.includes('cert') || q.includes('godavari') || q.includes('eureka') || q.includes('yip')) {
    return `Highlight: **Godavari Foundation / Conclave** — presented innovation to Hon. Shri. Ayush Prasad, Collector & District Magistrate, Nashik (24 Feb 2026).\n\nAll honors:\n${CREDENTIALS.map((c) => `• ${c.title}`).join('\n')}`;
  }
  if (q.includes('service') || q.includes('offer') || q.includes('website') || q.includes('dashboard') || q.includes('automation')) {
    return `Core services:\n${SERVICES.map((s) => `• **${s.title}** — ${s.subtitle}`).join('\n')}\n\nMessage him on WhatsApp (**${PROFILE.phoneDisplay}**) to get started!`;
  }
  if (q.includes('project') || q.includes('work') || q.includes('10') || q.includes('quinn') || q.includes('tennis')) {
    return `Swaraj has **10 creations**:\n${PROJECTS.map((p) => `${p.index}. **${p.title}** (${p.category})`).join('\n')}\n\nTap any poster in the Work section to flip it and open its case study!`;
  }
  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('ai')) {
    return `Stack: **React, TypeScript, Vite, Tailwind, Three.js, Framer Motion, Web Audio API, Node.js, Express, Netlify Functions, Supabase, Python/PySide6, MediaPipe**, and multi-LLM AI (**Gemini, Claude, Grok**).`;
  }
  return `Hey! I'm **Swaraj Copilot**. Ask me about Swaraj's **10 projects**, **services**, **Godavari Conclave award**, **tech stack**, or **contact details**!`;
}

export const RobotCopilot: React.FC<RobotCopilotProps> = ({
  isOpen,
  activeTab,
  onOpen,
  onClose,
  onToggleTheme,
}) => {
  const [hint, setHint] = useState(SECTION_HINTS.top);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'w0',
      role: 'assistant',
      text: `Hey! I'm **Swaraj Copilot** — ask me about Swaraj's projects, services, awards, or switch to the **Terminal** tab for fun.`,
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [termLines, setTermLines] = useState<string[]>([
    'swaraj@portfolio ~ zsh',
    'Type "help" to see available commands.',
  ]);
  const [termInput, setTermInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  // Contextual speech bubble as you scroll (exact porfoliorx signature!)
  useEffect(() => {
    const ids = Object.keys(SECTION_HINTS);
    const onScroll = () => {
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = id;
        }
      }
      setHint(SECTION_HINTS[current]);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, termLines, isOpen, activeTab]);

  const sendChat = (override?: string) => {
    const text = (override ?? chatInput).trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `u${Date.now()}`, role: 'user', text }]);
    if (!override) setChatInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `a${Date.now()}`, role: 'assistant', text: copilotAnswer(text) },
      ]);
    }, 320);
  };

  const runTerminal = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    const out: string[] = [`$ ${raw}`];

    if (cmd === 'help') {
      out.push('Commands: whoami, ls, ls projects, contact, theme, date, clear, exit');
    } else if (cmd === 'whoami') {
      out.push(`${PROFILE.fullName} — 16 y/o Web Dev, UI/UX Designer & AI Builder (${PROFILE.location})`);
    } else if (cmd === 'ls') {
      out.push('about.txt   services.txt   stack.txt   projects/   certificates/');
    } else if (cmd === 'ls projects') {
      PROJECTS.forEach((p) => out.push(`  [${p.index}] ${p.title} (${p.category})`));
    } else if (cmd === 'contact') {
      out.push(`WhatsApp: ${PROFILE.phoneDisplay}`);
      out.push(`Email:    ${PROFILE.email}`);
      out.push(`IG:       ${PROFILE.instagramHandle}`);
    } else if (cmd === 'theme') {
      onToggleTheme();
      out.push('Toggled Light/Dark theme.');
    } else if (cmd === 'date') {
      out.push(new Date().toString());
    } else if (cmd === 'clear') {
      setTermLines([]);
      setTermInput('');
      return;
    } else if (cmd === 'exit') {
      onClose();
      setTermInput('');
      return;
    } else {
      out.push(`zsh: command not found: ${raw}. Try "help".`);
    }

    setTermLines((prev) => [...prev, ...out]);
    setTermInput('');
  };

  return (
    <>
      {/* Floating Glowing Robot Companion with Contextual Speech Bubble */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-[70] flex items-end gap-2.5">
          <button
            onClick={() => onOpen('chat')}
            className="hidden sm:block mb-3 px-3 py-1.5 rounded-full bg-[#f3efe2] text-[#0d0d0f] text-[11px] font-bold shadow-lg border border-black/10 whitespace-nowrap hover:scale-105 transition-transform"
          >
            {hint}
          </button>

          <button
            onClick={() => onOpen('chat')}
            aria-label="Open Swaraj Copilot and Terminal"
            className="bot-float relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6d5dfc] via-[#4f46e5] to-[#1e1b4b] border border-white/25 shadow-[0_14px_34px_-6px_rgba(79,70,229,0.75)] flex flex-col items-center justify-center hover:scale-105 transition-transform"
          >
            <div className="w-9 h-5 rounded-md bg-[#09091a] flex items-center justify-center gap-2 border border-white/15">
              <span className="w-1.5 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
              <span className="w-1.5 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0d0d0f]" />
          </button>
        </div>
      )}

      {/* Drawer: AI Chat + Interactive Terminal */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[85] w-[calc(100vw-2rem)] sm:w-[410px] h-[520px] max-h-[82vh] rounded-[24px] overflow-hidden bg-[#0e0e19] text-white border border-white/15 shadow-2xl flex flex-col">
          {/* Top Bar */}
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full">
              <button
                onClick={() => onOpen('chat')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'chat' ? 'bg-[#e3141e] text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                <Sparkles className="w-3 h-3" /> Copilot
              </button>
              <button
                onClick={() => onOpen('terminal')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'terminal' ? 'bg-[#e3141e] text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                <Terminal className="w-3 h-3" /> Terminal
              </button>
            </div>
            <button
              onClick={onClose}
              aria-label="Close assistant"
              className="p-1.5 rounded-full bg-white/10 hover:bg-[#e3141e] text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {activeTab === 'chat' ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {m.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-full bg-[#e3141e]/20 text-[#ef3a41] flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line ${
                        m.role === 'user'
                          ? 'bg-[#e3141e] text-white rounded-br-sm'
                          : 'bg-white/[0.07] border border-white/10 text-white/90 rounded-bl-sm'
                      }`}
                    >
                      {m.text.split(/(\*\*.*?\*\*)/g).map((part, idx) =>
                        part.startsWith('**') && part.endsWith('**') ? (
                          <strong key={idx} className="text-white font-bold">
                            {part.slice(2, -2)}
                          </strong>
                        ) : (
                          <span key={idx}>{part}</span>
                        )
                      )}
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendChat(s)}
                    className="shrink-0 px-3 py-1 rounded-full bg-white/[0.07] hover:bg-white/15 border border-white/10 text-[11px] text-white/80"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendChat();
                }}
                className="p-3 border-t border-white/10 flex gap-2"
              >
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about Swaraj..."
                  className="flex-1 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs text-white focus:outline-none focus:border-[#e3141e]"
                />
                <button
                  type="submit"
                  className="p-2 rounded-full bg-[#e3141e] hover:bg-[#ef3a41] text-white"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col bg-[#07070d] font-mono text-xs p-4">
              <div className="flex-1 overflow-y-auto space-y-1 text-emerald-300/90">
                {termLines.map((line, i) => (
                  <div key={i} className="whitespace-pre-wrap">
                    {line}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
              <form onSubmit={runTerminal} className="mt-3 pt-2 border-t border-white/10 flex items-center gap-2">
                <span className="text-[#ef3a41] font-bold">$</span>
                <input
                  autoFocus
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="help"
                  className="flex-1 bg-transparent text-white focus:outline-none"
                />
              </form>
            </div>
          )}
        </div>
      )}
    </>
  );
};
