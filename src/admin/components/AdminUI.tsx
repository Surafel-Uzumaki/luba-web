import { useEffect, useState, type ReactNode } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import { cn } from "@/lib/classNames";

/* ── Shared admin primitives ────────────────────────────────────────────────
   Every admin page is assembled from these atoms so spacing, typography,
   focus states, and controls are identical across the panel.

   Design language:
     bg-white cards on a slate-50 / #f0f2f5 canvas
     border-slate-200 dividers
     text-slate-900 primary, text-slate-500 secondary, text-slate-400 muted
     accent: #0E2746 (navy) — only for interactive states and primary buttons
   ─────────────────────────────────────────────────────────────────────────── */

// ── Page shell ────────────────────────────────────────────────────────────

export function AdminPage({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-full bg-[#f0f2f5]">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-8 sm:px-8">
        {/* Page header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-[1.35rem] font-semibold leading-tight tracking-tight text-slate-900">
              {title}
            </h1>
            {description && (
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            )}
          </div>
          {actions && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
          )}
        </div>

        <div className="space-y-5">{children}</div>
      </div>
    </div>
  );
}

// ── Card panel ────────────────────────────────────────────────────────────

export function Panel({
  title,
  description,
  action,
  children,
  tone = "default",
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl bg-white shadow-sm ring-1",
        tone === "danger" ? "ring-red-200" : "ring-slate-200/80",
      )}
    >
      {(title || action) && (
        <div
          className={cn(
            "flex flex-col gap-2 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between",
            tone === "danger" ? "border-red-100 bg-red-50/60" : "border-slate-100 bg-slate-50/80",
          )}
        >
          <div className="min-w-0">
            {title && (
              <h2
                className={cn(
                  "text-[0.9rem] font-semibold leading-snug",
                  tone === "danger" ? "text-red-800" : "text-slate-800",
                )}
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-0.5 truncate text-xs text-slate-400">{description}</p>
            )}
          </div>
          {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
        </div>
      )}
      <div className="px-5 py-5">{children}</div>
    </section>
  );
}

// ── Form primitives ───────────────────────────────────────────────────────

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-semibold text-slate-600">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs leading-relaxed text-slate-400">{hint}</span>}
    </label>
  );
}

const inputBase =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[#0E2746]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E2746]/10 hover:border-slate-300";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputBase, props.className)} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(inputBase, "resize-y leading-relaxed", props.className)}
    />
  );
}

// ── Buttons ───────────────────────────────────────────────────────────────

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0E2746] text-white shadow-sm hover:bg-[#122F52] active:bg-[#0a1f38] disabled:hover:bg-[#0E2746]",
  secondary:
    "border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100",
  ghost:
    "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  danger:
    "border border-red-200 bg-white text-red-700 shadow-sm hover:bg-red-50 hover:border-red-300 active:bg-red-100",
};

export function AdminButton({
  variant = "primary",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

export function IconButton({
  label,
  tone = "default",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  tone?: "default" | "danger";
}) {
  return (
    <button
      {...props}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
        tone === "danger"
          ? "text-slate-400 hover:bg-red-50 hover:text-red-600"
          : "text-slate-400 hover:bg-slate-100 hover:text-slate-700",
        className,
      )}
    >
      {children}
    </button>
  );
}

// ── Status / metadata ─────────────────────────────────────────────────────

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "live" | "soon";
}) {
  const toneClass =
    tone === "live"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : tone === "soon"
        ? "border-amber-200 bg-amber-50 text-amber-700"
        : "border-slate-200 bg-slate-50 text-slate-500";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide",
        toneClass,
      )}
    >
      {children}
    </span>
  );
}

export function SaveState({ saved }: { saved: boolean }) {
  if (!saved) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
        <FiCheck className="h-3 w-3" />
      </span>
      Saved
    </span>
  );
}

export function StatusPill({
  active,
  onToggle,
}: {
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!active}
      onClick={onToggle}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
        active
          ? "border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-300"
          : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300",
      )}
    >
      <span
        className={cn(
          "relative inline-block h-3.5 w-6 rounded-full transition-colors",
          active ? "bg-amber-300" : "bg-emerald-400",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white shadow-sm transition-all duration-200",
            active ? "left-1" : "left-3",
          )}
        />
      </span>
      {active ? "Coming soon" : "Live"}
    </button>
  );
}

// ── Two-step confirm ──────────────────────────────────────────────────────

export function ConfirmButton({
  onConfirm,
  children,
  tone = "danger",
}: {
  onConfirm: () => void;
  children: ReactNode;
  tone?: ButtonVariant;
}) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const disarm = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-confirm-button]")) setArmed(false);
    };
    window.addEventListener("click", disarm);
    return () => window.removeEventListener("click", disarm);
  }, [armed]);

  if (!armed) {
    return (
      <AdminButton variant={tone} onClick={() => setArmed(true)}>
        {children}
      </AdminButton>
    );
  }

  return (
    <span data-confirm-button className="inline-flex items-center gap-2">
      <AdminButton variant={tone} onClick={onConfirm}>
        Confirm
      </AdminButton>
      <IconButton label="Cancel" onClick={() => setArmed(false)}>
        <FiX className="h-4 w-4" />
      </IconButton>
    </span>
  );
}
