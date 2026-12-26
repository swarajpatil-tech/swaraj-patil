import React, { useState } from 'react';
import { Award, Expand, X, Star } from 'lucide-react';
import { CREDENTIALS, GALLERY_ITEMS, GalleryItem } from '../data/portfolio';

export const GalleryCerts: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Portraits' | 'Certificates' | 'Builds'>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const mainCert = CREDENTIALS[0];
  const otherCerts = CREDENTIALS.slice(1);
  const filteredGallery =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <>
      {/* OPTIMIZED IMAGE GALLERY */}
      <section id="gallery" className="py-24 sm:py-32 px-5 sm:px-8 max-w-[1180px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="rx-chip mb-4">Gallery</span>
            <h2 className="rx-h2">
              Photos &amp; <span className="text-[#e3141e]">visuals</span>
            </h2>
            <p className="mt-2 font-mono text-xs text-[var(--ink-soft)]">
              ↳ optimized WebP gallery · tap any image to expand
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Portraits', 'Certificates', 'Builds'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  filter === tab
                    ? 'bg-[#e3141e] border-[#e3141e] text-white'
                    : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:border-[#e3141e]/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGallery.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group text-left rounded-[20px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-sm hover:-translate-y-1 hover:border-[#e3141e]/60 transition-all"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#e3141e] font-bold">
                  {item.category}
                </span>
                <h3 className="text-sm font-extrabold text-[var(--ink)] mt-0.5 leading-snug">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CERTIFICATES & RECOGNITION (matching porfoliorx 2-col white cards + Main Highlight) */}
      <section
        id="certificates"
        className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[var(--line)]"
        style={{ backgroundColor: 'var(--paper-2)' }}
      >
        <div className="max-w-[1180px] mx-auto">
          <div className="mb-12">
            <span className="rx-chip mb-4">Certificates</span>
            <h2 className="rx-h2">
              Honors <span className="text-[#e3141e]">earned</span>
            </h2>
          </div>

          {/* MAIN FEATURED CERTIFICATE: Godavari Foundation / Conclave */}
          <div className="mb-7 rounded-[24px] overflow-hidden bg-[var(--card)] border-2 border-[#e3141e] shadow-[0_24px_50px_-24px_rgba(227,20,30,0.28)] grid lg:grid-cols-12 gap-0">
            <button
              onClick={() =>
                setLightbox({
                  id: mainCert.id,
                  title: mainCert.title,
                  category: 'Certificates',
                  image: mainCert.image,
                  caption: mainCert.description,
                })
              }
              className="lg:col-span-6 relative bg-white overflow-hidden group text-left"
            >
              <img
                src={mainCert.image}
                alt={mainCert.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e3141e] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow">
                <Star className="w-3 h-3 fill-current" /> Main Recognition
              </span>
            </button>

            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#e3141e]">
                {mainCert.date}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--ink)] leading-tight">
                {mainCert.title}
              </h3>
              <p className="text-xs font-semibold text-[var(--ink-soft)]">{mainCert.issuer}</p>
              <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed">
                {mainCert.description}
              </p>
              <div className="pt-2">
                <button
                  onClick={() =>
                    setLightbox({
                      id: mainCert.id,
                      title: mainCert.title,
                      category: 'Certificates',
                      image: mainCert.image,
                      caption: mainCert.description,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e3141e] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#c9121b] transition-colors"
                >
                  <Expand className="w-3.5 h-3.5" /> View Certificate
                </button>
              </div>
            </div>
          </div>

          {/* Remaining 3 Certificate Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {otherCerts.map((cert) => (
              <button
                key={cert.id}
                onClick={() =>
                  setLightbox({
                    id: cert.id,
                    title: cert.title,
                    category: 'Certificates',
                    image: cert.image,
                    caption: cert.description,
                  })
                }
                className="group text-left rounded-[22px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-sm hover:-translate-y-1 hover:border-[#e3141e]/60 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#e3141e] mb-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{cert.date}</span>
                  </div>
                  <h4 className="font-extrabold text-base text-[var(--ink)] leading-snug mb-1.5">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[var(--ink-soft)] leading-relaxed flex-1">
                    {cert.issuer}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-[24px] overflow-hidden bg-[#0e0e18] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#e3141e] text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[74vh] overflow-hidden">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full h-full max-h-[74vh] object-contain"
              />
            </div>
            <div className="p-5 border-t border-white/10 text-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ef3a41] font-bold">
                {lightbox.category}
              </span>
              <h4 className="font-bold text-lg mt-0.5">{lightbox.title}</h4>
              <p className="text-sm text-white/70 mt-1">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
