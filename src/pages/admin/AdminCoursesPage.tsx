import { useState } from "react";
import { motion } from "framer-motion";
import { FiPlus, FiTrash2, FiSave, FiEdit2, FiCheck } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";

export function AdminCoursesPage() {
  const { data, updateDivisions } = useAdmin();
  const learnDiv = data.divisions.find((d) => d.key === "luba-learn");
  const [courses, setCourses] = useState<string[]>([...(learnDiv?.courses ?? [])]);
  const [tagline, setTagline] = useState(learnDiv?.tagline ?? "");
  const [ctaLabel, setCtaLabel] = useState(learnDiv?.ctaLabel ?? "");
  const [newCourse, setNewCourse] = useState("");
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editVal, setEditVal] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const updated = data.divisions.map((d) =>
      d.key === "luba-learn" ? { ...d, courses, tagline, ctaLabel } : d
    );
    updateDivisions(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const addCourse = () => {
    if (!newCourse.trim()) return;
    setCourses([...courses, newCourse.trim()]);
    setNewCourse("");
  };

  const delCourse = (i: number) => setCourses(courses.filter((_, ci) => ci !== i));

  const startEdit = (i: number) => { setEditIdx(i); setEditVal(courses[i]); };
  const saveEdit  = () => {
    if (editIdx === null) return;
    setCourses(courses.map((c, i) => (i === editIdx ? editVal : c)));
    setEditIdx(null);
  };

  return (
    <div className="p-6 sm:p-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0E2746]">LUBA Learn</h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">Manage course tracks and registration settings</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm font-semibold text-green-600">✓ Saved</span>}
          <button onClick={handleSave} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all shadow-md">
            <FiSave className="h-4 w-4" />Save All
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Division settings */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-[#0E2746]">Division Settings</h2>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">Tagline</label>
            <textarea rows={2} value={tagline} onChange={(e) => setTagline(e.target.value)}
              className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">CTA Button Label</label>
            <input type="text" value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)}
              className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
          </div>
        </div>

        {/* Course tracks */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-[#0E2746]">Course Tracks</h2>
              <p className="text-xs text-[#A7B0BE] mt-0.5">{courses.length} tracks</p>
            </div>
          </div>

          {/* Add new */}
          <div className="flex gap-2 mb-5">
            <input
              type="text"
              value={newCourse}
              onChange={(e) => setNewCourse(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCourse()}
              placeholder="Add a new course track..."
              className="flex-1 rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all"
            />
            <button onClick={addCourse} disabled={!newCourse.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E2746] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 disabled:opacity-50 transition-all">
              <FiPlus className="h-4 w-4" />Add
            </button>
          </div>

          {/* Courses list */}
          <div className="space-y-2">
            {courses.map((course, i) => (
              <motion.div key={`${course}-${i}`} layout
                className="flex items-center gap-2 rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5">
                <span className="text-xs font-black text-[#0E2746]/20 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                {editIdx === i ? (
                  <>
                    <input autoFocus type="text" value={editVal} onChange={(e) => setEditVal(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      className="flex-1 bg-white rounded-lg border border-[#0E2746] px-3 py-1.5 text-sm text-[#0E2746] focus:outline-none" />
                    <button onClick={saveEdit} className="p-1.5 rounded-lg bg-[#0E2746] text-white hover:bg-[#0E2746]/90 transition-colors">
                      <FiCheck className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-sm font-semibold text-[#0E2746]">{course}</span>
                    <button onClick={() => startEdit(i)} className="p-1.5 rounded-lg hover:bg-white text-[#A7B0BE] hover:text-[#0E2746] transition-colors">
                      <FiEdit2 className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => delCourse(i)} className="p-1.5 rounded-lg hover:bg-red-50 text-[#A7B0BE] hover:text-red-500 transition-colors">
                      <FiTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
