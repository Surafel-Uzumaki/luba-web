import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";
import type { ProjectKind } from "@/data/projects";

const EMPTY: ProjectKind = { id: "", index: "", title: "", summary: "", detail: "" };

export function AdminProjectsPage() {
  const { data, updateProjects } = useAdmin();
  const [projects, setProjects] = useState([...data.projects]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectKind>(EMPTY);
  const [isNew, setIsNew] = useState(false);
  const [saved, setSaved] = useState(false);

  const startEdit = (p: ProjectKind) => { setForm({ ...p }); setEditing(p.id); setIsNew(false); };
  const startNew  = () => { setForm({ ...EMPTY, id: `project-${Date.now()}`, index: String(projects.length + 1).padStart(2, "0") }); setEditing("__new__"); setIsNew(true); };
  const cancel    = () => { setEditing(null); setIsNew(false); };

  const save = () => {
    const updated = isNew ? [...projects, form] : projects.map((p) => (p.id === form.id ? form : p));
    setProjects(updated);
    updateProjects(updated);
    setEditing(null);
    setIsNew(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const del = (id: string) => {
    if (!confirm("Delete this project?")) return;
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    updateProjects(updated);
  };

  const FormFields = () => (
    <div className="grid sm:grid-cols-2 gap-4">
      {(["index", "title", "summary"] as const).map((key) => (
        <div key={key}>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">{key}</label>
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
        <textarea rows={3} value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })}
          className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none" />
      </div>
    </div>
  );

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0E2746]">Projects</h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm font-semibold text-green-600">✓ Saved</span>}
          <button onClick={startNew} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all shadow-md">
            <FiPlus className="h-4 w-4" />Add Project
          </button>
        </div>
      </div>

      <AnimatePresence>
        {editing === "__new__" && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="mb-6 rounded-2xl border-2 border-[#0E2746] bg-white p-6 shadow-lg">
            <h2 className="font-bold text-[#0E2746] mb-5">New Project</h2>
            <FormFields />
            <div className="mt-5 flex gap-3">
              <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all">
                <FiSave className="h-4 w-4" />Save
              </button>
              <button onClick={cancel} className="inline-flex items-center gap-2 rounded-xl border border-[#A7B0BE] px-5 py-2.5 text-sm font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
                <FiX className="h-4 w-4" />Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {projects.map((project) => (
          <motion.div key={project.id} layout className="rounded-2xl border border-[#A7B0BE] bg-white shadow-sm overflow-hidden">
            {editing === project.id ? (
              <div className="p-6">
                <FormFields />
                <div className="mt-5 flex gap-3">
                  <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all">
                    <FiSave className="h-4 w-4" />Save
                  </button>
                  <button onClick={cancel} className="inline-flex items-center gap-2 rounded-xl border border-[#A7B0BE] px-5 py-2.5 text-sm font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
                    <FiX className="h-4 w-4" />Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="text-3xl font-black text-[#0E2746]/10 leading-none select-none w-12 shrink-0">{project.index}</div>
                  <div>
                    <div className="font-bold text-[#0E2746]">{project.title}</div>
                    <p className="mt-0.5 text-sm text-[#0E2746]/65">{project.summary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(project)} className="p-2 rounded-lg hover:bg-[#f4f6f9] text-[#A7B0BE] hover:text-[#0E2746] transition-colors">
                    <FiEdit2 className="h-4 w-4" />
                  </button>
                  <button onClick={() => del(project.id)} className="p-2 rounded-lg hover:bg-red-50 text-[#A7B0BE] hover:text-red-600 transition-colors">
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
