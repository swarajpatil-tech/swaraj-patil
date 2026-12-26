import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Subtle 3D tilt + radial pointer spotlight card (desktop fine-pointer)
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ rx: number; ry: number; mx: number; my: number; active: boolean }>({
    rx: 0,
    ry: 0,
    mx: 50,
    my: 50,
    active: false,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setStyle({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const onLeave = () => setStyle((s) => ({ ...s, rx: 0, ry: 0, active: false }));

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: style.active
          ? `perspective(900px) rotateX(${style.rx}deg) rotateY(${style.ry}deg)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: style.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${style.mx}% ${style.my}%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
