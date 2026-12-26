import QRCode from 'qrcode';

export type QrThemeId = 'noir-or' | 'ivoire-or' | 'or-royal' | 'minimal';
export type QrFormatId = 'chevalet' | 'sticker' | 'qr-only';

export interface QrThemePalette {
  id: QrThemeId;
  label: string;
  cardBg: string;
  accent: string;
  textPrimary: string;
  textMuted: string;
  qrFrameBg: string;
  qrDark: string;
  border: string;
  headerBandBg?: string;
}

export const QR_THEMES: Record<QrThemeId, QrThemePalette> = {
  'noir-or': {
    id: 'noir-or',
    label: 'Noir & Or',
    cardBg: '#0E0D0B',
    accent: '#D4AF5C',
    textPrimary: '#F5F1E8',
    textMuted: '#B3AA97',
    qrFrameBg: '#FFFFFF',
    qrDark: '#000000',
    border: '#D4AF5C',
  },
  'ivoire-or': {
    id: 'ivoire-or',
    label: 'Ivoire & Or',
    cardBg: '#F7F3EA',
    accent: '#B08A3A',
    textPrimary: '#171614',
    textMuted: '#6A6254',
    qrFrameBg: '#FFFFFF',
    qrDark: '#000000',
    border: '#C5A052',
  },
  'or-royal': {
    id: 'or-royal',
    label: 'Or Royal',
    cardBg: '#FFFFFF',
    accent: '#C49A3E',
    textPrimary: '#141311',
    textMuted: '#665E4F',
    qrFrameBg: '#FFFFFF',
    qrDark: '#000000',
    border: '#C49A3E',
    headerBandBg: '#C49A3E',
  },
  minimal: {
    id: 'minimal',
    label: 'Minimaliste',
    cardBg: '#FFFFFF',
    accent: '#181816',
    textPrimary: '#111110',
    textMuted: '#5C5B57',
    qrFrameBg: '#FFFFFF',
    qrDark: '#000000',
    border: '#D8D4CC',
  },
};

export interface QrCardOptions {
  url: string;
  title?: string;
  subtitle?: string;
  label?: string;
  cta?: string;
  footer?: string;
  themeId: QrThemeId;
  format: QrFormatId;
  showLogo: boolean;
}

/**
 * Returns the most accessible public URL for the menu.
 * Converts private `ais-dev-*` preview hosts to the public `ais-pre-*` shareable host
 * so customers scanning from a phone are not blocked by a login screen.
 */
export function getPublicMenuUrl(): string {
  if (typeof window === 'undefined') return 'https://king-grill.menu';
  const origin = window.location.origin.replace('//ais-dev-', '//ais-pre-');
  return `${origin}${window.location.pathname}`;
}

export function isPrivateOrLocalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname.startsWith('ais-dev-') ||
      parsed.hostname.startsWith('ais-pre-')
    );
  } catch {
    return true;
  }
}

