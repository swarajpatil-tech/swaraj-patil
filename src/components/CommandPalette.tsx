import React, { useEffect, useState } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Moon,
  Sun,
  Terminal,
  Sparkles,
  Mail,
  MessageCircle,
  Instagram,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCopilot: (tab: 'chat' | 'terminal') => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onOpenCopilot,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  const actions = [
    { group: 'Navigate', label: 'About & Developer ID', icon: ArrowRight, run: () => (location.hash = '#about') },
    { group: 'Navigate', label: 'Services & Process', icon: ArrowRight, run: () => (location.hash = '#services') },
    { group: 'Navigate', label: 'Toolbox / Stack', icon: ArrowRight, run: () => (location.hash = '#stack') },
    { group: 'Navigate', label: 'Work / 10 Projects', icon: ArrowRight, run: () => (location.hash = '#work') },
    { group: 'Navigate', label: 'Optimized Gallery', icon: ArrowRight, run: () => (location.hash = '#gallery') },
    { group: 'Navigate', label: 'Certificates & Godavari Award', icon: ArrowRight, run: () => (location.hash = '#certificates') },
    { group: 'Navigate', label: 'Contact', icon: ArrowRight, run: () => (location.hash = '#contact') },
    { group: 'Contact', label: `WhatsApp (${PROFILE.phoneDisplay})`, icon: MessageCircle, run: () => window.open(PROFILE.whatsappUrl, '_blank') },
    { group: 'Contact', label: `Email (${PROFILE.email})`, icon: Mail, run: () => (window.location.href = `mailto:${PROFILE.email}`) },
    { group: 'Contact', label: `Instagram (${PROFILE.instagramHandle})`, icon: Instagram, run: () => window.open(PROFILE.instagramUrl, '_blank') },
    { group: 'Settings', label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, icon: theme === 'dark' ? Sun : Moon, run: onToggleTheme },
    { group: 'AI & Fun', label: 'Ask Swaraj Copilot (AI Chat)', icon: Sparkles, run: () => onOpenCopilot('chat') },
    { group: 'AI & Fun', label: 'Open Interactive Terminal (zsh)', icon: Terminal, run: () => onOpenCopilot('terminal') },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--line)]">
          <Search className="w-4 h-4 text-[var(--ink-soft)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, contact, or open terminal..."
            className="flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-[var(--paper-2)] text-[var(--ink-soft)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--ink-soft)]">
              No matching commands.
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-[var(--paper-2)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#e3141e]" />
                    <span className="text-sm font-semibold text-[var(--ink)]">{item.label}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
