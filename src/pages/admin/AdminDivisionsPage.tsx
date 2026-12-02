import { useState } from "react";
import { motion } from "framer-motion";
import { FiSave, FiEdit2, FiX } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";
import type { Division } from "@/data/services";

export function AdminDivisionsPage() {
  const { data, updateDivisions } = useAdmin();
  const [divisions, setDivisions] = useState<Division[]>([...data.divisions]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Division>>({});
  const [saved, setSaved] = useState(false);

  const startEdit = (d: Division) => {
    setForm({ name: d.name, tagline: d.tagline, ctaLabel: d.ctaLabel });
    setEditing(d.key);
  };

  const saveEdit = (key: string) => {
    const updated = divisions.map((d) => d.key === key ? { ...d, ...form } : d);
    setDivisions(updated);
    updateDivisions(updated);
    setEditing(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const divisionColors: Record<string, string> = {
    "luba-learn":    "border-blue-200 bg-blue-50",
    "luba-software": "border-green-200 bg-green-50",
    "luba-cyber":    "border-red-200 bg-red-50",
    "luba-media":    "border-purple-200 bg-purple-50",
  };

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0E2746]">Divisions</h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">Edit division names, taglines, and CTA labels</p>
        </div>
        {saved && <span className="text-sm font-semibold text-green-600">✓ Saved</span>}
      </div>

      <div className="space-y-5">
        {divisions.map((div) => (
          <motion.div
            key={div.key}
            layout
            className={`rounded-2xl border-2 ${divisionColors[div.key] ?? "border-[#A7B0BE] bg-white"} overflow-hidden`}
          >
            {editing === div.key ? (
              <div className="p-6 bg-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0E2746]/50">{div.key}</span>
                  <button onClick={() => setEditing(null)} className="p-1.5 rounded-lg hover:bg-[#f4f6f9] text-[#A7B0BE] hover:text-[#0E2746]">
                    <FiX className="h-4 w-4" />
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">Division Name</label>
                  <input type="text" value={form.name ?? ""} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">Tagline</label>
                  <textarea rows={2} value={form.tagline ?? ""} onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                    className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">CTA Button Label</label>
                  <input type="text" value={form.ctaLabel ?? ""} onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
                    className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                </div>
                <button onClick={() => saveEdit(div.key)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all shadow-md">
                  <FiSave className="h-4 w-4" />Save Changes
                </button>
              </div>
            ) : (
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#0E2746]/50 mb-1">{div.key}</div>
                  <h3 className="text-lg font-bold text-[#0E2746]">{div.name}</h3>
                  <p className="mt-2 text-sm text-[#0E2746]/65 leading-relaxed max-w-lg">{div.tagline}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#A7B0BE] bg-white/80 px-3 py-1 text-xs font-semibold text-[#0E2746]">
                    CTA: {div.ctaLabel}
                  </div>
                </div>
                <button onClick={() => startEdit(div)}
                  className="shrink-0 p-2.5 rounded-xl hover:bg-white/80 text-[#A7B0BE] hover:text-[#0E2746] transition-colors border border-transparent hover:border-[#A7B0BE]">
                  <FiEdit2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
