import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  formatPriceFcfa,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
} from '../data/menuData';

interface DigitalMenuProps {
  activeCategory: MenuCategoryId | 'all';
  onCategoryChange: (cat: MenuCategoryId | 'all') => void;
  tableNumber: string | null;
  readOnlyView?: boolean;
  onOpenQrForCategory?: (cat: MenuCategoryId) => void;
}

export function DigitalMenu({
  activeCategory,
  onCategoryChange,
  tableNumber,
  readOnlyView = false,
  onOpenQrForCategory,
}: DigitalMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    if (!normalizedQuery) return base;

    return base.filter((cat) =>
      MENU_ITEMS.some(
        (item) =>
          item.categoryId === cat.id &&
          (item.name.toLowerCase().includes(normalizedQuery) ||
            (item.description && item.description.toLowerCase().includes(normalizedQuery)) ||
            cat.title.toLowerCase().includes(normalizedQuery))
      )
    );
  }, [activeCategory, normalizedQuery]);

  return (
    <section
      id="carte"
      className={`no-print ${
        readOnlyView
          ? 'py-10 sm:py-14'
          : 'py-20 lg:py-28 border-t border-white/[0.06]'
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.2em] text-[#D4AF5C] mb-2.5 uppercase">
              {tableNumber ? `Table ${tableNumber} · Carte & Tarifs` : 'Carte & Tarifs'}
            </p>
            <h2
              className="text-3xl sm:text-5xl font-semibold text-[#F5F1E8] tracking-tight"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              La carte du King Grill
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#A89F8E] leading-relaxed">
              Découvrez nos plats, grillades, pizzas, boissons et chichas avec leurs tarifs en
              FCFA.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#A89F8E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un plat, une boisson…"
              aria-label="Rechercher dans la carte"
              className="w-full h-11 pl-10 pr-9 bg-[#141412] border border-white/10 rounded-lg text-sm text-[#F5F1E8] placeholder:text-[#7E7667] focus:border-[#D4AF5C] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Effacer la recherche"
                className="p-1 text-[#A89F8E] hover:text-[#F5F1E8] absolute right-2.5 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-white/[0.08]"
          role="tablist"
          aria-label="Catégories du menu"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
              activeCategory === 'all'
                ? 'bg-[#D4AF5C] text-[#0C0C0B]'
                : 'text-[#A89F8E] hover:text-[#F5F1E8] hover:bg-white/[0.05]'
            }`}
          >
            Toute la carte
          </button>
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#D4AF5C] text-[#0C0C0B]'
                    : 'text-[#A89F8E] hover:text-[#F5F1E8] hover:bg-white/[0.05]'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Menu Categories & Items (Pure read-only menu & prices) */}
        {visibleCategories.length === 0 ? (
          <div className="py-16 text-center border border-white/[0.07] rounded-xl bg-[#141412]/50">
            <p className="text-base text-[#F5F1E8] font-medium">
              Aucun plat trouvé pour « {searchQuery} »
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-[#0C0C0B] bg-[#D4AF5C] rounded-md hover:bg-[#E5CA87] transition-colors"
            >
              Afficher toute la carte
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {visibleCategories.map((category) => {
              const items = MENU_ITEMS.filter((item) => {
                if (item.categoryId !== category.id) return false;
                if (!normalizedQuery) return true;
                return (
                  item.name.toLowerCase().includes(normalizedQuery) ||
                  (item.description &&
                    item.description.toLowerCase().includes(normalizedQuery)) ||
                  category.title.toLowerCase().includes(normalizedQuery)
                );
              });

              if (items.length === 0) return null;

              return (
                <div key={category.id} id={`cat-${category.id}`} className="scroll-mt-24">
                  {/* Editorial category header */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3.5 border-b border-[#D4AF5C]/25 mb-4">
                    <div>
                      <div className="flex items-baseline gap-3 flex-wrap">
                        <h3
                          className="text-2xl sm:text-3xl font-semibold text-[#F5F1E8]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {category.title}
                        </h3>
                        {category.fixedPriceNote && (
                          <span className="text-xs sm:text-sm text-[#D4AF5C] tabular-nums">
                            Tarif unique · {category.fixedPriceNote}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#A89F8E] mt-1">
                        {category.subtitle}
                      </p>
                    </div>
                    {!readOnlyView && onOpenQrForCategory && (
                      <button
                        type="button"
                        onClick={() => onOpenQrForCategory(category.id)}
                        className="text-xs text-[#D4AF5C] hover:text-[#E5CA87] underline underline-offset-4 decoration-[#D4AF5C]/40 hover:decoration-[#E5CA87] whitespace-nowrap shrink-0 self-start sm:self-end transition-colors"
                      >
                        Générer le QR de cette section
                      </button>
                    )}
                  </div>

                  {/* Clean two-column menu list: item name + description + FCFA price only */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 py-4 border-b border-white/[0.06]"
                      >
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm sm:text-base font-medium text-[#F5F1E8] leading-snug">
                            {item.name}
                          </h4>
                          {item.description && (
                            <p className="mt-1 text-xs sm:text-[13px] text-[#A89F8E] leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <span className="text-sm sm:text-[15px] font-semibold text-[#D4AF5C] tabular-nums whitespace-nowrap shrink-0 pt-0.5">
                          {formatPriceFcfa(item.price, item.priceLabel)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
