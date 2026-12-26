import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode,
  Printer,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MENU_CATEGORIES, MenuCategoryId } from '../data/menuData';
import {
  downloadQrCardPng,
  downloadQrCardSvg,
  getPublicMenuUrl,
  isPrivateOrLocalUrl,
  normalizeTargetUrl,
  QR_THEMES,
  QrFormatId,
  QrThemeId,
  renderQrCardPng,
} from '../utils/qrExport';
import { QrCardPreview } from './QrCardPreview';

export type QrMode = 'menu' | 'table' | 'category';

interface QrStudioProps {
  mode: QrMode;
  onModeChange: (mode: QrMode) => void;
  selectedCategory: MenuCategoryId;
  onSelectedCategoryChange: (cat: MenuCategoryId) => void;
}

const STORAGE_KEY = 'king-grill-qr-settings-v2';

interface SavedQrPrefs {
  themeId: QrThemeId;
  format: QrFormatId;
  showLogo: boolean;
  cta: string;
  tableValue: string;
}

export function QrStudio({
  mode,
  onModeChange,
  selectedCategory,
  onSelectedCategoryChange,
}: QrStudioProps) {
  const defaultPublicUrl = useMemo(() => getPublicMenuUrl(), []);

  const loadPrefs = (): SavedQrPrefs => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as SavedQrPrefs;
    } catch {
      // ignore storage errors
    }
    return {
      themeId: 'noir-or',
      format: 'chevalet',
      showLogo: true,
      cta: 'Scannez pour voir la carte',
      tableValue: '01',
    };
  };

  const initial = useMemo(loadPrefs, []);
  const [baseUrl, setBaseUrl] = useState(defaultPublicUrl);
  const [themeId, setThemeId] = useState<QrThemeId>(initial.themeId);
  const [format, setFormat] = useState<QrFormatId>(initial.format);
  const [showLogo, setShowLogo] = useState<boolean>(initial.showLogo);
  const [cta, setCta] = useState<string>(initial.cta);
  const [tableValue, setTableValue] = useState<string>(initial.tableValue);

  const [downloading, setDownloading] = useState<'png' | 'svg' | 'preview' | null>(null);
  const [downloadedFeedback, setDownloadedFeedback] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Direct PNG preview modal for mobile long-press / restricted iframes
  const [exportedImageModal, setExportedImageModal] = useState<{
    dataUrl: string;
    filename: string;
  } | null>(null);

  // Batch multi-table generator state
  const [batchFrom, setBatchFrom] = useState(1);
  const [batchTo, setBatchTo] = useState(6);
  const [printMode, setPrintMode] = useState<'single' | 'batch'>('single');
  const [batchBusy, setBatchBusy] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: SavedQrPrefs = { themeId, format, showLogo, cta, tableValue };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota errors
    }
  }, [themeId, format, showLogo, cta, tableValue]);

  const activeCategoryObj = MENU_CATEGORIES.find((c) => c.id === selectedCategory);

  const targetUrl = useMemo(() => {
    const cleanBase = normalizeTargetUrl(baseUrl);
    try {
      const parsed = new URL(cleanBase);
      parsed.searchParams.set('view', 'menu');
      if (mode === 'table' && tableValue.trim()) {
        parsed.searchParams.set('table', tableValue.trim());
        parsed.searchParams.delete('cat');
      } else if (mode === 'category') {
        parsed.searchParams.set('cat', selectedCategory);
        parsed.searchParams.delete('table');
      } else {
        parsed.searchParams.delete('table');
        parsed.searchParams.delete('cat');
      }
      return parsed.toString();
    } catch {
      return cleanBase;
    }
  }, [baseUrl, mode, tableValue, selectedCategory]);

  const urlWarning = useMemo(() => isPrivateOrLocalUrl(targetUrl), [targetUrl]);

  const cardLabel = useMemo(() => {
    if (mode === 'table') {
      const cleaned = tableValue.trim();
      return cleaned ? `Table ${cleaned}` : 'À table';
    }
    if (mode === 'category') {
      return activeCategoryObj ? activeCategoryObj.title : 'Carte numérique';
    }
    return 'Carte numérique';
  }, [mode, tableValue, activeCategoryObj]);

  const filenameBase = useMemo(() => {
    if (mode === 'table') return `king-grill-qr-table-${tableValue.trim() || '01'}`;
    if (mode === 'category') return `king-grill-qr-${selectedCategory}`;
    return 'king-grill-qr-menu';
  }, [mode, tableValue, selectedCategory]);

  const buildOptions = () => ({
    url: targetUrl,
    label: cardLabel,
    cta: cta.trim() || 'Scannez pour voir la carte',
    themeId,
    format,
    showLogo,
  });

  const handleDownloadPng = async () => {
    setErrorMessage(null);
    setDownloadedFeedback(null);
    setDownloading('png');
    try {
      const filename = `${filenameBase}-${themeId}.png`;
      const dataUrl = await downloadQrCardPng(buildOptions(), filename);
      setExportedImageModal({ dataUrl, filename });
      setDownloadedFeedback('PNG haute définition prêt et téléchargé.');
      window.setTimeout(() => setDownloadedFeedback(null), 4000);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Échec de l’export PNG. Veuillez réessayer.'
      );
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadSvg = async () => {
    setErrorMessage(null);
    setDownloadedFeedback(null);
    setDownloading('svg');
    try {
      await downloadQrCardSvg(buildOptions(), `${filenameBase}-${themeId}.svg`);
      setDownloadedFeedback('Fichier vectoriel SVG téléchargé.');
      window.setTimeout(() => setDownloadedFeedback(null), 4000);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Échec de l’export SVG. Veuillez réessayer.'
      );
    } finally {
      setDownloading(null);
    }
  };

  const handleOpenImagePreview = async () => {
    setErrorMessage(null);
    setDownloading('preview');
    try {
      const filename = `${filenameBase}-${themeId}.png`;
      const { dataUrl } = await renderQrCardPng(buildOptions());
      setExportedImageModal({ dataUrl, filename });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Impossible d’ouvrir l’aperçu image.'
      );
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setErrorMessage('Copie automatique bloquée : sélectionnez le lien manuellement.');
    }
  };

  const triggerPrint = (which: 'single' | 'batch') => {
    setPrintMode(which);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const batchTables = useMemo(() => {
    const start = Math.max(1, Math.min(batchFrom, 60));
    const end = Math.max(start, Math.min(batchTo, start + 11));
    const list: string[] = [];
    for (let i = start; i <= end; i += 1) {
      list.push(String(i).padStart(2, '0'));
    }
    return list;
  }, [batchFrom, batchTo]);

  const buildTableUrl = (num: string) => {
    const cleanBase = normalizeTargetUrl(baseUrl);
    try {
      const parsed = new URL(cleanBase);
      parsed.searchParams.set('view', 'menu');
      parsed.searchParams.set('table', num);
      parsed.searchParams.delete('cat');
      return parsed.toString();
    } catch {
      return `${cleanBase}?view=menu&table=${encodeURIComponent(num)}`;
    }
  };

  const handleDownloadSingleBatchTable = async (num: string) => {
    setErrorMessage(null);
    setBatchBusy(num);
    try {
      const filename = `king-grill-qr-table-${num}.png`;
      const dataUrl = await downloadQrCardPng(
        {
          url: buildTableUrl(num),
          label: `Table ${num}`,
          cta: cta.trim() || 'Scannez pour voir la carte',
          themeId,
          format: format === 'qr-only' ? 'chevalet' : format,
          showLogo,
        },
        filename
      );
      setExportedImageModal({ dataUrl, filename });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : `Échec pour la Table ${num}.`
      );
    } finally {
      setBatchBusy(null);
    }
  };

  return (
    <section
      id="qr-studio"
      className="py-20 lg:py-28 border-t border-white/[0.06]"
    >
      {/* Interactive Screen Studio */}
      <div className="no-print max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.2em] text-[#D4AF5C] mb-3 uppercase">
            Studio d’exportation
          </p>
          <h2
            className="text-3xl sm:text-5xl font-semibold text-[#F5F1E8] tracking-tight"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            QR codes prêts à télécharger et imprimer
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A89F8E] leading-relaxed">
            Personnalisez le support aux couleurs du King Grill, choisissez le format chevalet,
            sticker ou QR seul, puis téléchargez en PNG haute définition, en SVG vectoriel ou en
            planche d’impression PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Controls */}
          <div className="lg:col-span-7 space-y-7">
            {/* Mode segmented tabs */}
            <div>
              <span className="block text-xs font-medium text-[#A89F8E] mb-2.5">
                Destination du QR code
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#141412] border border-white/[0.08] rounded-lg">
                {(
                  [
                    { id: 'menu', label: 'Menu complet' },
                    { id: 'table', label: 'Par table' },
                    { id: 'category', label: 'Par catégorie' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onModeChange(item.id)}
                    className={`h-10 px-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                      mode === item.id
                        ? 'bg-[#D4AF5C] text-[#0C0C0B]'
                        : 'text-[#A89F8E] hover:text-[#F5F1E8]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {mode === 'table' && (
              <div>
                <label
                  htmlFor="qr-table-num"
                  className="block text-xs font-medium text-[#A89F8E] mb-2"
                >
                  Numéro ou nom de la table
                </label>
                <input
                  id="qr-table-num"
                  type="text"
                  value={tableValue}
                  onChange={(e) => setTableValue(e.target.value)}
                  placeholder="Ex. 01, 08, Terrasse VIP"
                  className="w-full h-11 px-3.5 bg-[#141412] border border-white/10 rounded-lg text-sm text-[#F5F1E8] placeholder:text-[#6E6759] focus:border-[#D4AF5C] focus:outline-none"
                />
              </div>
            )}

            {mode === 'category' && (
              <div>
                <label
                  htmlFor="qr-category-select"
                  className="block text-xs font-medium text-[#A89F8E] mb-2"
                >
                  Section du menu ouverte au scan
                </label>
                <select
                  id="qr-category-select"
                  value={selectedCategory}
                  onChange={(e) => onSelectedCategoryChange(e.target.value as MenuCategoryId)}
                  className="w-full h-11 px-3.5 bg-[#141412] border border-white/10 rounded-lg text-sm text-[#F5F1E8] focus:border-[#D4AF5C] focus:outline-none"
                >
                  {MENU_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id} className="bg-[#141412] text-[#F5F1E8]">
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Theme selector */}
            <div>
              <span className="block text-xs font-medium text-[#A89F8E] mb-2.5">
                Thème du support
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(QR_THEMES) as QrThemeId[]).map((id) => {
                  const t = QR_THEMES[id];
                  const active = themeId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setThemeId(id)}
                      className={`h-11 px-3 rounded-lg border text-xs font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#D4AF5C] bg-[#D4AF5C]/12 text-[#F5F1E8]'
                          : 'border-white/10 bg-[#141412] text-[#A89F8E] hover:text-[#F5F1E8] hover:border-white/20'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${t.cardBg} 50%, ${t.accent} 50%)`,
                        }}
                        aria-hidden="true"
                      />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Format selector + logo toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="block text-xs font-medium text-[#A89F8E] mb-2.5">
                  Format d’export
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#141412] border border-white/[0.08] rounded-lg">
                  {(
                    [
                      { id: 'chevalet', label: 'Chevalet' },
                      { id: 'sticker', label: 'Sticker' },
                      { id: 'qr-only', label: 'QR seul' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFormat(f.id)}
                      className={`h-9 px-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                        format === f.id
                          ? 'bg-white/12 text-[#F5F1E8]'
                          : 'text-[#A89F8E] hover:text-[#F5F1E8]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#A89F8E] mb-2.5">
                  Couronne au centre du QR
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showLogo}
                  onClick={() => setShowLogo((prev) => !prev)}
                  className={`w-full h-11 px-4 rounded-lg border text-xs sm:text-sm font-medium flex items-center justify-between transition-colors ${
                    showLogo
                      ? 'border-[#D4AF5C]/60 bg-[#D4AF5C]/10 text-[#F5F1E8]'
                      : 'border-white/10 bg-[#141412] text-[#A89F8E]'
                  }`}
                >
                  <span>{showLogo ? 'Emblème affiché' : 'Sans emblème (scan max)'}</span>
                  <span
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                      showLogo ? 'bg-[#D4AF5C] justify-end' : 'bg-white/15 justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-[#0C0C0B] block" />
                  </span>
                </button>
              </div>
            </div>

            {/* Message & URL */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="qr-cta-input"
                  className="block text-xs font-medium text-[#A89F8E] mb-2"
                >
                  Message sous le QR code
                </label>
                <input
                  id="qr-cta-input"
                  type="text"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  placeholder="Scannez pour voir la carte"
                  className="w-full h-11 px-3.5 bg-[#141412] border border-white/10 rounded-lg text-sm text-[#F5F1E8] placeholder:text-[#6E6759] focus:border-[#D4AF5C] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="qr-base-url"
                    className="text-xs font-medium text-[#A89F8E]"
                  >
                    Lien web encodé dans le QR code
                  </label>
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D4AF5C] hover:text-[#E5CA87] inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    Tester le lien
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-base-url"
                    type="url"
                    value={baseUrl}
                    onChange={(e) => setBaseUrl(e.target.value)}
                    placeholder="https://votre-restaurant.com"
                    className="flex-1 min-w-0 h-11 px-3.5 bg-[#141412] border border-white/10 rounded-lg text-xs sm:text-sm text-[#F5F1E8] focus:border-[#D4AF5C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="h-11 px-3.5 rounded-lg border border-white/15 bg-[#141412] text-xs font-medium text-[#F5F1E8] hover:border-[#D4AF5C] hover:text-[#D4AF5C] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    {copiedUrl ? <Check className="w-4 h-4 text-[#D4AF5C]" /> : <Copy className="w-4 h-4" />}
                    {copiedUrl ? 'Copié' : 'Copier'}
                  </button>
                </div>

                {urlWarning ? (
                  <div className="mt-2.5 p-3.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-xs text-amber-100 leading-relaxed flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                    <div className="space-y-1">
                      <p className="font-semibold text-amber-200">
                        Ce lien est une prévisualisation privée (non publiée)
                      </p>
                      <p className="text-amber-100/90">
                        Un téléphone externe affichera une page vide ou une demande de
                        connexion tant que le lien n’est pas public. Publiez l’application
                        puis collez son lien public ici — ou collez un autre lien déjà
                        public (menu PDF, Google Drive, site web, Instagram).
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs text-[#7E7667] truncate">
                    Encodé : {targetUrl}
                  </p>
                )}
              </div>
            </div>

            {/* Primary Download Actions */}
            <div className="pt-2 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading !== null}
                  className="h-12 px-4 rounded-lg bg-[#D4AF5C] text-[#0C0C0B] text-sm font-semibold hover:bg-[#E5CA87] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  {downloading === 'png' ? 'Export…' : 'Télécharger PNG'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  disabled={downloading !== null}
                  className="h-12 px-4 rounded-lg border border-[#D4AF5C]/50 bg-[#141412] text-[#F5F1E8] text-sm font-medium hover:border-[#D4AF5C] hover:text-[#D4AF5C] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <FileCode className="w-4 h-4" />
                  {downloading === 'svg' ? 'Export…' : 'Télécharger SVG'}
                </button>
                <button
                  type="button"
                  onClick={() => triggerPrint('single')}
                  className="h-12 px-4 rounded-lg border border-white/15 bg-[#141412] text-[#F5F1E8] text-sm font-medium hover:border-white/35 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  Imprimer / PDF
                </button>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded-lg border border-red-400/40 bg-red-500/10 text-xs text-red-200 flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {downloadedFeedback && (
                <p className="text-xs text-[#D4AF5C] flex items-center gap-1.5" role="status">
                  <Check className="w-3.5 h-3.5" />
                  {downloadedFeedback}
                </p>
              )}

              <button
                type="button"
                onClick={handleOpenImagePreview}
                disabled={downloading !== null}
                className="text-xs text-[#A89F8E] hover:text-[#F5F1E8] underline underline-offset-4 transition-colors"
              >
                Le téléchargement ne démarre pas ? Ouvrir l’image HD pour l’enregistrer
              </button>
            </div>
          </div>

          {/* Right column: Live scannable preview */}
          <div className="lg:col-span-5 flex flex-col items-center lg:sticky lg:top-24">
            <div className="w-full max-w-[360px]">
              <QrCardPreview
                url={targetUrl}
                label={cardLabel}
                cta={cta.trim() || 'Scannez pour voir la carte'}
                themeId={themeId}
                format={format}
                showLogo={showLogo}
              />
              <p className="mt-4 text-center text-xs text-[#A89F8E]">
                Marge de sécurité ISO (4 modules) · Correction d’erreur haute (H)
              </p>
            </div>
          </div>
        </div>

        {/* Multi-Table Printable Batch Section */}
        <div className="mt-20 pt-14 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl">
              <h3
                className="text-2xl sm:text-3xl font-semibold text-[#F5F1E8]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Planche multi-tables prête à imprimer
              </h3>
              <p className="mt-2 text-sm text-[#A89F8E]">
                Générez d’un seul coup jusqu’à 12 QR codes numérotés par table, prêts à être
                téléchargés individuellement ou imprimés en format A4.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <label className="flex items-center gap-2 text-xs text-[#A89F8E]">
                <span>De</span>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={batchFrom}
                  onChange={(e) => setBatchFrom(Number(e.target.value) || 1)}
                  className="w-16 h-10 px-2 bg-[#141412] border border-white/10 rounded-md text-sm text-[#F5F1E8] text-center tabular-nums focus:border-[#D4AF5C] focus:outline-none"
                />
              </label>
              <label className="flex items-center gap-2 text-xs text-[#A89F8E]">
                <span>à</span>
                <input
                  type="number"
                  min={batchFrom}
                  max={batchFrom + 11}
                  value={batchTo}
                  onChange={(e) => setBatchTo(Number(e.target.value) || batchFrom)}
                  className="w-16 h-10 px-2 bg-[#141412] border border-white/10 rounded-md text-sm text-[#F5F1E8] text-center tabular-nums focus:border-[#D4AF5C] focus:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={() => triggerPrint('batch')}
                className="h-10 px-4 rounded-md bg-[#1A1916] border border-[#D4AF5C]/50 text-[#D4AF5C] text-xs font-medium hover:bg-[#D4AF5C] hover:text-[#0C0C0B] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimer la planche A4
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {batchTables.map((num) => (
              <div key={num} className="flex flex-col gap-2">
                <QrCardPreview
                  url={buildTableUrl(num)}
                  label={`Table ${num}`}
                  cta="Scannez le menu"
                  footer="King Grill"
                  themeId={themeId}
                  format="chevalet"
                  showLogo={showLogo}
                  compact
                />
                <button
                  type="button"
                  onClick={() => handleDownloadSingleBatchTable(num)}
                  disabled={batchBusy === num}
                  className="h-8 px-2 rounded-md border border-white/10 text-[11px] font-medium text-[#A89F8E] hover:text-[#F5F1E8] hover:border-[#D4AF5C]/60 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Download className="w-3 h-3" />
                  {batchBusy === num ? '…' : `Table ${num}`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fallback downloadable image modal (works everywhere incl. mobile long-press & sandboxed iframes) */}
      {exportedImageModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image QR code prête à enregistrer"
          onClick={() => setExportedImageModal(null)}
          className="no-print fixed inset-0 z-50 bg-black/88 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#141412] border border-white/15 rounded-xl p-5 flex flex-col items-center gap-4"
          >
            <div className="w-full flex items-center justify-between gap-3">
              <div>
                <h3
                  className="text-xl font-semibold text-[#F5F1E8]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Votre QR code HD
                </h3>
                <p className="text-xs text-[#A89F8E]">
                  Faites un clic droit ou un appui long pour enregistrer si besoin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExportedImageModal(null)}
                aria-label="Fermer"
                className="w-9 h-9 rounded-md border border-white/15 text-[#A89F8E] hover:text-[#F5F1E8] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <img
              src={exportedImageModal.dataUrl}
              alt={exportedImageModal.filename}
              className="max-h-[60vh] w-auto rounded-lg border border-white/10"
            />

            <div className="w-full flex items-center gap-2.5">
              <a
                href={exportedImageModal.dataUrl}
                download={exportedImageModal.filename}
                className="flex-1 h-11 rounded-lg bg-[#D4AF5C] text-[#0C0C0B] text-sm font-semibold hover:bg-[#E5CA87] transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Enregistrer PNG
              </a>
              <button
                type="button"
                onClick={() => setExportedImageModal(null)}
                className="h-11 px-4 rounded-lg border border-white/15 text-sm text-[#F5F1E8] hover:border-white/35 transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated clean print-only view */}
      <div className="hidden print-only">
        {printMode === 'single' ? (
          <div className="print-single-container">
            <div className="w-[140mm] max-w-full">
              <QrCardPreview
                url={targetUrl}
                label={cardLabel}
                cta={cta.trim() || 'Scannez pour voir la carte'}
                themeId={themeId}
                format={format}
                showLogo={showLogo}
              />
            </div>
          </div>
        ) : (
          <div className="print-sheet-grid">
            {batchTables.map((num) => (
              <div key={num} className="print-avoid-break">
                <QrCardPreview
                  url={buildTableUrl(num)}
                  label={`Table ${num}`}
                  cta={cta.trim() || 'Scannez pour voir la carte'}
                  themeId={themeId}
                  format={format === 'qr-only' ? 'chevalet' : format}
                  showLogo={showLogo}
                  compact
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
