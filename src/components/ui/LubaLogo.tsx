import { cn } from "@/lib/cn";

interface LubaLogoProps {
  className?: string;
  theme?: "light" | "dark";
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function LubaLogo({
  className,
  theme = "light",
  showText = true,
  size = "md",
}: LubaLogoProps) {
  const iconSizes = { sm: "h-8 w-8", md: "h-11 w-11", lg: "h-14 w-14" };
  const wordmarkSizes = { sm: "text-lg", md: "text-xl", lg: "text-3xl" };
  const subSizes = { sm: "text-[0.62rem]", md: "text-[0.70rem]", lg: "text-[0.82rem]" };

  const isDark = theme === "dark";

  // Strict polarity — no mixing silver+white in one logo
  const bgFill    = isDark ? "#0E2746" : "#FFFFFF";
  const markFill  = isDark ? "#E8ECF2" : "#0E2746";
  const wordColor = isDark ? "#E8ECF2" : "#0E2746";
  const subColor  = isDark ? "#A7B0BE" : "#0E2746";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Brand mark — exact two-path L symbol from brand kit */}
      <div className={cn("relative flex shrink-0 items-center justify-center", iconSizes[size])}>
        <svg
          viewBox="0 0 250 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full transition-transform duration-200 ease-out hover:scale-[1.04]"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="250" height="200" rx="30" fill={bgFill} />
          <g transform="translate(5, 7) scale(1.0)">
            <path fill={markFill} d="M15 182 L129 11 L150 46 L81 150 L144 145 C130 164 115 181 101 182 Z" />
            <path fill={markFill} d="M162 66 L235 182 L188 182 L151 123 L125 123 Z" />
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col justify-center gap-[3px]">
          {/* Wordmark: "Luba" bold + "TECHNOLOGIES GROUP" spaced */}
          <div className="flex items-baseline gap-[6px] leading-none">
            <span
              className={cn("font-sans font-bold tracking-tight leading-none", wordmarkSizes[size])}
              style={{ color: wordColor }}
            >
              Luba
            </span>
            <span
              className={cn("font-sans font-bold uppercase leading-none tracking-[0.18em]", subSizes[size])}
              style={{ color: subColor }}
            >
              TECHNOLOGIES GROUP
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
