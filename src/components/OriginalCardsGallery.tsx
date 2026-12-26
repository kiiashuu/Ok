import { X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ORIGINAL_FLYERS, OriginalFlyer } from '../data/menuData';

export function OriginalCardsGallery() {
  const [selectedFlyer, setSelectedFlyer] = useState<OriginalFlyer | null>(null);

  useEffect(() => {
    if (!selectedFlyer) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedFlyer(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFlyer]);

  return (
    <section
      id="cartes-origine"
      className="no-print py-20 lg:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-xs tracking-[0.2em] text-[#D4AF5C] mb-3 uppercase">
            Cartes imprimées
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#F5F1E8] tracking-tight"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Les 4 planches d’origine
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A89F8E] leading-relaxed">
            Retrouvez les visuels officiels du restaurant en haute lisibilité. Cliquez sur une
            planche pour l’agrandir.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ORIGINAL_FLYERS.map((flyer) => (
            <button
              key={flyer.id}
              type="button"
              onClick={() => setSelectedFlyer(flyer)}
              className="group text-left focus-visible:outline-[#D4AF5C] rounded-lg overflow-hidden"
            >
              <div className="relative aspect-[3/4.2] w-full bg-[#141412] rounded-lg overflow-hidden border border-white/[0.08]">
                <img
                  src={flyer.src}
                  alt={`Planche de menu King Grill — ${flyer.title}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                  <span className="text-xs font-medium text-[#F5F1E8]">Agrandir</span>
                  <ZoomIn className="w-4 h-4 text-[#D4AF5C]" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-3">
                <h3
                  className="text-lg font-semibold text-[#F5F1E8] leading-snug"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {flyer.title}
                </h3>
                <p className="text-xs text-[#A89F8E] mt-0.5">{flyer.categories}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedFlyer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Planche ${selectedFlyer.title}`}
          onClick={() => setSelectedFlyer(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[90vh] flex flex-col items-center"
          >
            <div className="w-full flex items-center justify-between mb-3">
              <div>
                <h3
                  className="text-xl font-semibold text-[#F5F1E8]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selectedFlyer.title}
                </h3>
                <p className="text-xs text-[#A89F8E]">{selectedFlyer.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFlyer(null)}
                aria-label="Fermer l’aperçu"
                className="w-10 h-10 rounded-full bg-[#1A1916] border border-white/15 text-[#F5F1E8] flex items-center justify-center hover:border-[#D4AF5C] hover:text-[#D4AF5C] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={selectedFlyer.src}
              alt={`Planche complète King Grill — ${selectedFlyer.title}`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto rounded-lg border border-white/10 object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
