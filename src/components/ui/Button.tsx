import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { cn } from "@/lib/classNames";

type Variant = "primary" | "secondary" | "outline" | "white" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#0E2746] text-[#FFFFFF] border border-[#0E2746] " +
    "hover:bg-[#0E2746]/90 hover:border-[#0E2746]/90 hover:shadow-lg hover:-translate-y-0.5 " +
    "active:translate-y-px active:scale-[0.99] shadow-md transition-shadow",
  secondary:
    "bg-white/55 text-[#0E2746] border border-[#A7B0BE] " +
    "hover:border-[#0E2746] hover:bg-white/70 hover:shadow-md hover:-translate-y-0.5 " +
    "active:translate-y-px active:scale-[0.99] shadow-sm transition-shadow",
  outline:
    "bg-transparent text-[#0E2746] border border-[#0E2746] " +
    "hover:bg-[#0E2746] hover:text-[#FFFFFF] hover:shadow-md " +
    "active:translate-y-px active:scale-[0.99]",
  white:
    "bg-[#FFFFFF] text-[#0E2746] border border-[#E8ECF2] " +
    "hover:bg-[#E8ECF2] hover:border-[#A7B0BE] hover:shadow-md " +
    "active:translate-y-px active:scale-[0.99] shadow-sm",
  ghost:
    "bg-transparent text-[#0E2746] border border-transparent " +
    "hover:bg-white/55 hover:border-[#A7B0BE] " +
    "active:translate-y-px",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  to?: string;
  size?: "sm" | "md" | "lg" | "xl";
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  to,
  type = "button",
  ...rest
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs  rounded-md  gap-1.5 font-semibold",
    md: "px-5   py-2.5 text-sm  rounded-lg  gap-2   font-semibold",
    lg: "px-7   py-3   text-sm  rounded-lg  gap-2.5 font-semibold",
    xl: "px-8   py-3.5 text-base rounded-xl gap-3   font-bold",
  };

  const base = cn(
    "inline-flex items-center justify-center tracking-tight",
    "transition-all duration-150 ease-out",
    "select-none cursor-pointer",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2746]",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizeClasses[size],
    className,
  );

  if (to) {
    return <Link to={to} className={base}>{children}</Link>;
  }

  return (
    <motion.button
      type={type}
      className={base}
      whileTap={{ scale: 0.97 }}
      {...(rest as object)}
    >
      {children}
    </motion.button>
  );
}
