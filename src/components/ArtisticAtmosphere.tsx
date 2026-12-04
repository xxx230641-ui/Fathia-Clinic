import React from 'react';

interface FourPetalMotifProps {
  className?: string;
}

/**
 * Geometric 4-petal flower motif faithfully echoing the official emblem
 * positioned above the letter "I" in the FATHIA CLINIC logo.
 */
export function FourPetalMotif({ className = 'w-6 h-6' }: FourPetalMotifProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M30.5 30.5C22 28 11 19 10 9.5C19.5 10.5 28.5 21.5 30.5 30.5Z"
        fill="currentColor"
      />
      <path
        d="M33.5 30.5C35.5 21.5 44.5 10.5 54 9.5C53 19 42 28 33.5 30.5Z"
        fill="currentColor"
      />
      <path
        d="M30.5 33.5C28.5 42.5 19.5 53.5 10 54.5C11 45 22 36 30.5 33.5Z"
        fill="currentColor"
      />
      <path
        d="M33.5 33.5C42 36 53 45 54 54.5C44.5 53.5 35.5 42.5 33.5 33.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface SectionBackdropProps {
  variant?: 'light' | 'silk' | 'dark';
}

/**
 * Artistic decorative SVG ribbons, soft organic botanical silhouettes,
 * and subtle architectural hairline arcs so no section is ever plain or flat.
 */
export function SectionBackdrop({ variant = 'light' }: SectionBackdropProps) {
  const strokeColor =
    variant === 'dark' ? 'rgba(255, 255, 255, 0.09)' : 'rgba(131, 101, 163, 0.14)';
  const goldStroke =
    variant === 'dark' ? 'rgba(198, 169, 108, 0.18)' : 'rgba(198, 169, 108, 0.22)';
  const motifColor =
    variant === 'dark' ? 'text-white/[0.06]' : 'text-[#8365A3]/[0.08]';
  const motifAccent =
    variant === 'dark' ? 'text-[#C6A96C]/[0.11]' : 'text-[#C6A96C]/[0.16]';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Flowing architectural curve */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M-80 560C220 430 460 660 790 480C1080 320 1260 120 1520 190"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M-60 610C260 490 500 700 840 520C1120 370 1290 190 1520 245"
          stroke={goldStroke}
          strokeWidth="0.9"
          strokeDasharray="6 8"
        />
        <circle
          cx="1260"
          cy="140"
          r="240"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <circle
          cx="160"
          cy="590"
          r="190"
          stroke={strokeColor}
          strokeWidth="1"
        />
      </svg>

      {/* Organic floating 4-petal silhouettes */}
      <div className={`animate-petal-slow absolute -top-10 end-10 ${motifColor}`}>
        <FourPetalMotif className="h-52 w-52 md:h-72 md:w-72" />
      </div>
      <div className={`animate-petal-reverse absolute bottom-8 start-8 ${motifAccent}`}>
        <FourPetalMotif className="h-32 w-32 md:h-44 md:w-44" />
      </div>
    </div>
  );
}
