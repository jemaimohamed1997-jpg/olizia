import * as THREE from 'three';

export const OLIZIA_BOTTLE_PHOTO =
  '/assets/aistudio/Gemini_Generated_Image_d660788488524574_56ec21d1.jpeg';

export const OLIZIA_LOGO_ASSET =
  '/assets/aistudio/Gemini_Generated_Image_02e34dce6f02d6fb_adb50b30.png';

export interface BottleLabelTextureSet {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface LabelBuildOptions {
  volumeText: string; // e.g. '1L · 34 FL.OZ.'
  subtitleEn?: string;
  subtitleFr?: string;
  onLoaded?: () => void;
  maxAnisotropy?: number;
}

// Deterministic seeded PRNG for consistent cotton/linen paper grain
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function paintCottonPaperBase(
  colorCtx: CanvasRenderingContext2D,
  bumpCtx: CanvasRenderingContext2D,
  metalCtx: CanvasRenderingContext2D,
  roughCtx: CanvasRenderingContext2D,
  W: number,
  H: number
) {
  // Deep velvety matte jet-black cotton paper matching the real OLIZIA bottle photograph
  colorCtx.fillStyle = '#070706';
  colorCtx.fillRect(0, 0, W, H);

  // Very subtle vertical paper sheen gradient staying strictly rich deep black
  const vGrad = colorCtx.createLinearGradient(0, 0, 0, H);
  vGrad.addColorStop(0, '#0d0d0b');
  vGrad.addColorStop(0.45, '#080807');
  vGrad.addColorStop(1, '#040403');
  colorCtx.fillStyle = vGrad;
  colorCtx.fillRect(0, 0, W, H);

  // Bump base (mid-neutral gray)
  bumpCtx.fillStyle = '#5c5c5c';
  bumpCtx.fillRect(0, 0, W, H);

  // Metalness base (ultra-matte uncoated paper ~0.008)
  metalCtx.fillStyle = '#020202';
  metalCtx.fillRect(0, 0, W, H);

  // Roughness base (deep matte velvety paper ~0.97 so lights never wash it gray)
  roughCtx.fillStyle = '#f8f8f8';
  roughCtx.fillRect(0, 0, W, H);

  // Subtle organic woven linen / cotton fiber grain (restrained so label stays deep noir!)
  const rand = mulberry32(20260711);
  for (let i = 0; i < 14000; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 3 + rand() * 14;
    const horiz = rand() > 0.35;
    const alpha = 0.010 + rand() * 0.018;
    const bright = rand() > 0.5 ? 95 : 0;

    colorCtx.fillStyle = `rgba(${bright},${bright},${bright},${alpha})`;
    if (horiz) {
      colorCtx.fillRect(x, y, len, 1);
    } else {
      colorCtx.fillRect(x, y, 1, len * 0.65);
    }

    const bVal = bright > 40 ? 112 : 76;
    bumpCtx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.32)`;
    if (horiz) {
      bumpCtx.fillRect(x, y, len, 1.2);
    } else {
      bumpCtx.fillRect(x, y, 1.2, len * 0.65);
    }
  }

  // Fine subtle micro-pitting for luxury uncoated black stock
  for (let i = 0; i < 18000; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const s = 1 + (rand() > 0.8 ? 1 : 0);
    const v = 5 + Math.floor(rand() * 14);
    colorCtx.fillStyle = `rgba(${v},${v},${v},0.18)`;
    colorCtx.fillRect(x, y, s, s);
  }
}

function paintTypographyAndPanels(
  colorCtx: CanvasRenderingContext2D,
  bumpCtx: CanvasRenderingContext2D,
  metalCtx: CanvasRenderingContext2D,
  roughCtx: CanvasRenderingContext2D,
  W: number,
  H: number,
  options: LabelBuildOptions
) {
  // UV cylinder front faces +Z; in CylinderGeometry UV u=0.5 is front (+Z) center
  const frontX = W * 0.5;
  const subEn = options.subtitleEn ?? 'EXTRA VIRGIN OLIVE OIL';
  const subFr = options.subtitleFr ?? "HUILE D'OLIVE VIERGE EXTRA";

  // Helper to paint foil/cream text across all four PBR maps simultaneously
  const drawTextAllMaps = (
    text: string,
    x: number,
    y: number,
    font: string,
    color: string,
    align: CanvasTextAlign = 'center',
    metalVal = 20,
    roughVal = 205,
    bumpVal = 155
  ) => {
    colorCtx.font = font;
    colorCtx.textAlign = align;
    colorCtx.textBaseline = 'middle';
    colorCtx.fillStyle = color;
    colorCtx.fillText(text, x, y);

    bumpCtx.font = font;
    bumpCtx.textAlign = align;
    bumpCtx.textBaseline = 'middle';
    bumpCtx.fillStyle = `rgb(${bumpVal},${bumpVal},${bumpVal})`;
    bumpCtx.fillText(text, x, y);

    metalCtx.font = font;
    metalCtx.textAlign = align;
    metalCtx.textBaseline = 'middle';
    metalCtx.fillStyle = `rgb(${metalVal},${metalVal},${metalVal})`;
    metalCtx.fillText(text, x, y);

    roughCtx.font = font;
    roughCtx.textAlign = align;
    roughCtx.textBaseline = 'middle';
    roughCtx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
    roughCtx.fillText(text, x, y);
  };

  // --- FRONT PANEL SUBTITLES & VOLUME (matching exact photo placement) ---
  drawTextAllMaps(
    subEn,
    frontX,
    H * 0.775,
    '500 26px "Plus Jakarta Sans", system-ui, sans-serif',
    '#d9c698',
    'center',
    180,
    92,
    180
  );
  drawTextAllMaps(
    subFr,
    frontX,
    H * 0.818,
    '400 22px "Plus Jakarta Sans", system-ui, sans-serif',
    '#c8b688',
    'center',
    160,
    105,
    170
  );
  drawTextAllMaps(
    options.volumeText,
    frontX,
    H * 0.922,
    '500 30px "Plus Jakarta Sans", system-ui, sans-serif',
    '#e3d8b8',
    'center',
    150,
    110,
    175
  );

  // Subtle top and bottom border hairline framing the front panel gently
  colorCtx.fillStyle = 'rgba(201,166,74,0.18)';
  colorCtx.fillRect(0, 12, W, 2);
  colorCtx.fillRect(0, H - 14, W, 2);

  // --- LEFT SIDE PANEL (around u = 0.24 - 0.34, matching visible left wrap in photo) ---
  const leftX = W * 0.22;
  colorCtx.save();
  drawTextAllMaps(
    'Olizia',
    leftX,
    H * 0.14,
    'italic 500 54px "Cormorant Garamond", Georgia, serif',
    '#e3d6b8',
    'left',
    190,
    80,
    195
  );

  // Small gold vertical accent ticks echoing the photo's left column
  const dotYs = [0.22, 0.43, 0.62];
  for (const dy of dotYs) {
    colorCtx.fillStyle = '#c9a64a';
    colorCtx.fillRect(leftX - 18, H * dy, 6, 20);
    metalCtx.fillStyle = '#f0f0f0';
    metalCtx.fillRect(leftX - 18, H * dy, 6, 20);
    roughCtx.fillStyle = '#404040';
    roughCtx.fillRect(leftX - 18, H * dy, 6, 20);
  }

  const leftLines = [
    { y: 0.23, text: 'Huile d’olive vierge extra' },
    { y: 0.27, text: 'issue de terroirs tunisiens' },
    { y: 0.31, text: 'sélectionnés pour leur' },
    { y: 0.35, text: 'caractère méditerranéen.' },
    { y: 0.44, text: 'Crafted for international' },
    { y: 0.48, text: 'tables, preserving the' },
    { y: 0.52, text: 'natural balance and golden' },
    { y: 0.56, text: 'clarity of fresh olives.' },
    { y: 0.63, text: 'Conserver à l’abri de la' },
    { y: 0.67, text: 'lumière et de la chaleur.' },
    { y: 0.71, text: 'Store in a cool, dark place.' },
  ];

  for (const line of leftLines) {
    drawTextAllMaps(
      line.text,
      leftX,
      H * line.y,
      '400 21px "Plus Jakarta Sans", system-ui, sans-serif',
      '#c8bfa6',
      'left',
      35,
      215,
      135
    );
  }

  drawTextAllMaps(
    'PREMIÈRE',
    leftX,
    H * 0.84,
    '500 24px "Plus Jakarta Sans", system-ui, sans-serif',
    '#dfd3b4',
    'left',
    90,
    145,
    155
  );
  drawTextAllMaps(
    'PRESSION',
    leftX,
    H * 0.878,
    '500 24px "Plus Jakarta Sans", system-ui, sans-serif',
    '#dfd3b4',
    'left',
    90,
    145,
    155
  );
  drawTextAllMaps(
    'À FROID',
    leftX,
    H * 0.916,
    '500 24px "Plus Jakarta Sans", system-ui, sans-serif',
    '#dfd3b4',
    'left',
    90,
    145,
    155
  );
  colorCtx.restore();

  // --- RIGHT SIDE PANEL (around u = 0.65 - 0.80, matching nutrition box & barcode panel in photo) ---
  const rightX = W * 0.665;
  const tableW = 285;
  const tableY = H * 0.19;
  const tableH = H * 0.34;

  drawTextAllMaps(
    'ORIGIN · TUNISIA',
    rightX + tableW * 0.5,
    H * 0.125,
    '500 20px "Plus Jakarta Sans", system-ui, sans-serif',
    '#c9a64a',
    'center',
    190,
    80,
    170
  );
  drawTextAllMaps(
    'INDICATIVE VALUES · 100 ML',
    rightX + tableW * 0.5,
    H * 0.16,
    '400 15px "Plus Jakarta Sans", system-ui, sans-serif',
    '#bdb49d',
    'center',
    25,
    220,
    130
  );

  // Table border box matching the crisp white-ruled nutritional box on the real bottle
  colorCtx.strokeStyle = 'rgba(233,225,205,0.68)';
  colorCtx.lineWidth = 2.5;
  colorCtx.strokeRect(rightX, tableY, tableW, tableH);

  drawTextAllMaps(
    'VALEURS NUTRITIONNELLES',
    rightX + 14,
    tableY + 26,
    '600 16px "Plus Jakarta Sans", system-ui, sans-serif',
    '#e9e1cd',
    'left',
    20,
    220,
    140
  );
  colorCtx.fillStyle = 'rgba(233,225,205,0.45)';
  colorCtx.fillRect(rightX, tableY + 46, tableW, 1.5);

  const rows: [string, string][] = [
    ['Energy / Énergie', 'Editable'],
    ['Fat / Lipides', '— g'],
    ['Saturated / Saturés', '— g'],
    ['Carbohydrate', '— g'],
    ['Sugars / Sucres', '— g'],
    ['Protein / Protéines', '— g'],
    ['Salt / Sel', '— g'],
  ];

  rows.forEach(([k, v], idx) => {
    const ry = tableY + 74 + idx * 38;
    drawTextAllMaps(
      k,
      rightX + 14,
      ry,
      '400 15px "Plus Jakarta Sans", system-ui, sans-serif',
      '#cbc2ab',
      'left',
      15,
      225,
      130
    );
    drawTextAllMaps(
      v,
      rightX + tableW - 14,
      ry,
      '500 15px "Plus Jakarta Sans", system-ui, sans-serif',
      '#e3d8be',
      'right',
      25,
      215,
      135
    );
    if (idx < rows.length - 1) {
      colorCtx.fillStyle = 'rgba(233,225,205,0.18)';
      colorCtx.fillRect(rightX + 10, ry + 19, tableW - 20, 1);
    }
  });

  // Lot / Batch & crisp white barcode rectangle matching the real bottle's bottom right
  const boxX = rightX + 35;
  const boxY = H * 0.68;
  const boxW = 215;
  const boxH = 195;
  colorCtx.fillStyle = '#ece6d8';
  colorCtx.fillRect(boxX, boxY, boxW, boxH);
  roughCtx.fillStyle = '#c8c8c8';
  roughCtx.fillRect(boxX, boxY, boxW, boxH);
  colorCtx.strokeStyle = 'rgba(23,23,20,0.25)';
  colorCtx.lineWidth = 2;
  colorCtx.strokeRect(boxX, boxY, boxW, boxH);

  colorCtx.fillStyle = '#1b1a12';
  colorCtx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
  colorCtx.textAlign = 'center';
  colorCtx.fillText('LOT / HARVEST', boxX + boxW / 2, boxY + 26);
  colorCtx.font = '400 13px "Plus Jakarta Sans", system-ui, sans-serif';
  colorCtx.fillText('Config. per batch', boxX + boxW / 2, boxY + 48);

  // Subtle decorative GS1 barcode block placeholder (unverified prefix labeled clean)
  const barX = boxX + 20;
  const barY = boxY + 74;
  const barH = 82;
  const rand = mulberry32(619001);
  colorCtx.fillStyle = '#171714';
  let cx = barX;
  while (cx < boxX + boxW - 22) {
    const bw = rand() > 0.62 ? 4 : 2;
    colorCtx.fillRect(cx, barY, bw, barH);
    cx += bw + (rand() > 0.55 ? 3 : 2);
  }
  colorCtx.font = '500 14px monospace';
  colorCtx.fillText('6 190000 000000', boxX + boxW / 2, boxY + 178);

  // --- REAR PANEL (u = 0.0 / 1.0 seam centered gracefully on back) ---
  const drawRearBrand = (centerX: number) => {
    drawTextAllMaps(
      'OLIZIA',
      centerX,
      H * 0.36,
      '500 58px "Cormorant Garamond", Georgia, serif',
      '#c9a64a',
      'center',
      220,
      70,
      200
    );
    drawTextAllMaps(
      'THE GOLD OF THE MEDITERRANEAN',
      centerX,
      H * 0.43,
      '500 18px "Plus Jakarta Sans", system-ui, sans-serif',
      '#d9c89d',
      'center',
      150,
      110,
      155
    );
    colorCtx.fillStyle = 'rgba(201,166,74,0.45)';
    colorCtx.fillRect(centerX - 60, H * 0.48, 120, 1.5);
    drawTextAllMaps(
      'Bottled for International Distribution',
      centerX,
      H * 0.54,
      '400 20px "Cormorant Garamond", Georgia, serif',
      '#cfc6ae',
      'center',
      30,
      210,
      135
    );
    drawTextAllMaps(
      'Tunisia · Export Specification',
      centerX,
      H * 0.59,
      '400 17px "Plus Jakarta Sans", system-ui, sans-serif',
      '#a89f87',
      'center',
      20,
      220,
      130
    );
    drawTextAllMaps(
      'olizia.com',
      centerX,
      H * 0.86,
      '500 20px "Plus Jakarta Sans", system-ui, sans-serif',
      '#c9a64a',
      'center',
      170,
      95,
      165
    );
  };
  drawRearBrand(0);
  drawRearBrand(W);
}

// Crisp fallback gold droplet monogram painted immediately before photo finishes decoding
function paintFallbackEmblem(
  colorCtx: CanvasRenderingContext2D,
  bumpCtx: CanvasRenderingContext2D,
  metalCtx: CanvasRenderingContext2D,
  roughCtx: CanvasRenderingContext2D,
  W: number,
  H: number
) {
  const cx = W * 0.5;
  const cy = H * 0.36;

  const paintOn = (
    ctx: CanvasRenderingContext2D,
    fill: string,
    stroke: string
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = stroke;
    ctx.fillStyle = fill;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer droplet
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(0, -175);
    ctx.bezierCurveTo(60, -110, 128, -32, 128, 36);
    ctx.arc(0, 36, 128, 0, Math.PI, false);
    ctx.bezierCurveTo(-128, -32, -60, -110, 0, -175);
    ctx.stroke();

    // Inner O ring
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(0, 32, 76, 0, Math.PI * 2);
    ctx.stroke();

    // Diagonal olive leaf slashing bottom-left to top-right
    ctx.beginPath();
    ctx.moveTo(-66, 126);
    ctx.bezierCurveTo(-30, 15, 18, -35, 76, -86);
    ctx.bezierCurveTo(58, -10, 16, 62, -66, 126);
    ctx.closePath();
    ctx.fill();

    // Script Olizia placeholder
    ctx.font = 'italic 500 132px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Olizia', 0, 260);
    ctx.restore();
  };

  const goldGrad = colorCtx.createLinearGradient(cx - 120, cy - 160, cx + 120, cy + 280);
  goldGrad.addColorStop(0, '#e3c36e');
  goldGrad.addColorStop(0.45, '#c9a64a');
  goldGrad.addColorStop(1, '#9b7b2f');
  paintOn(colorCtx, goldGrad as unknown as string, goldGrad as unknown as string);
  paintOn(bumpCtx, '#f0f0f0', '#f0f0f0');
  paintOn(metalCtx, '#f5f5f5', '#f5f5f5');
  paintOn(roughCtx, '#3a3a3a', '#3a3a3a');
}

/**
 * Extracts the authentic 3D-lit embossed gold droplet monogram and italic
 * "Olizia" script directly from the real uploaded bottle photograph, preserving
 * its genuine beveled gold reflections and shadows on deep velvety black paper.
 */
function compositeBottlePhotoLogo(
  img: HTMLImageElement,
  colorCtx: CanvasRenderingContext2D,
  bumpCtx: CanvasRenderingContext2D,
  metalCtx: CanvasRenderingContext2D,
  roughCtx: CanvasRenderingContext2D,
  W: number,
  H: number
) {
  const srcW = img.naturalWidth;
  const srcH = img.naturalHeight;
  const off = document.createElement('canvas');
  off.width = srcW;
  off.height = srcH;
  const octx = off.getContext('2d');
  if (!octx) return;

  octx.drawImage(img, 0, 0);

  // Crop region enclosing only the center embossed gold droplet & "Olizia" script
  const rx0 = Math.floor(srcW * 0.375);
  const rx1 = Math.ceil(srcW * 0.625);
  const ry0 = Math.floor(srcH * 0.415);
  const ry1 = Math.ceil(srcH * 0.688);
  const cropW = rx1 - rx0;
  const cropH = ry1 - ry0;
  const srcData = octx.getImageData(rx0, ry0, cropW, cropH).data;

  // Tightly scan actual warm metallic gold pixels inside the crop region
  let minX = cropW, maxX = 0, minY = cropH, maxY = 0;
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const i = (y * cropW + x) * 4;
      const r = srcData[i];
      const g = srcData[i + 1];
      const b = srcData[i + 2];
      const warmth = Math.min(r, g) - b;
      if (warmth > 28 && r > 90) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) return;

  const pad = 4;
  minX = Math.max(0, minX - pad);
  maxX = Math.min(cropW - 1, maxX + pad);
  minY = Math.max(0, minY - pad);
  maxY = Math.min(cropH - 1, maxY + pad);

  const logoW = maxX - minX + 1;
  const logoH = maxY - minY + 1;
  const logoAspect = logoW / logoH;

  // Place proudly centered on the front panel right above EXTRA VIRGIN OLIVE OIL
  const targetH = Math.round(H * 0.615);
  const targetW = Math.round(targetH * logoAspect);
  const dstX0 = Math.round(W * 0.5 - targetW * 0.5);
  const dstY0 = Math.round(H * 0.102);

  const cImg = colorCtx.getImageData(dstX0, dstY0, targetW, targetH);
  const bImg = bumpCtx.getImageData(dstX0, dstY0, targetW, targetH);
  const mImg = metalCtx.getImageData(dstX0, dstY0, targetW, targetH);
  const rImg = roughCtx.getImageData(dstX0, dstY0, targetW, targetH);

  // Bilinear sample helper so the cropped photo logo stays razor-sharp at 2K resolution
  const sample = (fx: number, fy: number) => {
    const x0 = Math.min(cropW - 1, Math.max(0, Math.floor(fx)));
    const y0 = Math.min(cropH - 1, Math.max(0, Math.floor(fy)));
    const x1 = Math.min(cropW - 1, x0 + 1);
    const y1 = Math.min(cropH - 1, y0 + 1);
    const tx = fx - x0;
    const ty = fy - y0;
    const i00 = (y0 * cropW + x0) * 4;
    const i10 = (y0 * cropW + x1) * 4;
    const i01 = (y1 * cropW + x0) * 4;
    const i11 = (y1 * cropW + x1) * 4;
    const r =
      (srcData[i00] * (1 - tx) + srcData[i10] * tx) * (1 - ty) +
      (srcData[i01] * (1 - tx) + srcData[i11] * tx) * ty;
    const g =
      (srcData[i00 + 1] * (1 - tx) + srcData[i10 + 1] * tx) * (1 - ty) +
      (srcData[i01 + 1] * (1 - tx) + srcData[i11 + 1] * tx) * ty;
    const b =
      (srcData[i00 + 2] * (1 - tx) + srcData[i10 + 2] * tx) * (1 - ty) +
      (srcData[i01 + 2] * (1 - tx) + srcData[i11 + 2] * tx) * ty;
    return [r, g, b];
  };

  for (let dy = 0; dy < targetH; dy++) {
    const sy = minY + (dy / targetH) * (logoH - 1);
    for (let dx = 0; dx < targetW; dx++) {
      const sx = minX + (dx / targetW) * (logoW - 1);
      const [r, g, b] = sample(sx, sy);

      // Clean gold-chroma mask isolates embossed gold flawlessly over deep black paper
      const warmth = Math.min(r, g) - b;
      const lum = r * 0.299 + g * 0.587 + b * 0.114;
      const wMask = THREE.MathUtils.clamp((warmth - 18) / 30, 0, 1);
      const lMask = THREE.MathUtils.clamp((lum - 42) / 56, 0, 1);
      const raw = wMask * lMask;
      const mask = raw * raw * (3 - 2 * raw);
      if (mask <= 0.015) continue;

      // Preserve genuine real-photo gold bevels, shadows, and brushed specular sheen
      const boost = 1.06;
      const gR = Math.min(255, Math.round(r * boost));
      const gG = Math.min(255, Math.round(g * boost));
      const gB = Math.min(255, Math.round(b * 0.96));

      const di = (dy * targetW + dx) * 4;
      cImg.data[di] = Math.round(cImg.data[di] * (1 - mask) + gR * mask);
      cImg.data[di + 1] = Math.round(cImg.data[di + 1] * (1 - mask) + gG * mask);
      cImg.data[di + 2] = Math.round(cImg.data[di + 2] * (1 - mask) + gB * mask);
      cImg.data[di + 3] = 255;

      // Realistic sculpted relief height driven by actual photo brightness
      const emboss = Math.round(92 + mask * (95 + (lum / 255) * 68));
      bImg.data[di] = Math.max(bImg.data[di], Math.min(255, emboss));
      bImg.data[di + 1] = bImg.data[di];
      bImg.data[di + 2] = bImg.data[di];

      // High metallic gold foil (0.96) vs ultra-matte black paper (0.008)
      const metal = Math.round(mask * 246 + (1 - mask) * mImg.data[di]);
      mImg.data[di] = metal;
      mImg.data[di + 1] = metal;
      mImg.data[di + 2] = metal;

      // Satin brushed gold roughness (~0.20) vs deep velvety matte paper (~0.97)
      const rough = Math.round(mask * 52 + (1 - mask) * rImg.data[di]);
      rImg.data[di] = rough;
      rImg.data[di + 1] = rough;
      rImg.data[di + 2] = rough;
    }
  }

  colorCtx.putImageData(cImg, dstX0, dstY0);
  bumpCtx.putImageData(bImg, dstX0, dstY0);
  metalCtx.putImageData(mImg, dstX0, dstY0);
  roughCtx.putImageData(rImg, dstX0, dstY0);
}

export function createOliziaLabelTextures(
  options: LabelBuildOptions
): BottleLabelTextureSet {
  const W = 2048;
  const H = 1024;

  const colorCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const metalCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  [colorCanvas, bumpCanvas, metalCanvas, roughCanvas].forEach((c) => {
    c.width = W;
    c.height = H;
  });

  const colorCtx = colorCanvas.getContext('2d')!;
  const bumpCtx = bumpCanvas.getContext('2d')!;
  const metalCtx = metalCanvas.getContext('2d')!;
  const roughCtx = roughCanvas.getContext('2d')!;

  // Initial synchronous render (deep black cotton paper + side panels + fallback emblem)
  paintCottonPaperBase(colorCtx, bumpCtx, metalCtx, roughCtx, W, H);
  paintTypographyAndPanels(colorCtx, bumpCtx, metalCtx, roughCtx, W, H, options);
  paintFallbackEmblem(colorCtx, bumpCtx, metalCtx, roughCtx, W, H);

  const maxAniso = options.maxAnisotropy ?? 8;

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAniso;
  colorMap.wrapS = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAniso;
  bumpMap.wrapS = THREE.RepeatWrapping;

  const metalnessMap = new THREE.CanvasTexture(metalCanvas);
  metalnessMap.colorSpace = THREE.NoColorSpace;
  metalnessMap.anisotropy = maxAniso;
  metalnessMap.wrapS = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAniso;
  roughnessMap.wrapS = THREE.RepeatWrapping;

  // Restore exact real embossed gold droplet emblem & script directly from the bottle photograph!
  let disposed = false;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (disposed) return;
    paintCottonPaperBase(colorCtx, bumpCtx, metalCtx, roughCtx, W, H);
    paintTypographyAndPanels(colorCtx, bumpCtx, metalCtx, roughCtx, W, H, options);
    compositeBottlePhotoLogo(img, colorCtx, bumpCtx, metalCtx, roughCtx, W, H);

    colorMap.needsUpdate = true;
    bumpMap.needsUpdate = true;
    metalnessMap.needsUpdate = true;
    roughnessMap.needsUpdate = true;
    options.onLoaded?.();
  };
  img.src = OLIZIA_BOTTLE_PHOTO;

  return {
    colorMap,
    bumpMap,
    metalnessMap,
    roughnessMap,
    dispose: () => {
      disposed = true;
      colorMap.dispose();
      bumpMap.dispose();
      metalnessMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates vertical knurling bump map for the rolled olive-green metallic screw cap
 * matching the top rim texture visible in the real OLIZIA bottle photograph.
 */
export function createCapKnurlBumpMap(): THREE.CanvasTexture {
  const W = 512;
  const H = 256;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, W, H);

  // Top knurled band
  for (let x = 0; x < W; x += 6) {
    ctx.fillStyle = '#e5e5e5';
    ctx.fillRect(x, 12, 3, 56);
    ctx.fillStyle = '#303030';
    ctx.fillRect(x + 3, 12, 2, 56);
  }

  // Horizontal rolled thread ribs
  const ribs = [82, 118, 166, 208];
  for (const ry of ribs) {
    const grad = ctx.createLinearGradient(0, ry - 10, 0, ry + 10);
    grad.addColorStop(0, '#383838');
    grad.addColorStop(0.5, '#f0f0f0');
    grad.addColorStop(1, '#2d2d2d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, ry - 10, W, 20);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Generates dark Mediterranean slate stone texture for the grounding pedestal
 */
export function createSlatePedestalTexture(): {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
} {
  const S = 512;
  const cCanvas = document.createElement('canvas');
  const rCanvas = document.createElement('canvas');
  cCanvas.width = rCanvas.width = S;
  cCanvas.height = rCanvas.height = S;
  const cCtx = cCanvas.getContext('2d')!;
  const rCtx = rCanvas.getContext('2d')!;

  cCtx.fillStyle = '#1b1d19';
  cCtx.fillRect(0, 0, S, S);
  rCtx.fillStyle = '#bdbdbd';
  rCtx.fillRect(0, 0, S, S);

  const rand = mulberry32(42911);
  for (let i = 0; i < 6000; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const w = 6 + rand() * 32;
    const h = 2 + rand() * 8;
    const v = 22 + Math.floor(rand() * 20);
    cCtx.fillStyle = `rgba(${v},${v + 2},${v - 1},0.16)`;
    cCtx.fillRect(x, y, w, h);

    const rv = 140 + Math.floor(rand() * 85);
    rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.22)`;
    rCtx.fillRect(x, y, w, h);
  }

  const colorMap = new THREE.CanvasTexture(cCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(3, 3);

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 3);

  return {
    colorMap,
    roughnessMap,
    dispose: () => {
      colorMap.dispose();
      roughnessMap.dispose();
    },
  };
}
