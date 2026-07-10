interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({ size = 32, showWordmark = true, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div
        className="flex shrink-0 items-center justify-center rounded-xl bg-accent/15 border border-accent/20"
        style={{ width: size, height: size }}
      >
        <svg
          width={size * 0.55}
          height={size * 0.55}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 21C10 21 12 24 16 24C20 24 22 22 22 19C22 14 10 16 10 11C10 8 13 6 16 6C20 6 22 9 22 9"
            stroke="#60a5fa"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {showWordmark && (
        <span className="text-lg font-bold tracking-tight text-white">SlakS</span>
      )}
    </div>
  );
}
