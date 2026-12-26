import React, { useState } from 'react';
import { Award, Expand, X, Star } from 'lucide-react';
import { CREDENTIALS, GALLERY_ITEMS, GalleryItem } from '../data/portfolio';

export const CredentialsGallery: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Portraits' | 'Certificates' | 'Builds'>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const featuredCred = CREDENTIALS[0];
  const otherCreds = CREDENTIALS.slice(1);

  const filteredGallery =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <>
      {/* CREDENTIALS & RECOGNITION */}
      <section id="credentials" className="relative py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5B567] mb-3">
              // 04 — CREDENTIALS &amp; RECOGNITION
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
              Proof Of <span className="text-[#E5B567]">Excellence.</span>
            </h2>
          </div>

          {/* MAIN HIGHLIGHTED CERTIFICATE — Godavari Foundation / Conclave */}
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-[#E5B567] via-[#F26430] to-[#29B6D8] mb-8 shadow-2xl">
            <div className="rounded-[23px] bg-[#0E0E12] p-6 md:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div
                onClick={() =>
                  setLightbox({
                    id: featuredCred.id,
                    title: featuredCred.title,
                    category: 'Certificates',
                    image: featuredCred.image,
                    caption: featuredCred.description,
                  })
                }
                className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/15 cursor-pointer group bg-white"
              >
                <img
                  src={featuredCred.image}
                  alt={featuredCred.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white opacity-90 group-hover:opacity-100">
                  <Expand className="w-4 h-4" />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5B567]/15 border border-[#E5B567]/40 text-[#E5B567] font-mono text-[11px] uppercase tracking-[0.16em]">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {featuredCred.badge} · Featured Honor
                </div>

                <h3 className="font-syne font-extrabold text-2xl md:text-3xl text-white leading-tight">
                  {featuredCred.title}
                </h3>

                <p className="font-mono text-xs text-[#29B6D8]">
                  {featuredCred.issuer} · {featuredCred.date}
                </p>

                <p className="text-sm md:text-base text-[#F5EFEA]/75 leading-relaxed">
                  {featuredCred.description}
                </p>

                <button
                  onClick={() =>
                    setLightbox({
                      id: featuredCred.id,
                      title: featuredCred.title,
                      category: 'Certificates',
                      image: featuredCred.image,
                      caption: featuredCred.description,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5B567] text-[#09090B] font-bold text-xs uppercase tracking-wider hover:bg-[#f0c57e] transition-colors"
                >
                  <Expand className="w-3.5 h-3.5" />
                  Inspect Full Certificate
                </button>
              </div>
            </div>
          </div>

          {/* Remaining 3 Credentials Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {otherCreds.map((cred) => (
              <div
                key={cred.id}
                onClick={() =>
                  setLightbox({
                    id: cred.id,
                    title: cred.title,
                    category: 'Certificates',
                    image: cred.image,
                    caption: cred.description,
                  })
                }
                className="group rounded-3xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-white/25 cursor-pointer transition-all hover:-translate-y-1 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141418]">
                  <img
                    src={cred.image}
                    alt={cred.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur border border-white/15 font-mono text-[9px] uppercase tracking-wider text-white">
                    {cred.badge}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-[#E5B567] mb-2">
                    <Award className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] uppercase tracking-wider">
                      {cred.date}
                    </span>
                  </div>
                  <h4 className="font-syne font-bold text-base text-white leading-snug mb-2">
                    {cred.title}
                  </h4>
                  <p className="text-xs text-[#F5EFEA]/65 leading-relaxed flex-1">
                    {cred.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIMIZED VISUAL GALLERY */}
      <section id="gallery" className="relative py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F26430] mb-3">
                // VISUAL ARCHIVE
              </p>
              <h2 className="font-display uppercase text-4xl sm:text-5xl leading-[0.95] text-white">
                Optimized <span className="text-[#29B6D8]">Gallery.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['All', 'Portraits', 'Certificates', 'Builds'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    filter === tab
                      ? 'bg-[#F26430] text-white shadow-lg shadow-[#F26430]/20'
                      : 'glass-panel text-[#F5EFEA]/75 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightbox(item)}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#121216] cursor-pointer aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#29B6D8]">
                      {item.category}
                    </span>
                    <h4 className="font-syne font-bold text-sm text-white leading-tight mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                  <div className="p-2 rounded-full bg-white/15 backdrop-blur text-white shrink-0">
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#101014] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/70 hover:bg-[#F26430] text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="p-5 border-t border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#29B6D8]">
                {lightbox.category}
              </span>
              <h4 className="font-syne font-bold text-lg text-white mt-0.5">{lightbox.title}</h4>
              <p className="text-sm text-[#F5EFEA]/70 mt-1">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
