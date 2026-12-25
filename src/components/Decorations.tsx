import type { SpiceLevel } from '../data/menu';

export function LeafDecoration({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M54 10C34 10 15 20 10 44C10 48 12 52 16 54C40 49 54 30 54 10Z"
        fill="var(--color-leaf)"
      />
      <path
        d="M54 10C38 22 25 36 14 52"
        stroke="var(--color-ivory)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M36 22C34 26 30 30 25 32"
        stroke="var(--color-ivory)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M44 30C39 34 34 37 28 38"
        stroke="var(--color-ivory)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M14 52L7 57"
        stroke="var(--color-leaf-dark)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChilliDecoration({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 13C14 8 18 5 22 6"
        stroke="var(--color-teal)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M12 14C15 11 20 13 22 18C26 27 33 32 41 36C34 40 21 37 13 26C9 20 9 16 12 14Z"
        fill="var(--color-persimmon)"
      />
      <path
        d="M16 17C19 23 24 29 31 33"
        stroke="var(--color-marigold)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function TandoorStamp({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-marigold text-teal shadow-lg flex items-center justify-center border-2 border-teal ${className}`}
      aria-label="Fresh from the tandoor"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full stamp-spin" aria-hidden="true">
        <defs>
          <path
            id="tandoorCirclePath"
            d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
          />
        </defs>
        <text
          fill="var(--color-teal)"
          fontSize="8.1"
          fontWeight="800"
          letterSpacing="0.8"
          style={{ fontFamily: '"Bricolage Grotesque", sans-serif', textTransform: 'uppercase' }}
        >
          <textPath href="#tandoorCirclePath" startOffset="0%" textLength="276">
            FRESH FROM THE TANDOOR • EMBER &amp; OAK •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-persimmon text-ivory flex items-center justify-center shadow-inner">
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5C12 2.5 7 7.4 7 12.2C7 15.2 9.2 17.8 12 18.2C14.8 17.8 17 15.2 17 12.2C17 7.4 12 2.5 12 2.5ZM12 16C10.5 15.7 9.5 14.3 9.5 12.6C9.5 10.7 11 8.8 12 7.5C13 8.8 14.5 10.7 14.5 12.6C14.5 14.3 13.5 15.7 12 16Z" />
          </svg>
        </div>
        <span className="mt-0.5 sm:mt-1 text-[7.5px] sm:text-[8.5px] font-bold uppercase tracking-wider text-teal leading-none">
          Wood Fire
        </span>
      </div>
    </div>
  );
}

export function DietMark({ isVeg }: { isVeg: boolean }) {
  const strokeColor = isVeg ? 'var(--color-veg)' : 'var(--color-persimmon)';
  const label = isVeg ? 'Vegetarian' : 'Non-Vegetarian';
  return (
    <span
      className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] border shrink-0 bg-ivory"
      style={{ borderColor: strokeColor }}
      title={label}
      aria-label={label}
    >
      <span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: strokeColor }}
        aria-hidden="true"
      />
    </span>
  );
}

export function SpiceIndicator({ level }: { level: SpiceLevel }) {
  const count = level === 'hot' ? 3 : level === 'medium' ? 2 : 1;
  const label = level === 'hot' ? 'Hot' : level === 'medium' ? 'Medium' : 'Mild';
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-medium text-ink/70"
      aria-label={`Spice level: ${label}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <svg
            key={n}
            viewBox="0 0 24 24"
            className="w-3 h-3"
            fill={n <= count ? 'var(--color-persimmon)' : 'var(--color-wheat)'}
          >
            <path d="M12 2.5C12 2.5 6.5 8 6.5 13C6.5 16.2 9 19 12 19C15 19 17.5 16.2 17.5 13C17.5 8 12 2.5 12 2.5Z" />
          </svg>
        ))}
      </span>
      <span className="sr-only sm:not-sr-only">{label}</span>
    </span>
  );
}
