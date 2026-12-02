import { useState } from "react";
import { motion } from "framer-motion";
import { FiSave, FiGlobe, FiMail, FiPhone, FiInstagram } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";
import type { MutableSite } from "@/contexts/AdminContext";

export function AdminSitePage() {
  const { data, updateSite } = useAdmin();
  const [form, setForm] = useState<MutableSite>({ ...data.site });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSite(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const field = (label: string, key: keyof MutableSite, icon: React.ReactNode, type = "text") => (
    <div>
      <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-2 flex items-center gap-1.5">
        {icon}{label}
      </label>
      <input
        type={type}
        value={String(form[key])}
        onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
        className="w-full rounded-xl border border-[#A7B0BE] bg-white px-4 py-3 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] focus:ring-1 focus:ring-[#0E2746]/20 transition-all"
      />
    </div>
  );

  return (
    <div className="p-6 sm:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0E2746]">Site Information</h1>
        <p className="mt-1 text-sm text-[#A7B0BE]">Edit the core company details used across the site.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-[#A7B0BE] bg-white p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="grid sm:grid-cols-2 gap-6">
          {field("Company Name",   "name",           <FiGlobe className="h-3.5 w-3.5" />)}
          {field("Short Name",     "shortName",      <FiGlobe className="h-3.5 w-3.5" />)}
          {field("Product Name",   "productName",    <FiGlobe className="h-3.5 w-3.5" />)}
          {field("Website URL",    "url",            <FiGlobe className="h-3.5 w-3.5" />, "url")}
          {field("Domain Label",   "domainLabel",    <FiGlobe className="h-3.5 w-3.5" />)}
          {field("Email",          "email",          <FiMail className="h-3.5 w-3.5" />, "email")}
          {field("Instagram URL",  "instagram",      <FiInstagram className="h-3.5 w-3.5" />, "url")}
          {field("Instagram Handle","instagramHandle",<FiInstagram className="h-3.5 w-3.5" />)}
        </div>

        {/* Phone display */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-2 flex items-center gap-1.5">
            <FiPhone className="h-3.5 w-3.5" />Phone Display
          </label>
          <input
            type="text"
            value={form.phoneDisplay}
            onChange={(e) => setForm((p) => ({ ...p, phoneDisplay: e.target.value }))}
            className="w-full rounded-xl border border-[#A7B0BE] bg-white px-4 py-3 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all"
          />
        </div>

        {/* Statement */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-2">
            Company Statement
          </label>
          <textarea
            rows={3}
            value={form.statement}
            onChange={(e) => setForm((p) => ({ ...p, statement: e.target.value }))}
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
              exit={{ opacity: 0 }}
              className="text-sm font-semibold text-green-600"
            >
              ✓ Saved successfully
            </motion.span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
