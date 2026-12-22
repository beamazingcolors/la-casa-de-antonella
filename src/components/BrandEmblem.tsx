interface BrandEmblemProps {
  variant?: 'wordmark' | 'badge';
  light?: boolean;
  className?: string;
}

/**
 * Sello editorial unificado fiel a la tipografía oficial de @lacasadeantonellamx:
 * serif clásico (Cormorant Garamond) + sans-serif limpia en mayúsculas espaciadas.
 */
export function BrandEmblem({
  variant = 'wordmark',
  light = false,
  className = '',
}: BrandEmblemProps) {
  const fillColor = light ? '#FAF7F2' : '#5D4D41';
  const subColor = light ? 'rgba(250, 247, 242, 0.82)' : '#7C6C60';
  const accentColor = light ? '#E8D2C8' : '#B66D50';

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex h-20 w-20 flex-col items-center justify-center bg-[#5D4D41] text-[#FAF7F2] shadow-sm ${className}`}
        aria-label="La Casa de Antonella y Eventos Antonella"
      >
        <BotanicalMark className="mb-1 h-3.5 w-6" color="#FAF7F2" />
        <span className="font-editorial text-[6.5px] tracking-[0.2em] opacity-90">
          LA CASA DE
        </span>
        <span className="font-editorial text-[10.5px] leading-tight tracking-[0.14em]">
          ANTONELLA
        </span>
        <span className="mt-0.5 text-[4.5px] uppercase tracking-[0.2em] opacity-80">
          Talleres y Eventos
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <BotanicalMark className="mb-0.5 h-3 w-5" color={fillColor} />
      <div
        className="flex items-baseline gap-1 font-editorial leading-none tracking-[0.16em]"
        style={{ color: fillColor }}
      >
        <span className="text-[8.5px] font-normal opacity-85">LA</span>
        <span className="text-[12.5px] font-medium sm:text-[13.5px]">CASA</span>
        <span className="text-[8.5px] font-normal opacity-85">DE</span>
      </div>
      <span
        className="font-editorial text-[17px] font-normal leading-none tracking-[0.16em] sm:text-[19px]"
        style={{ color: fillColor }}
      >
        ANTONELLA
      </span>
      <span
        className="mt-1 text-[6.5px] font-medium uppercase tracking-[0.22em] sm:text-[7px]"
        style={{ color: subColor }}
      >
        Talleres <span style={{ color: accentColor }}>|</span> Eventos Antonella
      </span>
    </div>
  );
}

export function BotanicalMark({
  className = 'h-4 w-7',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 12.2C21.3 6.2 13.8 3.2 9.4 5.8C6.3 7.7 8.8 13.8 16.8 14.3C19.8 14.5 22.6 13.6 24 12.2Z"
        fill={color}
        fillOpacity="0.92"
      />
      <path
        d="M24 12.2C26.7 6.2 34.2 3.2 38.6 5.8C41.7 7.7 39.2 13.8 31.2 14.3C28.2 14.5 25.4 13.6 24 12.2Z"
        fill={color}
        fillOpacity="0.92"
      />
      <path
        d="M24 14.5C20.9 18.8 14.1 21.8 10.7 19.3C8.3 17.5 11.2 13.7 18 14C20.7 14.1 22.8 14.1 24 14.5Z"
        fill={color}
        fillOpacity="0.72"
      />
      <path
        d="M24 14.5C27.1 18.8 33.9 21.8 37.3 19.3C39.7 17.5 36.8 13.7 30 14C27.3 14.1 25.2 14.1 24 14.5Z"
        fill={color}
        fillOpacity="0.72"
      />
      <circle cx="24" cy="13.2" r="1.7" fill={color} />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
