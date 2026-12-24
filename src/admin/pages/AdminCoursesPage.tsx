import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiPlus, FiRotateCcw, FiSave, FiTrash2 } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import {
  AdminButton,
  AdminPage,
  Field,
  IconButton,
  Panel,
  SaveState,
  TextArea,
  TextInput
} from "@/admin/components/AdminUI";
import { useSavedFeedback } from "@/admin/components/adminHooks";

export function AdminCoursesPage() {
  const { data, updateDivisions } = useAdmin();
  const learnDivision = data.divisions.find((d) => d.key === "luba-learn");
  const stored = learnDivision?.courses ?? [];

  const [tagline, setTagline] = useState(learnDivision?.tagline ?? "");
  const [ctaLabel, setCtaLabel] = useState(learnDivision?.ctaLabel ?? "");
  const [courses, setCourses] = useState<string[]>([...stored]);
  const [draft, setDraft] = useState("");
  const { saved, notify } = useSavedFeedback();

  const dirty =
    tagline !== (learnDivision?.tagline ?? "") ||
    ctaLabel !== (learnDivision?.ctaLabel ?? "") ||
    JSON.stringify(courses) !== JSON.stringify(stored);

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= courses.length) return;
    const next = [...courses];
    [next[index], next[target]] = [next[target], next[index]];
    setCourses(next);
  };

  const save = () => {
    const next = data.divisions.map((d) =>
      d.key === "luba-learn" ? { ...d, tagline, ctaLabel, courses } : d,
    );
    updateDivisions(next);
    notify();
  };

  const reset = () => {
    setTagline(learnDivision?.tagline ?? "");
    setCtaLabel(learnDivision?.ctaLabel ?? "");
    setCourses([...stored]);
  };

  const addDraft = () => {
    const value = draft.trim();
    if (!value) return;
    setCourses((prev) => [...prev, value]);
    setDraft("");
  };

  return (
    <AdminPage
      title="LUBA Learn"
      description="Course tracks listed on the registration page, together with the division tagline and call-to-action label."
      actions={
        <>
          <SaveState saved={saved} />
          {dirty && (
            <AdminButton variant="secondary" onClick={reset}>
              <FiRotateCcw className="h-4 w-4" />
              Discard changes
            </AdminButton>
          )}
          <AdminButton onClick={save} disabled={!dirty}>
            <FiSave className="h-4 w-4" />
            Save changes
          </AdminButton>
        </>
      }
    >
      <Panel title="Division settings">
        <div className="space-y-5">
          <Field label="Tagline">
            <TextArea rows={3} value={tagline} onChange={(e) => setTagline(e.target.value)} />
          </Field>
          <Field label="Call-to-action label">
            <TextInput value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} />
          </Field>
        </div>
      </Panel>

      <Panel
        title="Course tracks"
        description={`${courses.length} tracks. Each track becomes a card on the registration page.`}
      >
        <div className="space-y-4">
          <ul className="space-y-2">
            {courses.map((course, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-7 shrink-0 text-right text-xs font-semibold tabular-nums text-[#0E2746]/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <TextInput
                  value={course}
                  onChange={(e) =>
                    setCourses((prev) => prev.map((c, i) => (i === index ? e.target.value : c)))
                  }
                />
                <IconButton
                  label="Move track up"
                  onClick={() => move(index, -1)}
                >
                  <FiChevronUp className="h-4 w-4" />
                </IconButton>
                <IconButton
                  label="Move track down"
                  onClick={() => move(index, 1)}
                >
                  <FiChevronDown className="h-4 w-4" />
                </IconButton>
                <IconButton
                  label="Remove course"
                  tone="danger"
                  onClick={() => setCourses((prev) => prev.filter((_, i) => i !== index))}
                >
                  <FiTrash2 className="h-4 w-4" />
                </IconButton>
              </li>
            ))}
            {courses.length === 0 && (
              <li className="rounded-lg border border-dashed border-[#A7B0BE]/60 px-4 py-3 text-xs text-[#0E2746]/45">
                No course tracks. Add one below.
              </li>
            )}
          </ul>

          <div className="flex items-end gap-2">
            <Field label="New course track" className="min-w-0 flex-1">
              <TextInput
                value={draft}
                placeholder="e.g. Data Analysis with SQL"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addDraft();
                  }
                }}
              />
            </Field>
            <AdminButton variant="secondary" onClick={addDraft} disabled={!draft.trim()}>
              <FiPlus className="h-4 w-4" />
              Add
            </AdminButton>
          </div>
        </div>
      </Panel>
    </AdminPage>
  );
}
