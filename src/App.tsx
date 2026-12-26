import { ArrowDown, Download, Eye } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DigitalMenu } from './components/DigitalMenu';
import { KingGrillLogo } from './components/KingGrillLogo';
import { OriginalCardsGallery } from './components/OriginalCardsGallery';
import { QrCardPreview } from './components/QrCardPreview';
import { QrMode, QrStudio } from './components/QrStudio';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategoryId } from './data/menuData';
import { downloadQrCardPng, getPublicMenuUrl } from './utils/qrExport';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [menuOnlyMode, setMenuOnlyMode] = useState<boolean>(false);

  // Sync QR studio when user clicks "Générer le QR de cette section"
  const [qrMode, setQrMode] = useState<QrMode>('menu');
  const [qrCategory, setQrCategory] = useState<MenuCategoryId>('grillades');

  const [heroDownloading, setHeroDownloading] = useState(false);

  // Detect scanned QR parameters: `?view=menu`, `?table=01`, or `?cat=...`
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const view = params.get('view');
      const t = params.get('table');
      const cat = params.get('cat');

      if (t) {
        setTableNumber(t);
      }
      if (cat && MENU_CATEGORIES.some((c) => c.id === cat)) {
        setActiveCategory(cat as MenuCategoryId);
      }
      // Show strictly the read-only menu & prices whenever opened via a QR code
      if (view === 'menu' || Boolean(t) || Boolean(cat)) {
        setMenuOnlyMode(true);
      }
    } catch {
      // ignore invalid URL
    }
  }, []);

  const liveMenuOnlyUrl = useMemo(() => {
    const base = getPublicMenuUrl();
    try {
      const parsed = new URL(base);
      parsed.searchParams.set('view', 'menu');
      return parsed.toString();
    } catch {
      return `${base}?view=menu`;
    }
  }, []);

  const handleOpenQrForCategory = (cat: MenuCategoryId) => {
    setQrMode('category');
    setQrCategory(cat);
    document.getElementById('qr-studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroQuickDownload = async () => {
    setHeroDownloading(true);
    try {
      await downloadQrCardPng(
        {
          url: liveMenuOnlyUrl,
          label: 'Carte numérique',
          cta: 'Scannez pour voir la carte',
          themeId: 'noir-or',
          format: 'chevalet',
          showLogo: true,
        },
        'king-grill-qr-menu-noir-or.png'
      );
    } catch {
      scrollToSection('qr-studio');
    } finally {
      setHeroDownloading(false);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Dedicated clean customer view triggered when scanning a QR code (`?view=menu`)
  // Displays ONLY the restaurant menu and prices — no ordering, no QR studio, no distractions.
  if (menuOnlyMode) {
    return (
      <div className="min-h-screen bg-[#0C0C0B] text-[#F5F1E8] flex flex-col">
        <header className="border-b border-white/[0.08] py-7">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
            <KingGrillLogo className="w-14 h-10" />
            <h1
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-wide text-[#F5F1E8]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              KING GRILL
            </h1>
            <p className="mt-1 text-[11px] font-medium tracking-[0.26em] text-[#D4AF5C] uppercase">
              Lounge &amp; Steak House
            </p>
            {tableNumber.trim() && (
              <p className="mt-3 text-sm text-[#A89F8E] tabular-nums">
                Table {tableNumber.trim()}
              </p>
            )}
          </div>
        </header>

        <main className="flex-1">
          <DigitalMenu
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            tableNumber={tableNumber.trim() || null}
            readOnlyView
          />
        </main>

        <footer className="border-t border-white/[0.08] py-8">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89F8E]">
            <span>King Grill — Lounge &amp; Steak House · Tarifs en FCFA</span>
            <button
              type="button"
              onClick={() => {
                setMenuOnlyMode(false);
                window.history.replaceState({}, '', window.location.pathname);
              }}
              className="text-[#7E7667] hover:text-[#D4AF5C] transition-colors"
            >
              Retour à l’espace QR codes
            </button>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0C0B] text-[#F5F1E8] flex flex-col">
      {/* Top Bar — Strict 3-zone contract */}
      <header className="no-print sticky top-0 z-40 bg-[#0C0C0B]/92 backdrop-blur-md border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#accueil"
            className="text-2xl font-bold tracking-wide text-[#F5F1E8] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            King Grill
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A89F8E]"
          >
            <a
              href="#carte"
              className="hover:text-[#F5F1E8] transition-colors whitespace-nowrap shrink-0"
            >
              La Carte
            </a>
            <a
              href="#qr-studio"
              className="hover:text-[#F5F1E8] transition-colors whitespace-nowrap shrink-0"
            >
              QR Codes
            </a>
            <a
              href="#cartes-origine"
              className="hover:text-[#F5F1E8] transition-colors whitespace-nowrap shrink-0"
            >
              Planches
            </a>
            <button
              type="button"
              onClick={() => setMenuOnlyMode(true)}
              className="hover:text-[#F5F1E8] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              Aperçu client
            </button>
          </nav>

          {/* Zone 3: Single primary CTA */}
          <button
            type="button"
            onClick={() => scrollToSection('qr-studio')}
            className="h-9 px-4 rounded-md bg-[#D4AF5C] text-[#0C0C0B] text-xs sm:text-sm font-semibold hover:bg-[#E5CA87] transition-colors whitespace-nowrap shrink-0"
          >
            Télécharger QR
          </button>
        </div>
      </header>

      <main id="accueil" className="flex-1">
        {/* Hero Split */}
        <section className="no-print relative overflow-hidden py-14 sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 right-[-12%] w-[640px] h-[640px] rounded-full opacity-[0.09] blur-3xl"
            style={{
              background: 'radial-gradient(circle, #D4AF5C 0%, transparent 70%)',
            }}
          />

          <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left editorial intro */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3.5 mb-6">
                  <KingGrillLogo className="w-12 h-9 shrink-0" />
                  <p className="text-xs tracking-[0.24em] text-[#D4AF5C] uppercase">
                    Lounge &amp; Steak House
                  </p>
                </div>

                <h1
                  className="font-semibold text-[#F5F1E8] leading-[1.06] tracking-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  La carte numérique et ses QR codes prêts à imprimer
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#A89F8E] leading-relaxed max-w-xl">
                  Une carte de consultation élégante affichant uniquement vos plats et leurs
                  tarifs en FCFA, sans commande en ligne. Téléchargez vos supports QR en PNG
                  haute définition, SVG vectoriel ou planche A4.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('qr-studio')}
                    className="h-12 px-6 rounded-lg bg-[#D4AF5C] text-[#0C0C0B] text-sm font-semibold hover:bg-[#E5CA87] transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Personnaliser les QR codes
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOnlyMode(true)}
                    className="h-12 px-6 rounded-lg border border-white/15 bg-[#141412] text-[#F5F1E8] text-sm font-medium hover:border-[#D4AF5C]/60 hover:text-[#D4AF5C] transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" />
                    Voir la carte client
                  </button>
                </div>

                {/* Unboxed quiet metadata strip */}
                <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#A89F8E] tabular-nums">
                  <span>{MENU_CATEGORIES.length} catégories</span>
                  <span aria-hidden="true" className="text-[#D4AF5C]/60">
                    ·
                  </span>
                  <span>{MENU_ITEMS.length} spécialités</span>
                  <span aria-hidden="true" className="text-[#D4AF5C]/60">
                    ·
                  </span>
                  <span>Consultation seule (tarifs en FCFA)</span>
                  <span aria-hidden="true" className="text-[#D4AF5C]/60">
                    ·
                  </span>
                  <span>PNG, SVG &amp; Impression A4</span>
                </div>
              </div>

              {/* Right focal anchor: Live scannable chevalet card */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full max-w-[300px] sm:max-w-[320px]">
                  <QrCardPreview
                    url={liveMenuOnlyUrl}
                    label="Carte numérique"
                    cta="Scannez pour voir la carte"
                    themeId="noir-or"
                    format="chevalet"
                    showLogo
                  />
                  <button
                    type="button"
                    onClick={handleHeroQuickDownload}
                    disabled={heroDownloading}
                    className="mt-4 w-full h-10 rounded-md border border-white/15 bg-[#141412] text-xs font-medium text-[#F5F1E8] hover:border-[#D4AF5C] hover:text-[#D4AF5C] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {heroDownloading
                      ? 'Préparation du PNG…'
                      : 'Téléchargement direct (PNG HD)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('carte')}
                    className="mt-2.5 w-full text-xs text-[#A89F8E] hover:text-[#D4AF5C] transition-colors inline-flex items-center justify-center gap-1"
                  >
                    Parcourir la carte ci-dessous
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Read-Only Digital Restaurant Menu */}
        <DigitalMenu
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          tableNumber={tableNumber.trim() || null}
          onOpenQrForCategory={handleOpenQrForCategory}
        />

        {/* Downloadable QR Code Studio & Multi-Table Printable Sheet */}
        <QrStudio
          mode={qrMode}
          onModeChange={setQrMode}
          selectedCategory={qrCategory}
          onSelectedCategoryChange={setQrCategory}
        />

        {/* Original Uploaded Menu Cards Gallery */}
        <OriginalCardsGallery />
      </main>

      {/* Clean Footer */}
      <footer className="no-print border-t border-white/[0.08] py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89F8E]">
          <div className="flex items-center gap-3">
            <KingGrillLogo className="w-7 h-5" />
            <span className="text-[#F5F1E8] font-medium">
              King Grill — Lounge &amp; Steak House
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#carte" className="hover:text-[#F5F1E8] transition-colors">
              La Carte
            </a>
            <a href="#qr-studio" className="hover:text-[#F5F1E8] transition-colors">
              QR Codes
            </a>
            <a href="#cartes-origine" className="hover:text-[#F5F1E8] transition-colors">
              Planches d’origine
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
