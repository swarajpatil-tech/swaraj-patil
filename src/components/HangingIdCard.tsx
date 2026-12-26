import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

/**
 * Interactive Hanging ID Card with REAL damped pendulum physics:
 * - Sways smoothly with horizontal cursor velocity
 * - Can be grabbed and swung directly with pointer drag
 * - Stretches the lanyard strap slightly when pulled down
 * - Settles naturally with gravity + damping
 * - Tilts subtly in 3D & flips 180Â° on tap!
 */
export const HangingIdCard: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [angle, setAngle] = useState(-3);
  const [stretch, setStretch] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const physics = useRef({
    theta: -0.06, // radians
    omega: 0,
    stretch: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    moved: false,
    lastCursorX: 0,
  });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (physics.current.dragging) return;
      const dx = e.clientX - physics.current.lastCursorX;
      physics.current.lastCursorX = e.clientX;
      // Subtle nudge from cursor speed
      if (Math.abs(dx) < 80) {
        physics.current.omega += dx * -0.00055;
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let raf = 0;
    let lastTime = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const s = physics.current;
      if (!s.dragging) {
        const gravity = 18;
        const damping = 0.945;
        const alpha = -gravity * Math.sin(s.theta);
        s.omega = (s.omega + alpha * dt) * Math.pow(damping, dt * 60);
        s.theta += s.omega * dt;
        // Spring strap stretch back to 0
        s.stretch *= Math.pow(0.84, dt * 60);
      }

      setAngle((s.theta * 180) / Math.PI);
      setStretch(s.stretch);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    physics.current.dragging = true;
    physics.current.startX = e.clientX;
    physics.current.startY = e.clientY;
    physics.current.moved = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 12, ry: (px - 0.5) * 12 });

    if (!physics.current.dragging) return;
    const dx = e.clientX - physics.current.startX;
    const dy = e.clientY - physics.current.startY;
    if (Math.hypot(dx, dy) > 6) physics.current.moved = true;

    physics.current.theta = Math.max(-0.65, Math.min(0.65, -dx / 240));
    physics.current.omega = 0;
    physics.current.stretch = Math.max(0, Math.min(34, dy * 0.28));
  };

  const handlePointerUp = () => {
    const wasTap = !physics.current.moved;
    physics.current.dragging = false;
    if (wasTap) setFlipped((f) => !f);
  };

  return (
    <div className="flex flex-col items-center select-none">
      {/* Anchor pin */}
      <div className="w-4 h-4 rounded-full bg-[var(--accent)] border-2 border-white shadow-md z-20" />

      {/* Swinging pendulum assembly */}
      <div
        className="flex flex-col items-center origin-top"
        style={{ transform: `rotate(${angle.toFixed(2)}deg)` }}
      >
        {/* Stretchable lanyard strap */}
        <div
          className="w-[4px] rounded-full bg-gradient-to-b from-[var(--accent)] to-[var(--hill-1)]"
          style={{ height: `${62 + stretch}px` }}
        />
        {/* Metallic clip */}
        <div className="w-10 h-4 rounded-t-md bg-gradient-to-b from-zinc-200 to-zinc-400 border border-zinc-500/40 -mb-1.5 z-10 shadow" />

        {/* Grabbable 3D card */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            setTilt({ rx: 0, ry: 0 });
            if (physics.current.dragging) physics.current.dragging = false;
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          aria-label="Grab to swing or tap to flip Swaraj ID card"
          className="perspective-1200 cursor-grab active:cursor-grabbing touch-none w-[285px] sm:w-[315px] h-[405px]"
        >
          <div
            className="relative w-full h-full preserve-3d transition-transform duration-500"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${flipped ? 180 + tilt.ry : tilt.ry}deg)`,
            }}
          >
            {/* FRONT */}
            <div className="absolute inset-0 backface-hidden rounded-[26px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-[0_28px_56px_-22px_rgba(29,16,32,0.38)] flex flex-col">
              <div className="h-2.5 bg-gradient-to-r from-[#ea580c] via-[#fb7185] to-[#2dd4bf]" />
              <div className="flex-1 p-4 flex flex-col">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-soft)] mb-3">
                  <span>Sahyadri Pass</span>
                  <span className="text-[var(--accent)] font-bold">2026</span>
                </div>
                <div className="relative flex-1 rounded-2xl overflow-hidden bg-zinc-900">
                  <img
                    src="./images/swaraj-night.webp"
                    alt="Swaraj Deepak Patil"
                    className="w-full h-full object-cover object-top pointer-events-none"
                    draggable={false}
                  />
                </div>
                <div className="pt-3.5 flex items-center justify-between">
                  <div>
                    <h3 className="font-head font-extrabold text-xl text-[var(--ink)] leading-none">
                      {PROFILE.brandName}
                    </h3>
                    <p className="text-[11px] font-medium text-[var(--ink-soft)] mt-1">
                      Web Dev Â· UI/UX Â· AI Builder
                    </p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
                </div>
              </div>
            </div>

            {/* BACK */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[26px] overflow-hidden bg-[#180c24] text-white border border-white/15 shadow-[0_28px_56px_-22px_rgba(0,0,0,0.55)] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-amber-300">Developer ID</span>
                  <span className="text-white/50">NSHK Â· 016</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">Name</div>
                    <div className="font-bold">{PROFILE.fullName}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">City</div>
                    <div className="font-semibold text-white/90">{PROFILE.location}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">Education</div>
                    <div className="font-semibold text-white/90">Grade 10 Student Â· 16 y/o</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">Craft</div>
                    <div className="font-semibold text-white/90">Trinity Guitarist Â· Grade B Drawing</div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-end gap-[2px] h-8 mb-3 opacity-85">
                  {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 2, 1, 4, 2, 1, 3, 2, 1, 3].map((w, idx) => (
                    <span key={idx} className="bg-white h-full rounded-[1px]" style={{ width: `${w * 2}px` }} />
                  ))}
                </div>
                <p className="font-mono text-[10px] text-white/60 truncate">{PROFILE.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 font-mono text-[11px] text-[var(--ink-soft)]">
        â†³ drag to swing Â· pull to stretch Â· tap to flip
      </p>
    </div>
  );
};
