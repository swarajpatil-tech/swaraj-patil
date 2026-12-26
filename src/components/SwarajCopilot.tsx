import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';
import { PROFILE, PROJECTS, SERVICES, CREDENTIALS } from '../data/portfolio';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

interface SwarajCopilotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const STARTER_PROMPTS = [
  'What services does Swaraj offer?',
  'Show me his best projects',
  'Tell me about his awards & certificates',
  'What is his tech & AI stack?',
  'How can I hire or contact him?',
];

/**
 * Intelligent, zero-failure response engine grounded strictly in Swaraj's real profile.
 * Acts as a natural assistant and reliable fallback whenever no live LLM API endpoint is attached.
 */
function generateCopilotReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('contact') || q.includes('hire') || q.includes('whatsapp') || q.includes('email') || q.includes('phone') || q.includes('instagram') || q.includes('reach')) {
    return `You can reach **${PROFILE.fullName}** directly:\n\n• **WhatsApp / Phone:** ${PROFILE.phoneDisplay}\n• **Email:** ${PROFILE.email}\n• **Instagram:** ${PROFILE.instagramHandle}\n• **Location:** ${PROFILE.location}\n\nHe is currently **available for freelance work** — fast websites, dashboards, and AI automation systems. Click "Start Your Website" anywhere on the page to open WhatsApp directly!`;
  }

  if (q.includes('award') || q.includes('certificate') || q.includes('godavari') || q.includes('eureka') || q.includes('yip') || q.includes('parliament') || q.includes('recognition')) {
    const list = CREDENTIALS.map((c) => `• **${c.title}** (${c.date})`).join('\n');
    return `Swaraj's main highlight is the **Godavari Foundation / Godavari Impact & Investment Conclave** recognition — where he exhibited his innovation and presented directly to **Hon. Shri. Ayush Prasad, Collector & District Magistrate, Nashik**.\n\nAll credentials:\n${list}\n\nYou can inspect every certificate full-screen inside the **Credentials** section!`;
  }

  if (q.includes('service') || q.includes('offer') || q.includes('do you do') || q.includes('website') || q.includes('automation') || q.includes('dashboard') || q.includes('price') || q.includes('cost')) {
    const list = SERVICES.map((s) => `• **${s.title}** — ${s.description}`).join('\n');
    return `Swaraj helps local businesses, schools, and creators build a strong, high-converting digital presence:\n\n${list}\n\nFor custom pricing tailored to your goals, message him on WhatsApp at **${PROFILE.phoneDisplay}**.`;
  }

  if (q.includes('quinn') || q.includes('jarvis') || q.includes('desktop')) {
    return `**Quinn** is Swaraj's JARVIS-style AI desktop assistant built with **Python & PySide6**, featuring a glowing particle-sphere interface and multi-provider LLM routing (**Gemini, Claude, Grok**) with live web grounding.`;
  }

  if (q.includes('tennis') || q.includes('game') || q.includes('mediapipe') || q.includes('racket')) {
    return `**Swaraj Pro Tennis** is a 3D browser tennis game built with **React, Three.js, and MediaPipe hand-tracking**! It supports webcam gestures, mouse, or keyboard, plus a "Pocket Racket" phone controller concept. It's currently in deployment and the live URL is coming soon.`;
  }

  if (q.includes('madly') || q.includes('wholesale') || q.includes('watch') || q.includes('monarch') || q.includes('ecommerce') || q.includes('e-commerce')) {
    return `Swaraj has built multiple luxury e-commerce showcases:\n\n• **Madly Wholesale** — Dark + gold wholesale store (watches, gift sets, streetwear, art prints) with tiered volume discounts and 1-tap WhatsApp ordering.\n• **MONARCH Luxury Watch Experience** — Editorial horology showcase with serif luxury typography, ambient gold depth, and interactive audio cues.\n• **PforPIX** — Glassmorphism thumbnail marketplace for creators.`;
  }

  if (q.includes('school') || q.includes('new era') || q.includes('music') || q.includes('sandeep') || q.includes('client')) {
    return `Two standout local client projects in Nashik:\n\n• **New Era English School** — Full Maharashtra State Board school site (Nursery to Grade X) covering academics, trophies, press coverage, and admissions info.\n• **Sandeep's Music Academy** — In-progress media-rich site for a two-branch music academy featuring reels, photo galleries, and an interactive fee/plan estimator.`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('portfolio') || q.includes('built') || q.includes('best')) {
    const names = PROJECTS.map((p) => `**${p.index}. ${p.title}** (${p.category})`).join('\n');
    return `Swaraj has **10 showcase creations** across websites, e-commerce, 3D/audio, and AI:\n\n${names}\n\nClick any project in the **Projects** section to open its full case study breakdown. (Live URLs are being finalized and will be linked soon!)`;
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('ai') || q.includes('react') || q.includes('three')) {
    return `Swaraj works with an **AI-native modern engineering stack**:\n\n• **Frontend & Motion:** React, TypeScript, Vite, Tailwind CSS, Framer Motion\n• **3D & Sound:** Three.js (WebGL), MediaPipe hand-tracking, Web Audio API\n• **Backend & DB:** Node.js, Express, Netlify Functions, Supabase, Python/PySide6\n• **AI Engineering:** Multi-LLM workflows (Gemini, Claude, Grok), AI agents, prompt architecture, and live web grounding\n\nAnd impressively, he builds primarily from a **smartphone** with occasional laptop access!`;
  }

  if (q.includes('about') || q.includes('who') || q.includes('age') || q.includes('nashik') || q.includes('guitar') || q.includes('drawing')) {
    return `**${PROFILE.fullName}** is a **${PROFILE.age}-year-old Grade 10 student** and self-taught web developer / AI builder based in **${PROFILE.location}**.\n\nOutside of code, he's a **Trinity Certified Acoustic Guitarist** (try the interactive chord lab in the About section!) and scored **Grade B** in the intermediate drawing exam.`;
  }

  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return `Hey! 👋 I'm **Swaraj Copilot**. Ask me anything about Swaraj's **10 projects**, **services**, **awards & Godavari certificate**, **AI & tech stack**, or how to hire him for your website!`;
  }

  return `Great question! I'm **Swaraj Copilot**, trained on Swaraj Deepak Patil's portfolio. He's a 16-year-old web developer, UI/UX designer & AI builder in Nashik with **10+ projects** (from luxury e-commerce and 3D games to client school sites and AI assistants) and recognition at the **Godavari Conclave**.\n\nWant to explore his **services**, **projects**, **awards**, or **contact details**?`;
}