export function normalizeTargetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return getPublicMenuUrl();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCornerTicks(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  len: number,
  color: string,
  lineWidth = 4
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'square';
  ctx.beginPath();
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws the King Grill crown emblem using native Canvas 2D vector commands.
 * Eliminates external/data-URI SVG image loading failures across browsers and iframes.
 */
function drawCrownLogoCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  width: number,
  color: string
) {
  const scale = width / 120;
  const height = 92 * scale;
  ctx.save();
  ctx.translate(cx - width / 2, cy - height / 2);
  ctx.scale(scale, scale);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Crown outline
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(22, 60);
  ctx.lineTo(14, 26);
  ctx.lineTo(37, 41);
  ctx.lineTo(60, 15);
  ctx.lineTo(83, 41);
  ctx.lineTo(106, 26);
  ctx.lineTo(98, 60);
  ctx.quadraticCurveTo(79, 66, 60, 66);
  ctx.quadraticCurveTo(41, 66, 22, 60);
  ctx.closePath();
  ctx.stroke();

  // Finials
  const dot = (x: number, y: number, r: number) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  dot(14, 22, 3.2);
  dot(60, 11, 3.6);
  dot(106, 22, 3.2);

  // Flame
  ctx.beginPath();
  ctx.moveTo(60, 28);
  ctx.bezierCurveTo(55, 34, 52, 38, 52, 43);
  ctx.bezierCurveTo(52, 47.4, 55.6, 50.8, 60, 50.8);
  ctx.bezierCurveTo(64.4, 50.8, 68, 47.4, 68, 43);
  ctx.bezierCurveTo(68, 38.2, 64.8, 35.4, 62.6, 33.4);
  ctx.bezierCurveTo(62.4, 36.2, 60.8, 37.8, 59.5, 38.6);
  ctx.bezierCurveTo(60.5, 35.4, 60.8, 31.8, 60, 28);
  ctx.closePath();
  ctx.fill();

  // Grill grates
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(27, 52);
  ctx.quadraticCurveTo(60, 57, 93, 52);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(31, 59.5);
  ctx.quadraticCurveTo(60, 64, 89, 59.5);
  ctx.stroke();

  // Crossed utensils
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(26, 83);
  ctx.lineTo(94, 69);
  ctx.moveTo(94, 83);
  ctx.lineTo(26, 69);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(94, 69);
  ctx.lineTo(100, 66);
  ctx.moveTo(94, 69);
  ctx.lineTo(101, 69.5);
  ctx.moveTo(94, 69);
  ctx.lineTo(99.5, 72.5);
  ctx.moveTo(26, 69);
  ctx.lineTo(20, 66);
  ctx.moveTo(26, 69);
  ctx.lineTo(19, 69.5);
  ctx.moveTo(26, 69);
  ctx.lineTo(20.5, 72.5);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws a razor-sharp ISO-compliant QR matrix directly onto a Canvas 2D context
 * with a full 4-module quiet zone so smartphone cameras decode it instantly.
 */
function drawQrMatrixOnCanvas(
  ctx: CanvasRenderingContext2D,
  url: string,
  x: number,
  y: number,
  size: number,
  darkColor: string,
  lightColor: string,
  quietZoneModules = 4
) {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'H' });
  const moduleCount = qr.modules.size;
  const totalModules = moduleCount + quietZoneModules * 2;
  const cellSize = Math.floor(size / totalModules);
  const actualQrSize = cellSize * totalModules;
  const offsetX = Math.floor(x + (size - actualQrSize) / 2);
  const offsetY = Math.floor(y + (size - actualQrSize) / 2);

  // Solid high-contrast quiet zone background
  ctx.fillStyle = lightColor;
  ctx.fillRect(x, y, size, size);

  // Crisp integer-snapped dark modules (zero anti-aliasing gaps!)
  ctx.fillStyle = darkColor;
  for (let row = 0; row < moduleCount; row += 1) {
    for (let col = 0; col < moduleCount; col += 1) {
      if (qr.modules.get(row, col)) {
        ctx.fillRect(
          offsetX + (col + quietZoneModules) * cellSize,
          offsetY + (row + quietZoneModules) * cellSize,
          cellSize,
          cellSize
        );
      }
    }
  }

  return {
    innerX: offsetX + quietZoneModules * cellSize,
    innerY: offsetY + quietZoneModules * cellSize,
    innerSize: moduleCount * cellSize,
  };
}

/**
 * Generates crisp ISO-compliant QR code data URL (margin = 4 modules) for on-screen preview.
 */
