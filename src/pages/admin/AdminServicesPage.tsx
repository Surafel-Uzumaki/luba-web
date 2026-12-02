import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX, FiCheck } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";
import type { Service } from "@/data/services";

const EMPTY: Service = {
  id: "",
  title: "",
  summary: "",
  detail: "",
  division: "",
  divisionKey: "",
  comingSoon: true,
};

export function AdminServicesPage() {
  const { data, updateServices } = useAdmin();
  const [services, setServices] = useState([...data.services]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Service>(EMPTY);
  const [isNew, setIsNew] = useState(false);
  const [saved, setSaved] = useState(false);

  const startEdit = (s: Service) => {
    setForm({ ...s });
    setEditing(s.id);
    setIsNew(false);
  };

  const startNew = () => {
    setForm({ ...EMPTY, id: `service-${Date.now()}` });
    setEditing("__new__");
    setIsNew(true);
  };

  const cancelEdit = () => {
    setEditing(null);
    setIsNew(false);
  };

  const saveEdit = () => {
    const updated = isNew
      ? [...services, form]
      : services.map((s) => (s.id === form.id ? form : s));
    setServices(updated);
    updateServices(updated);
    setEditing(null);
    setIsNew(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const deleteService = (id: string) => {
    if (!confirm("Delete this service?")) return;
    const updated = services.filter((s) => s.id !== id);
    setServices(updated);
    updateServices(updated);
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0E2746]">Services</h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">{services.length} service{services.length !== 1 ? "s" : ""} total</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm font-semibold text-green-600">✓ Saved</span>}
          <button
            onClick={startNew}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all shadow-md"
          >
            <FiPlus className="h-4 w-4" />
            Add Service
          </button>
        </div>
      </div>

      {/* New service form */}
      <AnimatePresence>
        {editing === "__new__" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 rounded-2xl border-2 border-[#0E2746] bg-white p-6 shadow-lg"
          >
            <h2 className="font-bold text-[#0E2746] mb-5">New Service</h2>
            <ServiceForm form={form} setForm={setForm} />
            <div className="mt-5 flex gap-3">
              <button onClick={saveEdit} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all">
                <FiSave className="h-4 w-4" />Save
              </button>
              <button onClick={cancelEdit} className="inline-flex items-center gap-2 rounded-xl border border-[#A7B0BE] px-5 py-2.5 text-sm font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
                <FiX className="h-4 w-4" />Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services list */}
      <div className="space-y-4">
        {services.map((service) => (
          <motion.div
            key={service.id}
            layout
            className="rounded-2xl border border-[#A7B0BE] bg-white shadow-sm overflow-hidden"
          >
            {editing === service.id ? (
              <div className="p-6">
                <ServiceForm form={form} setForm={setForm} />
                <div className="mt-5 flex gap-3">
                  <button onClick={saveEdit} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all">
                    <FiSave className="h-4 w-4" />Save
                  </button>
                  <button onClick={cancelEdit} className="inline-flex items-center gap-2 rounded-xl border border-[#A7B0BE] px-5 py-2.5 text-sm font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
                    <FiX className="h-4 w-4" />Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-[#0E2746]">{service.title}</span>
                    <span className="rounded-full border border-[#A7B0BE] px-2 py-0.5 text-xs text-[#A7B0BE]">{service.division}</span>
                    {service.comingSoon && (
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-xs text-amber-700 font-semibold">Coming Soon</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#0E2746]/65 line-clamp-2">{service.summary}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(service)} className="p-2 rounded-lg hover:bg-[#f4f6f9] text-[#A7B0BE] hover:text-[#0E2746] transition-colors">
                    <FiEdit2 className="h-4 w-4" />
                  </button>
                  <button onClick={() => deleteService(service.id)} className="p-2 rounded-lg hover:bg-red-50 text-[#A7B0BE] hover:text-red-600 transition-colors">
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ServiceForm({ form, setForm }: { form: Service; setForm: (f: Service) => void }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {(["title", "summary", "division", "divisionKey"] as const).map((key) => (
        <div key={key}>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">
            {key.replace(/([A-Z])/g, " $1")}
          </label>
          <input
            type="text"
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all"
          />
        </div>
      ))}
      <div className="sm:col-span-2">
        <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">Detail</label>
        <textarea
          rows={3}
          value={form.detail}
          onChange={(e) => setForm({ ...form, detail: e.target.value })}
          className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setForm({ ...form, comingSoon: !form.comingSoon })}
          className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold border transition-all ${
            form.comingSoon
              ? "bg-amber-50 border-amber-300 text-amber-700"
              : "bg-green-50 border-green-300 text-green-700"
          }`}
        >
          <FiCheck className="h-3.5 w-3.5" />
          {form.comingSoon ? "Coming Soon" : "Live"}
        </button>
      </div>
    </div>
  );
}