export const SwarajCopilot: React.FC<SwarajCopilotProps> = ({ isOpen, onClose, onOpen }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hey! I'm **Swaraj Copilot** — ask me anything about Swaraj's work, 10 projects, AI stack, awards, or how to build your website with him.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, isOpen]);

  const sendMessage = (textOverride?: string) => {
    const content = (textOverride ?? input).trim();
    if (!content) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: content,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setTyping(true);

    // Simulate natural AI response delay with guaranteed fallback engine
    setTimeout(() => {
      try {
        const replyText = generateCopilotReply(content);
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: replyText },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: `I'm here! Reach Swaraj directly on WhatsApp at **${PROFILE.phoneDisplay}** or email **${PROFILE.email}**.`,
          },
        ]);
      } finally {
        setTyping(false);
      }
    }, 450);
  };

  // Minimal safe markdown bold renderer
  const renderFormatted = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} className={line === '' ? 'h-2' : 'leading-relaxed'}>
          {parts.map((part, idx) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={idx} className="text-white font-semibold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={idx}>{part}</span>
            )
          )}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Launcher Pill */}
      {!isOpen && (
        <button
          onClick={onOpen}
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#F26430] to-[#29B6D8] text-white font-semibold text-xs md:text-sm shadow-2xl shadow-[#F26430]/35 hover:scale-105 active:scale-95 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Swaraj Copilot</span>
        </button>
      )}

      {/* Slide-up Glassmorphic Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[65] w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[82vh] rounded-3xl overflow-hidden bg-[#0E0E13]/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F26430] to-[#29B6D8] flex items-center justify-center text-white shadow-lg">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-syne font-bold text-sm text-white leading-none">
                  Swaraj Copilot
                </h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-[10px] text-white/55 uppercase tracking-wider">
                    Online · Smart Fallback Active
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close Copilot"
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/75 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#29B6D8]">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs md:text-[13px] ${
                    msg.role === 'user'
                      ? 'bg-[#F26430] text-white rounded-br-sm'
                      : 'bg-white/[0.06] border border-white/10 text-[#F5EFEA]/85 rounded-bl-sm'
                  }`}
                >
                  {renderFormatted(msg.text)}
                </div>
                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-[#F26430]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#F26430]">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex items-center gap-2 text-xs text-white/50 pl-9">
                <span className="w-1.5 h-1.5 rounded-full bg-[#29B6D8] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#F26430] animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5B567] animate-bounce [animation-delay:0.3s]" />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Starter Chips */}
          <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[11px] text-[#F5EFEA]/80 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Swaraj's work..."
              className="flex-1 px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/10 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#29B6D8]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2.5 rounded-full bg-[#F26430] hover:bg-[#ff7340] text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
