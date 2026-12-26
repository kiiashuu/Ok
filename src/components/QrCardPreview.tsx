import { useEffect, useState } from 'react';
import {
  generateQrDataUrl,
  QR_THEMES,
  QrFormatId,
  QrThemeId,
} from '../utils/qrExport';
import { KingGrillLogo } from './KingGrillLogo';

interface QrCardPreviewProps {
  url: string;
  label?: string;
  cta?: string;
  footer?: string;
  themeId: QrThemeId;
  format: QrFormatId;
  showLogo: boolean;
  compact?: boolean;
  className?: string;
}

export function QrCardPreview({
  url,
  label,
  cta = 'Scannez pour voir la carte',
  footer = 'Grillades · Plats · Pizzas · Mocktails · Chichas',
  themeId,
  format,
  showLogo,
  compact = false,
  className = '',
}: QrCardPreviewProps) {
  const theme = QR_THEMES[themeId];
  const [qrSrc, setQrSrc] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    generateQrDataUrl(url, '#000000', '#FFFFFF', compact ? 420 : 680)
      .then((dataUrl) => {
        if (!cancelled) setQrSrc(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrSrc('');
      });
    return () => {
      cancelled = true;
    };
  }, [url, compact]);

  const centerLogoColor = themeId === 'minimal' ? '#111110' : '#0E0D0B';

  if (format === 'qr-only') {
    return (
      <div
        className={`relative rounded-xl overflow-hidden flex items-center justify-center p-4 bg-white border ${className}`}
        style={{
          borderColor: 'rgba(212, 175, 92, 0.35)',
          aspectRatio: '1 / 1',
        }}
      >
        {qrSrc ? (
          <img
            src={qrSrc}
            alt="QR Code King Grill"
            className="w-full h-full object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        ) : (
          <div className="w-full h-full bg-black/5 animate-pulse rounded-sm" />
        )}
        {showLogo && (
          <div
            className="absolute flex items-center justify-center rounded-lg border-2 bg-white"
            style={{
              width: '14%',
              height: '14%',
              borderColor: themeId === 'minimal' ? '#111110' : theme.accent,
            }}
          >
            <KingGrillLogo color={centerLogoColor} className="w-4/5 h-4/5" />
          </div>
        )}
      </div>
    );
  }

  const isChevalet = format === 'chevalet';
  const hasHeaderBand = Boolean(theme.headerBandBg && isChevalet);

  return (
    <div
      className={`relative rounded-xl overflow-hidden flex flex-col items-center justify-between text-center select-none shadow-2xl ${className}`}
      style={{
        backgroundColor: theme.cardBg,
        aspectRatio: isChevalet ? '5 / 7' : '1 / 1',
        padding: hasHeaderBand ? '0' : compact ? '16px' : '24px',
      }}
    >
      {/* Inner hairline border */}
      <div
        className="pointer-events-none absolute rounded-lg"
        style={{
          inset: compact ? '8px' : '12px',
          border: `1px solid ${theme.border}`,
          opacity: 0.45,
          zIndex: 2,
        }}
      />

      {/* Corner ticks */}
      {[
        'top-3 left-3 border-t-2 border-l-2',
        'top-3 right-3 border-t-2 border-r-2',
        'bottom-3 left-3 border-b-2 border-l-2',
        'bottom-3 right-3 border-b-2 border-r-2',
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute ${compact ? 'w-3 h-3' : 'w-5 h-5'} ${pos}`}
          style={{
            borderColor: theme.accent,
            zIndex: 3,
          }}
        />
      ))}

      {isChevalet ? (
        <>
          {/* Header block */}
          <div
            className="w-full flex flex-col items-center justify-center relative z-10"
            style={{
              backgroundColor: hasHeaderBand ? theme.headerBandBg : 'transparent',
              padding: hasHeaderBand
                ? compact
                  ? '16px 14px 12px'
                  : '24px 24px 18px'
                : compact
                  ? '4px 0 6px'
                  : '4px 0 8px',
            }}
          >
            <KingGrillLogo
              color={hasHeaderBand ? '#141311' : theme.accent}
              className={compact ? 'w-8 h-6' : 'w-14 h-10'}
            />
            <p
              className={`font-bold tracking-wide leading-none mt-1.5 ${
                compact ? 'text-lg' : 'text-3xl sm:text-[34px]'
              }`}
              style={{
                fontFamily: 'var(--font-display)',
                color: hasHeaderBand ? '#141311' : theme.textPrimary,
              }}
            >
              KING GRILL
            </p>
            <p
              className={`font-semibold tracking-[0.26em] uppercase mt-1 ${
                compact ? 'text-[7px]' : 'text-[10px]'
              }`}
              style={{
                color: hasHeaderBand ? '#2B2415' : theme.accent,
              }}
            >
              Lounge &amp; Steak House
            </p>
          </div>

          {/* Label & QR code */}
          <div
            className={`flex-1 w-full flex flex-col items-center justify-center relative z-10 ${
              hasHeaderBand ? (compact ? 'px-3 py-1.5' : 'px-6 py-2') : ''
            }`}
          >
            {label && (
              <p
                className={`font-semibold tracking-wide mb-2 ${
                  compact ? 'text-xs' : 'text-xl'
                }`}
                style={{
                  fontFamily: 'var(--font-display)',
                  color: theme.textPrimary,
                }}
              >
                {label}
              </p>
            )}

            <div
              className={`relative rounded-xl border bg-white flex items-center justify-center ${
                compact ? 'p-1 w-[78%]' : 'p-1.5 w-[78%]'
              }`}
              style={{
                borderColor: `${theme.border}80`,
                aspectRatio: '1 / 1',
              }}
            >
              {qrSrc ? (
                <img
                  src={qrSrc}
                  alt={`QR Code ${label || 'King Grill'}`}
                  className="w-full h-full object-contain rounded-lg"
                  style={{ imageRendering: 'pixelated' }}
                />
              ) : (
                <div className="w-full h-full bg-black/5 animate-pulse rounded" />
              )}
              {showLogo && (
                <div
                  className="absolute flex items-center justify-center rounded-md border bg-white"
                  style={{
                    width: '14%',
                    height: '14%',
                    borderColor: theme.accent,
                  }}
                >
                  <KingGrillLogo color={centerLogoColor} className="w-4/5 h-4/5" />
                </div>
              )}
            </div>
          </div>

          {/* Footer block */}
          <div
            className={`w-full relative z-10 ${
              hasHeaderBand ? (compact ? 'px-3 pb-3' : 'px-7 pb-6') : compact ? 'pb-0.5' : 'pb-1.5'
            }`}
          >
            <p
              className={`font-semibold leading-snug ${
                compact ? 'text-[10px]' : 'text-[15px]'
              }`}
              style={{ color: theme.textPrimary }}
            >
              {cta}
            </p>
            <p
              className={`mt-0.5 leading-snug ${compact ? 'text-[7px]' : 'text-[11px]'}`}
              style={{ color: theme.textMuted }}
            >
              {footer}
            </p>
          </div>
        </>
      ) : (
        /* Sticker square format */
        <div className="w-full h-full flex flex-col items-center justify-between relative z-10 py-1">
          <div>
            <p
              className={`font-bold tracking-wide leading-none ${
                compact ? 'text-base' : 'text-2xl'
              }`}
              style={{
                fontFamily: 'var(--font-display)',
                color: theme.textPrimary,
              }}
            >
              KING GRILL
            </p>
            <p
              className={`font-semibold tracking-[0.22em] uppercase mt-1 ${
                compact ? 'text-[7px]' : 'text-[10px]'
              }`}
              style={{ color: theme.accent }}
            >
              {label || 'Carte numérique'}
            </p>
          </div>

          <div
            className={`relative rounded-xl border bg-white flex items-center justify-center ${
              compact ? 'p-1 w-[68%]' : 'p-1.5 w-[68%]'
            }`}
            style={{
              borderColor: `${theme.border}80`,
              aspectRatio: '1 / 1',
            }}
          >
            {qrSrc ? (
              <img
                src={qrSrc}
                alt={`Sticker QR Code ${label || 'King Grill'}`}
                className="w-full h-full object-contain rounded-lg"
                style={{ imageRendering: 'pixelated' }}
              />
            ) : (
              <div className="w-full h-full bg-black/5 animate-pulse rounded" />
            )}
            {showLogo && (
              <div
                className="absolute flex items-center justify-center rounded-md border bg-white"
                style={{
                  width: '14%',
                  height: '14%',
                  borderColor: theme.accent,
                }}
              >
                <KingGrillLogo color={centerLogoColor} className="w-4/5 h-4/5" />
              </div>
            )}
          </div>

          <div>
            <p
              className={`font-semibold leading-snug ${
                compact ? 'text-[10px]' : 'text-sm'
              }`}
              style={{ color: theme.textPrimary }}
            >
              {cta}
            </p>
            <p
              className={`mt-0.5 ${compact ? 'text-[7px]' : 'text-[10px]'}`}
              style={{ color: theme.textMuted }}
            >
              Lounge &amp; Steak House
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
