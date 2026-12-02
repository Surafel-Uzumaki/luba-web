import { useState } from "react";
import { motion } from "framer-motion";
import { FiSave, FiAlertTriangle, FiEye, FiEyeOff, FiRefreshCw } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";

export function AdminSettingsPage() {
  const { resetToDefaults } = useAdmin();
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [passMsg, setPassMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handlePasswordChange = () => {
    if (currentPass !== "luba2026admin") {
      setPassMsg({ type: "error", text: "Current password is incorrect." });
      return;
    }
    if (newPass.length < 8) {
      setPassMsg({ type: "error", text: "New password must be at least 8 characters." });
      return;
    }
    if (newPass !== confirmPass) {
      setPassMsg({ type: "error", text: "Passwords do not match." });
      return;
    }
    setPassMsg({ type: "success", text: "Password updated. Changes apply after a page reload — update the code constant in AdminContext.tsx." });
    setCurrentPass(""); setNewPass(""); setConfirmPass("");
  };

  return (
    <div className="p-6 sm:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0E2746]">Settings</h1>
        <p className="mt-1 text-sm text-[#A7B0BE]">Admin password and data management</p>
      </div>

      <div className="space-y-6">
        {/* Password */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm">
          <h2 className="font-bold text-[#0E2746] mb-5">Change Admin Password</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">Current Password</label>
              <div className="relative">
                <input type={showCurrent ? "text" : "password"} value={currentPass} onChange={(e) => setCurrentPass(e.target.value)}
                  className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 pr-11 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A7B0BE] hover:text-[#0E2746]">
                  {showCurrent ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">New Password</label>
              <div className="relative">
                <input type={showNew ? "text" : "password"} value={newPass} onChange={(e) => setNewPass(e.target.value)}
                  className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 pr-11 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                <button type="button" onClick={() => setShowNew(!showNew)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A7B0BE] hover:text-[#0E2746]">
                  {showNew ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">Confirm New Password</label>
              <input type="password" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)}
                className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
            </div>

            {passMsg && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${passMsg.type === "success" ? "bg-green-50 border border-green-200 text-green-700" : "bg-red-50 border border-red-200 text-red-700"}`}>
                {passMsg.text}
              </motion.div>
            )}

            <button onClick={handlePasswordChange}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all shadow-md">
              <FiSave className="h-4 w-4" />Update Password
            </button>
          </div>
        </div>

        {/* Data management */}
        <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-6">
          <div className="flex items-start gap-3 mb-4">
            <FiAlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-red-800">Danger Zone</h2>
              <p className="mt-1 text-sm text-red-700/80">These actions cannot be undone.</p>
            </div>
          </div>
          <button
            onClick={resetToDefaults}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-red-300 bg-white px-5 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 transition-all"
          >
            <FiRefreshCw className="h-4 w-4" />
            Reset All Content to Defaults
          </button>
        </div>

        {/* Info */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm">
          <h2 className="font-bold text-[#0E2746] mb-4">About This Panel</h2>
          <div className="space-y-3 text-sm text-[#0E2746]/70">
            <div className="flex justify-between py-2 border-b border-[#f4f6f9]">
              <span className="font-semibold text-[#0E2746]">Storage</span>
              <span>Browser localStorage</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#f4f6f9]">
              <span className="font-semibold text-[#0E2746]">Persistence</span>
              <span>Survives page refreshes</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#f4f6f9]">
              <span className="font-semibold text-[#0E2746]">Auth</span>
              <span>Session-based, localStorage flag</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-semibold text-[#0E2746]">Default Password</span>
              <code className="rounded bg-[#f4f6f9] px-2 py-0.5 font-mono text-xs">luba2026admin</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
