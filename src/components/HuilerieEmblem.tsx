export const HUILERIE_JEMAI_LOGO = '/assets/huilerie_jemai_hd.png';

interface HuilerieEmblemProps {
  className?: string;
  size?: number;
}

/**
 * Renders the high-resolution transparent lossless PNG extracted directly from
 * the authentic Huilerie Jemai (معصرة الجماعي) crest — zero white halo, zero
 * boxy background, crisp gold & emerald foil directly on dark obsidian surfaces.
 */
export function HuilerieEmblem({ className = '', size = 360 }: HuilerieEmblemProps) {
  return (
    <img
      src={HUILERIE_JEMAI_LOGO}
      alt="Logo officiel معصرة الجماعي — Huilerie Jemai"
      width={979}
      height={1145}
      referrerPolicy="no-referrer"
      className={`block max-w-full h-auto select-none drop-shadow-[0_16px_36px_rgba(0,0,0,0.55)] ${className}`}
      style={{ width: `${size}px` }}
    />
  );
}
