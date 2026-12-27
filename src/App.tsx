import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, MessageCircle, Moon, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import ScrollExpand from '@/components/ScrollExpand';
import StaggeredMenu from '@/components/StaggeredMenu';
import { IntroRipple } from '@/components/IntroRipple';
import TargetCursor from '@/components/TargetCursor';
import { MagneticButton } from '@/components/MagneticButton';
import { SahyadriExperience } from '@/components/SahyadriExperience';
import { SwarajCopilotBot } from '@/components/SwarajCopilotBot';
import { PowerCardPage } from '@/components/PowerCardPage';
import { PullCordToggle } from '@/components/PullCordToggle';
import TechText from '@/components/TechText';
import { PROFILE } from '@/data/portfolio';

const MENU_ITEMS = [
  { label: 'Home', ariaLabel: 'Go to home', link: '#top' },
  { label: 'About', ariaLabel: 'Go to about', link: '#about' },
  { label: 'Services', ariaLabel: 'Go to services', link: '#services' },
  { label: 'Work', ariaLabel: 'Go to work', link: '#doors' },
  { label: 'Gallery', ariaLabel: 'Go to gallery', link: '#gallery' },
  { label: 'Recognition', ariaLabel: 'Go to recognition', link: '#recognition' },
  { label: 'Contact', ariaLabel: 'Go to contact', link: '#contact' },
];

const SOCIAL_ITEMS = [
  { label: 'Instagram', link: PROFILE.instagramUrl },
  { label: 'WhatsApp', link: PROFILE.whatsappUrl },
  { label: 'Email', link: `mailto:${PROFILE.email}` },
];

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [powerCardOpen, setPowerCardOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('top');
      if (!heroEl) return;
      setOverHero(heroEl.getBoundingClientRect().bottom > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        {!introDone && <IntroRipple onDone={() => setIntroDone(true)} />}
        <TargetCursor
          targetSelector="a, button, .cursor-target, [role='button']"
          spinDuration={2}
          hoverDuration={0.2}
          parallaxOn
          hideDefaultCursor
          cursorColor="#ffffff"
          cursorColorOnTarget={theme === 'dark' ? '#a78bfa' : '#ea580c'}
          clickEffect
          showLabel
        />

        {/* Installed @react-bits StaggeredMenu (saffron & plum, right side, fixed!) */}
        <StaggeredMenu
          position="right"
          isFixed
          colors={theme === 'dark' ? ['#8b5cf6', '#141318'] : ['#ea580c', '#3b1638']}
          accentColor={theme === 'dark' ? '#8b5cf6' : '#ea580c'}
          menuButtonColor={theme === 'dark' ? '#ffffff' : '#1d1020'}
          openMenuButtonColor={theme === 'dark' ? '#fafafa' : '#1d1020'}
          items={MENU_ITEMS}
          socialItems={SOCIAL_ITEMS}
          displaySocials
          displayItemNumbering
          closeOnClickAway
          logoUrl="./images/swaraj-patil-nashik.webp"
        />

        <PullCordToggle
          theme={theme}
          onToggle={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        />

        {/* Compact Floating Theme & Sound Toggles (bottom-left, zero overlap with StaggeredMenu logo!) */}
        <div className="fixed bottom-5 left-5 z-[50] flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label="Toggle guitar sound"
            title={soundEnabled ? 'Guitar notes ON' : 'Guitar notes OFF'}
            className="w-10 h-10 rounded-full bg-[#1d1020]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-lg hover:bg-[#1d1020] transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#fb923c]" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label="Toggle day or night theme"
            className="w-10 h-10 rounded-full bg-[#1d1020]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-lg hover:bg-[#1d1020] transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Installed @react-bits ScrollExpand Hero (starts framed on Swaraj's full body, opens sideways to reveal all holographic builds!) */}
        <section id="top" className="relative">
          <ScrollExpand
            src="./images/hero-swaraj-jarvis.webp"
            mediaType="image"
            alt="Swaraj Patil commanding holographic builds and J.A.R.V.I.S. AI interface"
            title="Swaraj Patil"
            scrollHint="Scroll to reveal builds"
            useWindowScroll
            startWidth={38}
            startHeight={82}
            startRadius={28}
            endRadius={0}
            mediaZoom={1.0}
            scrollDistance={1.15}
            holdDistance={0.35}
            overlayScrim={0.18}
          >
            <div className="text-center text-white px-4 sm:px-5 max-w-5xl w-full mx-auto">
              <h1 className="sr-only">Swaraj Patil — Web &amp; App Developer in Nashik</h1>
              {/* Interactive React Bits TechText wordmark with Swaraj's name */}
              <div className="w-full h-[140px] sm:h-[190px] md:h-[220px] mx-auto pointer-events-auto mb-1">
                <TechText
                  text="Swaraj Patil"
                  fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
                  fontWeight={700}
                  fontSize={148}
                  letterSpacing={-0.04}
                  color="#ffffff"
                  accentColor="#fde68a"
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="metrics"
                  introDuration={1.8}
                  clickKick
                  draggable
                  sweep
                  guides={false}
                />
              </div>
              <p className="font-head font-bold text-xl sm:text-2xl md:text-3xl text-white drop-shadow-md">
                I build sites that get you <span className="text-[#fde68a]">noticed.</span>
              </p>
              <p className="mt-3 text-sm sm:text-base text-white/90 max-w-xl mx-auto drop-shadow">
                Web developer, UI/UX designer &amp; AI builder from Nashik â€” joining code, motion
                and acoustic guitar.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
                <MagneticButton
                  href="#doors"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1d1020] font-bold text-sm shadow-xl"
                >
                  View work <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  onClick={() => setPowerCardOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 text-[#1d1020] font-extrabold text-sm shadow-xl shadow-amber-400/25 hover:scale-[1.03] active:scale-95 transition-transform"
                >
                  <Sparkles className="w-4 h-4" /> Explore the Power Card
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white font-bold text-sm shadow-xl"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp me
                </MagneticButton>
              </div>
            </div>
          </ScrollExpand>
        </section>

        <main>
          <SahyadriExperience theme={theme} soundEnabled={soundEnabled} />
        </main>

        <SwarajCopilotBot
          isOpen={chatOpen}
          onOpen={() => setChatOpen(true)}
          onClose={() => setChatOpen(false)}
        />

        <PowerCardPage
          isOpen={powerCardOpen}
          onClose={() => setPowerCardOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
