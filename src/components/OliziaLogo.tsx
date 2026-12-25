import { useEffect, useRef } from 'react';

/** Official uploaded high-resolution OLIZIA logo asset */
export const OLIZIA_LOGO_ASSET =
  '/assets/aistudio/Gemini_Generated_Image_02e34dce6f02d6fb_adb50b30.png';

interface OliziaLogoProps {
  /** 'full' = droplet emblem + Olizia script, 'emblem' = droplet icon only, 'horizontal' = emblem beside script wordmark */
  variant?: 'full' | 'emblem' | 'horizontal';
  /** 'gold' = luminous brushed gold foil (best on dark surfaces), 'original' = exact olive-green & gold logo colors (best on light surfaces) */
  tone?: 'gold' | 'original';
  className?: string;
  height?: number;
}

interface ProcessedLogoCache {
  fullOriginal: HTMLCanvasElement;
  fullGold: HTMLCanvasElement;
  emblemOriginal: HTMLCanvasElement;
  emblemGold: HTMLCanvasElement;
}

let cachedLogos: ProcessedLogoCache | null = null;
let loadPromise: Promise<ProcessedLogoCache | null> | null = null;

function processOfficialLogo(): Promise<ProcessedLogoCache | null> {
  if (cachedLogos) return Promise.resolve(cachedLogos);
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const ctx = off.getContext('2d');
      if (!ctx) return resolve(null);
      ctx.drawImage(img, 0, 0);
      const src = ctx.getImageData(0, 0, w, h).data;

      // Clean alpha-aware crop helper preserving exact transparent PNG edges
      const buildCrop = (
        y0p: number,
        y1p: number,
        goldFoil: boolean
      ): HTMLCanvasElement => {
        const y0 = Math.floor(h * y0p);
        const y1 = Math.floor(h * y1p);
        let minX = w, maxX = 0, minY = y1, maxY = y0;

        for (let y = y0; y < y1; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const r = src[i], g = src[i + 1], b = src[i + 2], a = src[i + 3];
            // Prefer native alpha when present; fall back gracefully for opaque white PNGs
            const isInk = a > 32 && (a < 250 || 255 - Math.min(r, g, b) > 24);
            if (isInk) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        const pad = 6;
        minX = Math.max(0, minX - pad);
        maxX = Math.min(w - 1, maxX + pad);
        minY = Math.max(0, minY - pad);
        maxY = Math.min(h - 1, maxY + pad);

        const cw = Math.max(1, maxX - minX + 1);
        const ch = Math.max(1, maxY - minY + 1);
        const out = document.createElement('canvas');
        out.width = cw;
        out.height = ch;
        const octx = out.getContext('2d')!;
        const imgData = octx.createImageData(cw, ch);

        for (let y = 0; y < ch; y++) {
          const vNorm = y / ch;
          for (let x = 0; x < cw; x++) {
            const si = ((minY + y) * w + (minX + x)) * 4;
            const r = src[si], g = src[si + 1], b = src[si + 2];
            const aIn = src[si + 3] / 255;

            if (aIn <= 0.02) continue;

            const di = (y * cw + x) * 4;
            if (goldFoil) {
              // Subtle brushed luxury gold gradient matching the embossed bottle seal
              // Preserve brighter gold outline vs richer antique olive-gold interior tone
              const warmth = Math.max(0, r - b);
              const isOutline = warmth > 55 && r > 145;
              const sheen = 0.92 + Math.sin(vNorm * Math.PI * 1.4) * 0.14;
              if (isOutline) {
                imgData.data[di] = Math.min(255, Math.round(234 * sheen));
                imgData.data[di + 1] = Math.min(255, Math.round(198 * sheen));
                imgData.data[di + 2] = Math.min(255, Math.round(106 * sheen));
              } else {
                imgData.data[di] = Math.min(255, Math.round(202 * sheen));
                imgData.data[di + 1] = Math.min(255, Math.round(166 * sheen));
                imgData.data[di + 2] = Math.min(255, Math.round(76 * sheen));
              }
            } else {
              // Exact original official logo colors (deep olive fill + gold outline)
              imgData.data[di] = r;
              imgData.data[di + 1] = g;
              imgData.data[di + 2] = b;
            }
            imgData.data[di + 3] = Math.round(aIn * 255);
          }
        }
        octx.putImageData(imgData, 0, 0);
        return out;
      };

      // Exact measured gap in official 1024x1024 RGBA PNG: emblem ends at ~662px (0.646), wordmark starts at ~692px (0.675)
      cachedLogos = {
        fullOriginal: buildCrop(0.18, 0.83, false),
        fullGold: buildCrop(0.18, 0.83, true),
        emblemOriginal: buildCrop(0.18, 0.658, false),
        emblemGold: buildCrop(0.18, 0.658, true),
      };
      resolve(cachedLogos);
    };
    img.onerror = () => resolve(null);
    img.src = OLIZIA_LOGO_ASSET;
  });

  return loadPromise;
}

export function OliziaLogo({
  variant = 'horizontal',
  tone = 'gold',
  className = '',
  height = 36,
}: OliziaLogoProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let active = true;
    processOfficialLogo().then((cache) => {
      if (!active || !canvasRef.current || !cache) return;
      const src =
        variant === 'full'
          ? tone === 'gold'
            ? cache.fullGold
            : cache.fullOriginal
          : tone === 'gold'
          ? cache.emblemGold
          : cache.emblemOriginal;

      const c = canvasRef.current;
      const ratio = src.width / src.height;
      c.width = src.width;
      c.height = src.height;
      c.style.width = `${Math.round(height * ratio)}px`;
      c.style.height = `${height}px`;
      const ctx = c.getContext('2d');
      ctx?.clearRect(0, 0, c.width, c.height);
      ctx?.drawImage(src, 0, 0);
    });
    return () => {
      active = false;
    };
  }, [variant, tone, height]);

  if (variant === 'horizontal') {
    return (
      <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block shrink-0"
          style={{ height: `${height}px`, width: `${Math.round(height * 0.78)}px` }}
        />
        <span
          className={`font-script leading-none whitespace-nowrap shrink-0 ${
            tone === 'gold' ? 'text-[#F3EBDD]' : 'text-[#211F08]'
          }`}
          style={{ fontSize: `${Math.round(height * 1.18)}px`, transform: 'translateY(1px)' }}
        >
          Olizia
        </span>
      </span>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="OLIZIA Official Brand Logo"
      className={`block shrink-0 ${className}`}
      style={{
        height: `${height}px`,
        width: `${Math.round(height * (variant === 'full' ? 0.88 : 0.78))}px`,
      }}
    />
  );
}
