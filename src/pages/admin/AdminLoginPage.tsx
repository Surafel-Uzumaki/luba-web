import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { FiLock, FiEye, FiEyeOff, FiArrowRight, FiShield } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";
import { LubaLogo } from "@/components/ui/LubaLogo";
import { paths } from "@/config/routePaths";

export function AdminLoginPage() {
  const { login } = useAdmin();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 600));
    const ok = login(password);
    setLoading(false);
    if (ok) {
      navigate(paths.admin);
    } else {
      setError("Incorrect password. Try again.");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-[#0E2746] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-dot-matrix opacity-10 pointer-events-none" />
      <div className="absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <LubaLogo theme="dark" size="lg" />
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md p-8 sm:p-10 shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-white">
              <FiShield className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Admin Panel</h1>
              <p className="text-xs text-[#A7B0BE]">Luba Technologies Group</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#A7B0BE] mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A7B0BE]">
                  <FiLock className="h-4 w-4" />
                </div>
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-white/20 bg-white/10 pl-11 pr-12 py-3.5 text-sm text-white placeholder-[#A7B0BE]/60 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all"
                  required
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A7B0BE] hover:text-white transition-colors"
                >
                  {show ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-300"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0E2746] hover:bg-[#E8ECF2] disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
            >
              {loading ? (
                <div className="h-4 w-4 rounded-full border-2 border-[#0E2746]/30 border-t-[#0E2746] animate-spin" />
              ) : (
                <>
                  <span>Enter Admin Panel</span>
                  <FiArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#A7B0BE]/60">
            Default password:{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[#A7B0BE]">
              luba2026admin
            </code>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#A7B0BE]/50">
          <a href="/" className="hover:text-[#A7B0BE] transition-colors">← Back to website</a>
        </p>
      </motion.div>
    </div>
  );
}
