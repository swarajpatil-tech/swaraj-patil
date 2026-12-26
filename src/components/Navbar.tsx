import React, { useEffect, useState } from 'react';
import { Search, Sun, Moon, Volume2, VolumeX, Menu, X } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSearch: () => void;
}

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Recognition', href: '#recognition' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenSearch,
}) => {
  const [overHero, setOverHero] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('top');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setOverHero(rect.bottom > 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const lightText = overHero || theme === 'dark';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        overHero
          ? 'bg-transparent py-4'
          : 'bg-[var(--bg)]/85 backdrop-blur-xl border-b border-[var(--line)] py-3'
      }`}
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
        <a
          href="#top"
          className={`font-head font-extrabold text-xl tracking-tight shrink-0 transition-colors ${
            lightText ? 'text-white' : 'text-[var(--ink)]'
          }`}
        >
          Swaraj<span className="text-[var(--accent)]">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`anim-underline text-[13px] font-semibold transition-colors ${
                lightText
                  ? 'text-white/85 hover:text-white'
                  : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className={`hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all active:scale-95 ${
              lightText
                ? 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]'
            }`}
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span>Search</span>
            <kbd
              className={`px-1.5 py-0.5 rounded text-[10px] leading-none font-mono ${
                lightText ? 'bg-white/15 text-white/90' : 'bg-[var(--bg-alt)] text-[var(--ink-soft)]'
              }`}
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute guitar string notes' : 'Enable guitar string notes'}
            title={soundEnabled ? 'Guitar notes: ON' : 'Guitar notes: MUTED'}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all active:scale-95 ${
              lightText
                ? 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[var(--accent)]" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle day and night theme"
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all active:scale-95 ${
              lightText
                ? 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]'
            }`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center border ${
              lightText
                ? 'bg-white/10 border-white/25 text-white'
                : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)]'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] shadow-2xl flex flex-col gap-1">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[var(--ink)] hover:bg-[var(--bg-alt)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
