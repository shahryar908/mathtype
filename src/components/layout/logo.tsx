import { cn } from '@/lib/utils';

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex select-none items-center gap-2', className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="ms-logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6366f1" />
            <stop offset="0.5" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#c026d3" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="url(#ms-logo-gradient)" />
        <text
          x="32"
          y="45"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="38"
          fontWeight="600"
          fill="#ffffff"
          textAnchor="middle"
        >
          &#8721;
        </text>
      </svg>
      {!compact && (
        <span className="text-lg font-semibold tracking-tight">
          Math<span className="text-primary">Studio</span>
        </span>
      )}
    </span>
  );
}
