import { cn } from "@/lib/classNames";

interface LubaLogoProps {
  className?: string;
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function LubaLogo({ className, theme = "light", size = "md" }: LubaLogoProps) {
  const isDark = theme === "dark";

  /* ── size scale ──────────────────────────────────────── */
  const markH   = { sm: 40,     md: 56,       lg: 72      }[size];
  const luba    = { sm: "1.3rem", md: "1.9rem", lg: "2.5rem" }[size];
  const tagSize = { sm: "0.6rem", md: "0.72rem", lg: "0.88rem" }[size];
  const tagLS   = { sm: "0.18em", md: "0.2em", lg: "0.22em" }[size];
  const gap     = { sm: "gap-2.5", md: "gap-3", lg: "gap-4" }[size];

  /* ── colours ─────────────────────────────────────────── */
  const markFill = isDark ? "#E8ECF2" : "#0E2746";
  const wordCol  = isDark ? "#FFFFFF" : "#0E2746";
  const tagCol   = isDark ? "rgba(167,176,190,0.9)" : "rgba(14,39,70,0.5)";

  return (
    <div className={cn("inline-flex items-center select-none", gap, className)}>

      {/* ── Geometric mark ───────────────────────────────── */}
      {/* Exact two-path mark from the brand SVG files in /public */}
      <svg
        viewBox="15 11 220 171"
        height={markH}
        style={{ width: "auto", display: "block", flexShrink: 0 }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path fill={markFill} d="M15 182 L129 11 L150 46 L81 150 L144 145 C130 164 115 181 101 182 Z" />
        <path fill={markFill} d="M162 66 L235 182 L188 182 L151 123 L125 123 Z" />
      </svg>

      {/* ── Wordmark ─────────────────────────────────────── */}
      <div className="flex flex-col justify-center leading-none" style={{ gap: "3px" }}>
        {/* "Luba" */}
        <span
          className="font-sans font-bold tracking-tight leading-none"
          style={{ fontSize: luba, color: wordCol }}
        >
          Luba
        </span>
        {/* "TECHNOLOGIES GROUP" */}
        <span
          className="font-sans font-medium uppercase leading-none whitespace-nowrap"
          style={{ fontSize: tagSize, letterSpacing: tagLS, color: tagCol }}
        >
          Technologies Group
        </span>
      </div>

    </div>
  );
}
