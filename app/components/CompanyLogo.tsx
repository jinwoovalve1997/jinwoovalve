const ACCENT = "#8A5A5A";

function JWMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect x="1" y="1" width="46" height="46" stroke={ACCENT} strokeWidth="2" />
      <rect
        x="5"
        y="5"
        width="38"
        height="38"
        stroke={ACCENT}
        strokeWidth="1"
        opacity="0.4"
      />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fill={ACCENT}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="17"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        JW
      </text>
    </svg>
  );
}

export function CompanyLogo({
  variant = "light",
  compact = false,
}: {
  variant?: "light" | "dark";
  compact?: boolean;
}) {
  const isDark = variant === "dark";
  const primary = isDark ? "#F8F8F8" : "#1F2937";
  const muted = isDark ? "#9CA3AF" : "#6B7280";
  const sinceColor = isDark ? "#D1D5DB" : ACCENT;

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex shrink-0 items-center justify-center bg-white ${
          compact ? "h-10 w-10" : "h-12 w-12"
        } ${isDark ? "border border-gray-600" : ""}`}
      >
        <JWMonogram className={compact ? "h-9 w-9" : "h-11 w-11"} />
      </div>
      <div className="min-w-0 leading-snug">
        <div
          className="text-[10px] font-bold uppercase tracking-[0.22em]"
          style={{ color: ACCENT }}
        >
          JW
        </div>
        <div
          className={`truncate font-bold tracking-tight ${
            compact ? "text-sm" : "text-[15px] sm:text-base"
          }`}
          style={{ color: primary }}
        >
          진우밸브상사
        </div>
        <div
          className={`truncate font-medium uppercase tracking-wide ${
            compact ? "hidden min-[400px]:block text-[9px]" : "text-[10px] sm:text-[11px]"
          }`}
          style={{ color: muted }}
        >
          Jinwoo Valve Trading Co.
        </div>
        <div
          className="text-[10px] font-semibold sm:text-[11px]"
          style={{ color: sinceColor }}
        >
          Since 1997
        </div>
      </div>
    </div>
  );
}
