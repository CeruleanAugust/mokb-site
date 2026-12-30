interface MokbLogoProps {
  variant?: 'blue' | 'white';
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Vector recreation of the МОКБ horizontal emblem:
 * Geometric bold М + circular ring containing an 8-pointed Belarusian ornament rosette (as О) + КБ
 */
export function MokbLogo({
  variant = 'blue',
  showSubtitle = false,
  className = '',
}: MokbLogoProps) {
  const color = variant === 'white' ? '#FFFFFF' : '#0068C9';
  const subtitleColor = variant === 'white' ? 'text-white/80' : 'text-slate-500';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="132"
        height="48"
        viewBox="0 0 180 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="МОКБ"
        className="h-9 w-auto shrink-0 sm:h-10"
      >
        {/* Letter М */}
        <path
          d="M4 52V12H15.5L24.5 31.5L33.5 12H45V52H36V28.5L27.5 46.5H21.5L13 28.5V52H4Z"
          fill={color}
        />

        {/* Central circular badge replacing О with 8-pointed Belarusian ornament rosette */}
        <g transform="translate(76, 32)">
          <circle cx="0" cy="0" r="24.5" stroke={color} strokeWidth="4.2" fill="none" />
          {/* 4 cardinal diamond petals */}
          <path d="M0 -19.5L4.5 -9L0 -2.5L-4.5 -9Z" fill={color} />
          <path d="M0 19.5L4.5 9L0 2.5L-4.5 9Z" fill={color} />
          <path d="M19.5 0L9 4.5L2.5 0L9 -4.5Z" fill={color} />
          <path d="M-19.5 0L-9 4.5L-2.5 0L-9 -4.5Z" fill={color} />
          {/* 4 diagonal diamond petals */}
          <g transform="rotate(45)">
            <path d="M0 -18.5L4 -8.8L0 -3L-4 -8.8Z" fill={color} />
            <path d="M0 18.5L4 8.8L0 3L-4 8.8Z" fill={color} />
            <path d="M18.5 0L8.8 4L3 0L8.8 -4Z" fill={color} />
            <path d="M-18.5 0L-8.8 4L-3 0L-8.8 -4Z" fill={color} />
          </g>
          {/* Small inner core diamond */}
          <rect x="-2.4" y="-2.4" width="4.8" height="4.8" transform="rotate(45)" fill={color} />
        </g>

        {/* Letter К */}
        <path
          d="M108 52V12H117.5V29L131.5 12H143L126.5 31L143.5 52H131.5L117.5 34V52H108Z"
          fill={color}
        />

        {/* Letter Б */}
        <path
          d="M148 52V12H175V20.5H157.5V28H167.5C174.2 28 178.5 31.8 178.5 39.5V40.5C178.5 48.2 174.2 52 167.5 52H148ZM157.5 36.2V43.8H165.6C168 43.8 169.3 42.5 169.3 40C169.3 37.5 168 36.2 165.6 36.2H157.5Z"
          fill={color}
        />
      </svg>

      {showSubtitle && (
        <div className="hidden border-l border-current/15 pl-3 sm:block">
          <div className={`text-[11px] font-semibold uppercase tracking-wider leading-tight ${variant === 'white' ? 'text-white' : 'text-slate-800'}`}>
            Минская областная
          </div>
          <div className={`text-[11px] leading-tight ${subtitleColor}`}>
            клиническая больница
          </div>
        </div>
      )}
    </div>
  );
}
