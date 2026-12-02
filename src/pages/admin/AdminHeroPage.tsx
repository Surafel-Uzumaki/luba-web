import { useState } from "react";
import { motion } from "framer-motion";
import { FiSave, FiEye } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";

export function AdminHeroPage() {
  const { data, updateHeroStatement, updateSite } = useAdmin();
  const [statement, setStatement] = useState<string>(data.heroStatement);
  const [headline, setHeadline] = useState<string>("Technology that works for the people running it.");
  const [subLede, setSubLede] = useState<string>(
    "From virtual education and floor software to offensive security and creative media — every division of Luba Technologies Group is built to give clients ownership, not dependency."
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateHeroStatement(statement);
    updateSite({ statement });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };
  return (
    <div className="p-6 sm:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0E2746]">Hero Section</h1>
        <p className="mt-1 text-sm text-[#A7B0BE]">Edit the homepage hero headline and statement text.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-5"
      >
        {/* Live preview */}
        <div className="rounded-2xl border-2 border-[#0E2746] bg-[#0E2746] p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-dot-matrix opacity-10 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A7B0BE] mb-4">
              <FiEye className="h-3.5 w-3.5" />
              Live Preview
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">{headline}</h1>
            <p className="mt-3 text-sm text-[#A7B0BE] leading-relaxed">{statement}</p>
            <p className="mt-2 text-xs text-[#A7B0BE]/70 leading-relaxed">{subLede}</p>
          </div>
        </div>

        {/* Edit fields */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-2">
              Main Headline
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full rounded-xl border border-[#A7B0BE] bg-white px-4 py-3 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] focus:ring-1 focus:ring-[#0E2746]/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-2">
              Statement (Subtitle)
            </label>
            <textarea
              rows={3}
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              className="w-full rounded-xl border border-[#A7B0BE] bg-white px-4 py-3 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-2">
              Sub Description
            </label>
            <textarea
              rows={4}
              value={subLede}
              onChange={(e) => setSubLede(e.target.value)}
              className="w-full rounded-xl border border-[#A7B0BE] bg-white px-4 py-3 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none"
            />
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-6 py-3 text-sm font-bold text-white hover:bg-[#0E2746]/90 hover:-translate-y-0.5 transition-all shadow-md"
            >
              <FiSave className="h-4 w-4" />
              Save Changes
            </button>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm font-semibold text-green-600"
              >
                ✓ Saved
              </motion.span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