export async function generateQrDataUrl(
  url: string,
  darkColor = '#000000',
  lightColor = '#FFFFFF',
  width = 800
): Promise<string> {
  const safeUrl = normalizeTargetUrl(url);
  return QRCode.toDataURL(safeUrl, {
    errorCorrectionLevel: 'H',
    margin: 4,
    width,
    color: {
      dark: darkColor,
      light: lightColor,
    },
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
}

/**
 * Renders a complete print-ready QR card onto an offscreen canvas synchronously
 * (zero external image/SVG loading!) and returns the PNG Blob + Data URL.
 */
export async function renderQrCardPng(
  options: QrCardOptions
): Promise<{ blob: Blob; dataUrl: string }> {
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 400)),
      ]);
    } catch {
      // ignore font loading timeout
    }
  }

  const theme = QR_THEMES[options.themeId];
  const safeUrl = normalizeTargetUrl(options.url);

  const isChevalet = options.format === 'chevalet';
  const isSticker = options.format === 'sticker';

  const W = 1200;
  const H = isChevalet ? 1680 : 1200;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Le rendu graphique Canvas est indisponible sur cet appareil.');

  // Outer card background
  ctx.fillStyle = theme.cardBg;
  ctx.fillRect(0, 0, W, H);

  if (options.format === 'qr-only') {
    const pad = 40;
    const qrBox = W - pad * 2;
    const qrBg = '#FFFFFF';
    const { innerX, innerY, innerSize } = drawQrMatrixOnCanvas(
      ctx,
      safeUrl,
      pad,
      pad,
      qrBox,
      '#000000',
      qrBg,
      4
    );

    // Subtle dark outer line only for white background if non-minimal
    if (options.showLogo) {
      const badgeSize = Math.round(innerSize * 0.16);
      const bx = innerX + (innerSize - badgeSize) / 2;
      const by = innerY + (innerSize - badgeSize) / 2;
      ctx.fillStyle = qrBg;
      drawRoundedRect(ctx, bx - 6, by - 6, badgeSize + 12, badgeSize + 12, 16);
      ctx.fill();
      ctx.strokeStyle = options.themeId === 'minimal' ? '#111110' : theme.accent;
      ctx.lineWidth = 4;
      ctx.stroke();

      drawCrownLogoCanvas(
        ctx,
        W / 2,
        H / 2,
        badgeSize * 0.78,
        options.themeId === 'minimal' ? '#111110' : '#0E0D0B'
      );
    }
  } else {
    // Double hairline frame
    ctx.strokeStyle = theme.border;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.globalAlpha = 1;

    if (theme.headerBandBg && isChevalet) {
      ctx.fillStyle = theme.headerBandBg;
      ctx.fillRect(42, 42, W - 84, 330);
    }

    const tickColor = theme.headerBandBg && isChevalet ? '#141311' : theme.accent;
    drawCornerTicks(ctx, 64, 64, W - 128, H - 128, 44, theme.accent, 5);
    if (theme.headerBandBg && isChevalet) {
      drawCornerTicks(ctx, 64, 64, W - 128, 286, 34, tickColor, 4);
    }

    const headerInk = theme.headerBandBg && isChevalet ? '#141311' : theme.textPrimary;
    const headerSub = theme.headerBandBg && isChevalet ? '#2B2415' : theme.accent;
    const logoHeaderColor = theme.headerBandBg && isChevalet ? '#141311' : theme.accent;

    if (isChevalet) {
      drawCrownLogoCanvas(ctx, W / 2, 152, 156, logoHeaderColor);

      ctx.textAlign = 'center';
      ctx.fillStyle = headerInk;
      ctx.font = '700 76px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(options.title || 'KING GRILL', W / 2, 282);

      ctx.fillStyle = headerSub;
      ctx.font = '600 21px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText((options.subtitle || 'LOUNGE & STEAK HOUSE').toUpperCase(), W / 2, 326);

      if (!theme.headerBandBg) {
        ctx.strokeStyle = theme.accent;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(380, 378);
        ctx.lineTo(820, 378);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (options.label) {
        ctx.fillStyle = theme.textPrimary;
        ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(options.label, W / 2, 460);
      }

      // High-contrast crisp QR zone (pure white + black modules + 4-module quiet zone)
      const qrBox = 760;
      const qx = Math.floor((W - qrBox) / 2);
      const qy = 516;
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, qx, qy, qrBox, qrBox, 24);
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const innerPad = 18;
      const { innerX, innerY, innerSize } = drawQrMatrixOnCanvas(
        ctx,
        safeUrl,
        qx + innerPad,
        qy + innerPad,
        qrBox - innerPad * 2,
        '#000000',
        '#FFFFFF',
        4
      );

      // Compact center emblem (<=16% width so level H 30% error recovery stays effortless)
      if (options.showLogo) {
        const badgeSize = Math.round(innerSize * 0.16);
        const bx = innerX + (innerSize - badgeSize) / 2;
        const by = innerY + (innerSize - badgeSize) / 2;
        ctx.fillStyle = '#FFFFFF';
        drawRoundedRect(ctx, bx - 6, by - 6, badgeSize + 12, badgeSize + 12, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 3;
        ctx.stroke();

        drawCrownLogoCanvas(
          ctx,
          innerX + innerSize / 2,
          innerY + innerSize / 2,
          badgeSize * 0.78,
          options.themeId === 'minimal' ? '#111110' : '#0E0D0B'
        );
      }

      ctx.fillStyle = theme.textPrimary;
      ctx.font = '600 36px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(options.cta || 'Scannez pour voir la carte', W / 2, 1384);

      ctx.fillStyle = theme.textMuted;
      ctx.font = '400 24px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(
        options.footer || 'Grillades · Plats · Pizzas · Mocktails · Chichas',
        W / 2,
        1446
      );

      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(460, 1510);
      ctx.lineTo(740, 1510);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = theme.textMuted;
      ctx.font = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Ouvrez l’appareil photo de votre téléphone', W / 2, 1564);
    } else if (isSticker) {
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.textPrimary;
      ctx.font = '700 56px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(options.title || 'KING GRILL', W / 2, 142);

      ctx.fillStyle = theme.accent;
      ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText((options.label || 'CARTE NUMÉRIQUE').toUpperCase(), W / 2, 186);

      const qrBox = 740;
      const qx = Math.floor((W - qrBox) / 2);
      const qy = 228;
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, qx, qy, qrBox, qrBox, 22);
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const innerPad = 16;
      const { innerX, innerY, innerSize } = drawQrMatrixOnCanvas(
        ctx,
        safeUrl,
        qx + innerPad,
        qy + innerPad,
        qrBox - innerPad * 2,
        '#000000',
        '#FFFFFF',
        4
      );

      if (options.showLogo) {
        const badgeSize = Math.round(innerSize * 0.16);
        const bx = innerX + (innerSize - badgeSize) / 2;
        const by = innerY + (innerSize - badgeSize) / 2;
        ctx.fillStyle = '#FFFFFF';
        drawRoundedRect(ctx, bx - 6, by - 6, badgeSize + 12, badgeSize + 12, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 3;
        ctx.stroke();

        drawCrownLogoCanvas(
          ctx,
          innerX + innerSize / 2,
          innerY + innerSize / 2,
          badgeSize * 0.78,
          options.themeId === 'minimal' ? '#111110' : '#0E0D0B'
        );
      }

      ctx.fillStyle = theme.textPrimary;
      ctx.font = '600 32px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(options.cta || 'Scannez pour voir la carte', W / 2, 1052);

      ctx.fillStyle = theme.textMuted;
      ctx.font = '400 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(options.subtitle || 'Lounge & Steak House', W / 2, 1100);
    }
  }

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error('Impossible de générer le fichier PNG.'));
      },
      'image/png',
      1.0
    );
  });

  return { blob, dataUrl };
}

