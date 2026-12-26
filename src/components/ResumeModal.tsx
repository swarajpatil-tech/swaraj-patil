import React, { useEffect } from 'react';
import { X, Printer, MessageCircle, Mail } from 'lucide-react';
import { PROFILE, CREDENTIALS } from '@/data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[160] bg-black/80 backdrop-blur-lg flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#faf6f0] text-[#1d1020] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#e4d8c8]">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#ea580c]">
              Official Curriculum Vitae · 2026
            </span>
            <h2 className="font-head font-extrabold text-3xl leading-tight mt-1">
              {PROFILE.fullName}
            </h2>
            <p className="text-xs font-semibold text-[#5f4c63] mt-0.5">
              Web Developer · UI/UX Designer · AI Agent Builder · Trinity Certified Guitarist
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#ea580c] text-white text-xs font-bold"
            >
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume"
              className="p-2 rounded-full bg-[#e4d8c8] hover:bg-[#1d1020] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 pt-6 text-sm leading-relaxed">
          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ea580c] mb-1.5">
              Overview
            </h3>
            <p className="text-[#3d2b42]">
              16-year-old Grade 10 student and self-taught web developer from Nashik, Maharashtra,
              building fast, high-converting websites, automated WhatsApp workflows, live owner
              dashboards, and AI-powered applications.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ea580c] mb-2">
              Selected Projects
            </h3>
            <ul className="space-y-1.5 text-[#3d2b42] list-disc pl-5">
              <li><strong>Madly Wholesale</strong> — dark &amp; gold wholesale store with tiered volume discounts &amp; WhatsApp ordering.</li>
              <li><strong>Luxury Watch Experience (MONARCH)</strong> — editorial horology showcase.</li>
              <li><strong>Swaraj Pro Web Suite &amp; Audio</strong> — flagship landing pages &amp; web tools.</li>
              <li><strong>Deep In Market</strong> — stock market training &amp; advisory platform.</li>
              <li><strong>Swaraj Pro Tennis</strong> — 3D React/Three.js game with MediaPipe hand-tracking.</li>
              <li><strong>New Era English School &amp; Sandeep’s Music Academy</strong> — Nashik client websites.</li>
              <li><strong>Quinn AI</strong> — Python/PySide6 desktop assistant with particle-sphere UI.</li>
              <li><strong>PforPIX</strong> — glassmorphism thumbnail marketplace.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ea580c] mb-2">
              Recognition &amp; Certifications
            </h3>
            <ul className="space-y-1 text-[#3d2b42] list-disc pl-5">
              {CREDENTIALS.map((c) => (
                <li key={c.id}>
                  <strong>{c.title}</strong> ({c.date})
                </li>
              ))}
              <li><strong>Trinity College London</strong> — Certified Acoustic Guitarist</li>
              <li><strong>Intermediate Drawing Examination</strong> — Grade B</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-[#e4d8c8]">
            <a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-bold">
              <MessageCircle className="w-3.5 h-3.5" /> {PROFILE.phoneDisplay}
            </a>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1d1020] text-white text-xs font-bold">
              <Mail className="w-3.5 h-3.5" /> {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
