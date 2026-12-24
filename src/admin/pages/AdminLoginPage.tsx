import { useState } from "react";
import { useNavigate } from "react-router";
import { FiArrowRight, FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import { LubaLogo } from "@/components/ui/LubaLogo";
import { paths } from "@/config/routePaths";
import { cn } from "@/lib/classNames";

export function AdminLoginPage() {
  const { login } = useAdmin();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setError("");
    const ok = await login(password);
    setPending(false);
    if (ok) navigate(paths.admin, { replace: true });
    else {
      setError("Incorrect password.");
      setPassword("");
    }
  };

  return (
    <div className="admin-root flex min-h-screen">
      {/* Left decorative panel */}
      <div className="admin-sidebar relative hidden w-[380px] shrink-0 overflow-hidden lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-[0.07]" />
        <div className="relative z-10 flex flex-1 flex-col justify-between p-10">
          <LubaLogo theme="dark" size="md" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Content Admin
            </p>
            <p className="mt-3 max-w-xs text-2xl font-semibold leading-snug tracking-tight text-white">
              Manage every section of the public website from one place.
            </p>
          </div>
          <p className="text-xs text-white/25">
            Luba Technologies Group · {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* Right sign-in panel */}
      <div className="flex flex-1 items-center justify-center bg-[#f0f2f5] p-6">
        <div className="w-full max-w-sm">
          {/* Logo for mobile */}
          <div className="mb-10 flex justify-center lg:hidden">
            <LubaLogo theme="light" size="md" />
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200/80">
            <h1 className="text-lg font-semibold tracking-tight text-slate-900">
              Sign in to Admin
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your admin password to continue.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Password
                </span>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className={cn(
                      "w-full rounded-lg border bg-slate-50 py-2.5 pl-10 pr-11 text-sm text-slate-900",
                      "placeholder-slate-400 transition-colors",
                      "focus:border-[#0E2746]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E2746]/10",
                      error ? "border-red-300" : "border-slate-200 hover:border-slate-300",
                    )}
                    placeholder="Enter password"
                    required
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                  >
                    {show ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
              </label>

              <button
                type="submit"
                disabled={pending || !password}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E2746] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#122F52] active:bg-[#0a1f38] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    Sign in
                    <FiArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            <a href="/" className="transition-colors hover:text-slate-600">
              ← Back to website
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