export async function downloadQrCardPng(
  options: QrCardOptions,
  filename = 'king-grill-qr.png'
): Promise<string> {
  const { blob, dataUrl } = await renderQrCardPng(options);
  triggerBlobDownload(blob, filename);
  return dataUrl;
}

/**
 * Generates a crisp vector SVG QR card with proper ISO 4-module quiet zone
 * and `shape-rendering="crispEdges"` for razor-sharp printing at any scale.
 */
export async function downloadQrCardSvg(
  options: QrCardOptions,
  filename = 'king-grill-qr.svg'
): Promise<void> {
  const theme = QR_THEMES[options.themeId];
  const safeUrl = normalizeTargetUrl(options.url);

  const isChevalet = options.format === 'chevalet';
  const W = 600;
  const H = isChevalet ? 840 : 600;

  const qr = QRCode.create(safeUrl, { errorCorrectionLevel: 'H' });
  const moduleCount = qr.modules.size;
  const quiet = 4;
  const totalModules = moduleCount + quiet * 2;

  let rects = '';
  for (let row = 0; row < moduleCount; row += 1) {
    for (let col = 0; col < moduleCount; col += 1) {
      if (qr.modules.get(row, col)) {
        rects += `<rect x="${col + quiet}" y="${row + quiet}" width="1" height="1"/>`;
      }
    }
  }

  const qrSvgBlock = (x: number, y: number, size: number) => `
    <rect x="${x}" y="${y}" width="${size}" height="${size}" fill="#FFFFFF"/>
    <svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 ${totalModules} ${totalModules}" shape-rendering="crispEdges">
      <g fill="#000000">${rects}</g>
    </svg>
  `;

  const logoPaths = (color: string) => `
    <path d="M22 60L14 26L37 41L60 15L83 41L106 26L98 60C86 64 73 66 60 66C47 66 34 64 22 60Z" stroke="${color}" stroke-width="3.6" stroke-linejoin="round" fill="none"/>
    <circle cx="14" cy="22" r="3.2" fill="${color}"/>
    <circle cx="60" cy="11" r="3.6" fill="${color}"/>
    <circle cx="106" cy="22" r="3.2" fill="${color}"/>
    <path d="M60 28C55 34 52 38 52 43C52 47.4 55.6 50.8 60 50.8C64.4 50.8 68 47.4 68 43C68 38.2 64.8 35.4 62.6 33.4C62.4 36.2 60.8 37.8 59.5 38.6C60.5 35.4 60.8 31.8 60 28Z" fill="${color}"/>
    <path d="M27 52C38 55 49 56.5 60 56.5C71 56.5 82 55 93 52" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M31 59.5C40.5 61.8 50.2 63 60 63C69.8 63 79.5 61.8 89 59.5" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M26 83L94 69M94 83L26 69" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
  `;

  const centerLogoOverlay = (qx: number, qy: number, qSize: number) => {
    if (!options.showLogo) return '';
    const innerRatio = moduleCount / totalModules;
    const badge = Math.round(qSize * innerRatio * 0.16);
    const bx = qx + (qSize - badge) / 2;
    const by = qy + (qSize - badge) / 2;
    const lw = badge * 0.78;
    const lh = (lw * 92) / 120;
    return `
      <rect x="${bx - 3}" y="${by - 3}" width="${badge + 6}" height="${badge + 6}" rx="7" fill="#FFFFFF" stroke="${theme.accent}" stroke-width="1.6"/>
      <svg x="${qx + (qSize - lw) / 2}" y="${qy + (qSize - lh) / 2}" width="${lw}" height="${lh}" viewBox="0 0 120 92">${logoPaths(
        options.themeId === 'minimal' ? '#111110' : '#0E0D0B'
      )}</svg>
    `;
  };

  let body = '';

  if (options.format === 'qr-only') {
    body = `
      <rect width="${W}" height="${H}" fill="#FFFFFF"/>
      ${qrSvgBlock(20, 20, 560)}
      ${centerLogoOverlay(20, 20, 560)}
    `;
  } else if (isChevalet) {
    const headerInk = theme.headerBandBg ? '#141311' : theme.textPrimary;
    const headerSub = theme.headerBandBg ? '#2B2415' : theme.accent;
    const logoHeaderColor = theme.headerBandBg ? '#141311' : theme.accent;
    body = `
      <rect width="${W}" height="${H}" fill="${theme.cardBg}"/>
      <rect x="21" y="21" width="${W - 42}" height="${H - 42}" fill="none" stroke="${theme.border}" stroke-opacity="0.45" stroke-width="1.5"/>
      ${theme.headerBandBg ? `<rect x="21" y="21" width="${W - 42}" height="165" fill="${theme.headerBandBg}"/>` : ''}
      <svg x="261" y="45" width="78" height="60" viewBox="0 0 120 92">${logoPaths(logoHeaderColor)}</svg>
      <text x="300" y="141" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="38" fill="${headerInk}">${escapeXml(options.title || 'KING GRILL')}</text>
      <text x="300" y="163" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="10.5" letter-spacing="3" fill="${headerSub}">${escapeXml((options.subtitle || 'LOUNGE & STEAK HOUSE').toUpperCase())}</text>
      ${options.label ? `<text x="300" y="230" text-anchor="middle" font-family="Georgia, serif" font-weight="600" font-size="22" fill="${theme.textPrimary}">${escapeXml(options.label)}</text>` : ''}
      <rect x="110" y="258" width="380" height="380" rx="12" fill="#FFFFFF" stroke="${theme.border}" stroke-opacity="0.5" stroke-width="1.5"/>
      ${qrSvgBlock(119, 267, 362)}
      ${centerLogoOverlay(119, 267, 362)}
      <text x="300" y="692" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="18" fill="${theme.textPrimary}">${escapeXml(options.cta || 'Scannez pour voir la carte')}</text>
      <text x="300" y="723" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="${theme.textMuted}">${escapeXml(options.footer || 'Grillades · Plats · Pizzas · Mocktails · Chichas')}</text>
      <line x1="230" y1="755" x2="370" y2="755" stroke="${theme.accent}" stroke-opacity="0.35" stroke-width="1"/>
      <text x="300" y="782" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="${theme.textMuted}">Ouvrez l’appareil photo de votre téléphone</text>
    `;
  } else {
    body = `
      <rect width="${W}" height="${H}" fill="${theme.cardBg}"/>
      <rect x="21" y="21" width="${W - 42}" height="${H - 42}" fill="none" stroke="${theme.border}" stroke-opacity="0.45" stroke-width="1.5"/>
      <text x="300" y="71" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="28" fill="${theme.textPrimary}">${escapeXml(options.title || 'KING GRILL')}</text>
      <text x="300" y="93" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="10" letter-spacing="2.5" fill="${theme.accent}">${escapeXml((options.label || 'CARTE NUMÉRIQUE').toUpperCase())}</text>
      <rect x="115" y="114" width="370" height="370" rx="11" fill="#FFFFFF" stroke="${theme.border}" stroke-opacity="0.5" stroke-width="1.5"/>
      ${qrSvgBlock(123, 122, 354)}
      ${centerLogoOverlay(123, 122, 354)}
      <text x="300" y="526" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="16" fill="${theme.textPrimary}">${escapeXml(options.cta || 'Scannez pour voir la carte')}</text>
      <text x="300" y="550" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="${theme.textMuted}">${escapeXml(options.subtitle || 'Lounge & Steak House')}</text>
    `;
  }

  const svgDoc = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
${body}
</svg>`;

  const blob = new Blob([svgDoc], { type: 'image/svg+xml;charset=utf-8' });
  triggerBlobDownload(blob, filename);
}
