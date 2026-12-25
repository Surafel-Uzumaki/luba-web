import type { ReactNode } from "react";
import { cn } from "@/lib/classNames";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  lede?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  icon?: ReactNode;
  theme?: "light" | "dark";
};

export function SectionHeading({
  kicker,
  title,
  lede,
  as = "h2",
  align = "left",
  icon,
  theme = "light",
}: SectionHeadingProps) {
  const Title = as;
  const isDark = theme === "dark";

  return (
    <div className={cn("w-full max-w-4xl", align === "center" && "mx-auto text-center")}>
      {/* Kicker pill — 1px border, tight tracking, no decorative flanking lines */}
      {kicker && (
        <div
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-[5px] rounded-full",
            "text-[0.68rem] font-bold tracking-[0.20em] uppercase",
            "border select-none mb-5",
            isDark
              ? "bg-[#0E2746] text-[#E8ECF2] border-[#A7B0BE]/50"
              : "bg-white/55 text-[#0E2746] border-[#A7B0BE]"
          )}
        >
          {icon}
          <span>{kicker}</span>
        </div>
      )}

      {/* Title — tight leading, Poppins semibold */}
      <Title
        className={cn(
          "font-sans font-semibold tracking-tight leading-[1.06]",
          "text-[1.75rem] leading-tight sm:text-4xl sm:text-5xl lg:text-6xl",
          isDark ? "text-[#E8ECF2]" : "text-[#0E2746]"
        )}
      >
        {title}
      </Title>

      {/* Lede — relaxed, slightly muted */}
      {lede && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg sm:text-xl leading-relaxed font-normal max-w-3xl",
            isDark ? "text-[#A7B0BE]" : "text-[#0E2746]/75"
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
