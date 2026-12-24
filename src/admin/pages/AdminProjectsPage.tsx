import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiEdit2, FiPlus, FiSave, FiTrash2, FiX } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { ProjectKind } from "@/data/projects";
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

const EMPTY: ProjectKind = { id: "", index: "", title: "", summary: "", detail: "" };

export function AdminProjectsPage() {
  const { data, updateProjects } = useAdmin();
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectKind>(EMPTY);
  const { saved, notify } = useSavedFeedback();

  const commit = (next: ProjectKind[]) => {
    updateProjects(next);
    notify();
  };

  const startEdit = (project: ProjectKind) => {
    setForm({ ...project });
    setEditing(project.id);
  };

  const startNew = () => {
    setForm({ ...EMPTY, id: `project-${Date.now()}`, index: String(data.projects.length + 1).padStart(2, "0") });
    setEditing("__new__");
  };

  const save = () => {
    if (!form.title.trim()) return;
    const next =
      editing === "__new__"
        ? [...data.projects, form]
        : data.projects.map((p) => (p.id === form.id ? form : p));
    commit(next);
    setEditing(null);
  };

  const remove = (id: string) => {
    commit(data.projects.filter((p) => p.id !== id));
    if (editing === id) setEditing(null);
  };

  const move = (id: string, direction: -1 | 1) => {
    const index = data.projects.findIndex((p) => p.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= data.projects.length) return;
    const next = [...data.projects];
    [next[index], next[target]] = [next[target], next[index]];
    commit(
      next.map((project, i) => ({ ...project, index: String(i + 1).padStart(2, "0") })),
    );
  };

  return (
    <AdminPage
      title="Projects"
      description="Operational archetypes listed on the projects page, in display order."
      actions={
        <>
          <SaveState saved={saved} />
          <AdminButton onClick={startNew}>
            <FiPlus className="h-4 w-4" />
            Add project
          </AdminButton>
        </>
      }
    >
      {editing === "__new__" && (
        <Panel title="New project archetype">
          <ProjectForm form={form} setForm={setForm} onSave={save} onCancel={() => setEditing(null)} />
        </Panel>
      )}

      <Panel title="Published archetypes" description={`${data.projects.length} entries.`}>
        <ul className="divide-y divide-[#A7B0BE]/30">
          {data.projects.map((project) =>
            editing === project.id ? (
              <li key={project.id} className="pt-5 first:pt-0">
                <ProjectForm
                  form={form}
                  setForm={setForm}
                  onSave={save}
                  onCancel={() => setEditing(null)}
                />
              </li>
            ) : (
              <li key={project.id} className="flex items-start gap-4 py-4 first:pt-1 last:pb-1">
                <span className="w-8 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#0E2746]/35">
                  {project.index}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#0E2746]">{project.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#0E2746]/60">
                    {project.summary}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <IconButton
                    label="Move project up"
                    onClick={() => move(project.id, -1)}
                  >
                    <FiChevronUp className="h-4 w-4" />
                  </IconButton>
                  <IconButton
                    label="Move project down"
                    onClick={() => move(project.id, 1)}
                  >
                    <FiChevronDown className="h-4 w-4" />
                  </IconButton>
                  <IconButton label="Edit project" onClick={() => startEdit(project)}>
                    <FiEdit2 className="h-4 w-4" />
                  </IconButton>
                  <IconButton label="Delete project" tone="danger" onClick={() => remove(project.id)}>
                    <FiTrash2 className="h-4 w-4" />
                  </IconButton>
                </div>
              </li>
            ),
          )}
        </ul>
      </Panel>
    </AdminPage>
  );
}

function ProjectForm({
  form,
  setForm,
  onSave,
  onCancel,
}: {
  form: ProjectKind;
  setForm: (f: ProjectKind) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const set = <K extends keyof ProjectKind>(key: K, value: ProjectKind[K]) =>
    setForm({ ...form, [key]: value });

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-[6rem_1fr]">
        <Field label="Index">
          <TextInput value={form.index} onChange={(e) => set("index", e.target.value)} />
        </Field>
        <Field label="Title">
          <TextInput value={form.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
      </div>
      <Field label="Summary">
        <TextInput value={form.summary} onChange={(e) => set("summary", e.target.value)} />
      </Field>
      <Field label="Detail">
        <TextArea rows={3} value={form.detail} onChange={(e) => set("detail", e.target.value)} />
      </Field>
      <div className="flex items-center gap-3 border-t border-[#A7B0BE]/30 pt-4">
        <AdminButton onClick={onSave} disabled={!form.title.trim()}>
          <FiSave className="h-4 w-4" />
          Save entry
        </AdminButton>
        <AdminButton variant="secondary" onClick={onCancel}>
          <FiX className="h-4 w-4" />
          Cancel
        </AdminButton>
      </div>
    </div>
  );
}
