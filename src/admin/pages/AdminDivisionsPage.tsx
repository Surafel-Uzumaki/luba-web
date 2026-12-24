import { useState } from "react";
import { FiEdit2, FiPlus, FiSave, FiTrash2, FiX } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { Division } from "@/data/services";
import {
  AdminButton,
  AdminPage,
  Badge,
  Field,
  IconButton,
  Panel,
  SaveState,
  TextArea,
  TextInput,
} from "@/admin/components/AdminUI";
import { useSavedFeedback } from "@/admin/components/adminHooks";

type CyberStat = { value: string; label: string };
type CyberPillar = { id: string; label: string; title: string; description: string };

type DivisionDraft = Pick<Division, "name" | "tagline" | "ctaLabel"> & {
  cyberStats?: CyberStat[];
  cyberPillars?: CyberPillar[];
};

function draftOf(division: Division): DivisionDraft {
  return {
    name: division.name,
    tagline: division.tagline,
    ctaLabel: division.ctaLabel,
    ...(division.cyberStats ? { cyberStats: division.cyberStats.map((s) => ({ ...s })) } : {}),
    ...(division.cyberPillars
      ? { cyberPillars: division.cyberPillars.map((p) => ({ ...p })) }
      : {}),
  };
}

export function AdminDivisionsPage() {
  const { data, updateDivisions } = useAdmin();
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [form, setForm] = useState<DivisionDraft>({ name: "", tagline: "", ctaLabel: "" });
  const { saved, notify } = useSavedFeedback();

  const startEdit = (division: Division) => {
    setForm(draftOf(division));
    setEditingKey(division.key);
  };

  const save = () => {
    const next = data.divisions.map((d) => (d.key === editingKey ? { ...d, ...form } : d));
    updateDivisions(next);
    setEditingKey(null);
    notify();
  };

  return (
    <AdminPage
      title="Divisions"
      description="Division blocks on the homepage and services page, plus the LUBA Cyber stats and pillar cards."
      actions={<SaveState saved={saved} />}
    >
      {data.divisions.map((division) =>
        editingKey === division.key ? (
          <DivisionEditor
            key={division.key}
            divisionKey={division.key}
            form={form}
            setForm={setForm}
            onSave={save}
            onCancel={() => setEditingKey(null)}
          />
        ) : (
          <Panel
            key={division.key}
            title={division.name}
            description={division.key}
            action={
              <AdminButton variant="secondary" onClick={() => startEdit(division)}>
                <FiEdit2 className="h-4 w-4" />
                Edit
              </AdminButton>
            }
          >
            <p className="text-sm leading-relaxed text-[#0E2746]/70">{division.tagline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge>CTA: {division.ctaLabel}</Badge>
              <Badge>{division.services.length} services</Badge>
              {division.courses && <Badge tone="live">{division.courses.length} courses</Badge>}
              {division.cyberStats && <Badge tone="live">{division.cyberStats.length} stats</Badge>}
              {division.cyberPillars && (
                <Badge tone="live">{division.cyberPillars.length} pillars</Badge>
              )}
            </div>
          </Panel>
        ),
      )}
    </AdminPage>
  );
}

function DivisionEditor({
  divisionKey,
  form,
  setForm,
  onSave,
  onCancel,
}: {
  divisionKey: string;
  form: DivisionDraft;
  setForm: (f: DivisionDraft) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const isCyber = divisionKey === "luba-cyber";

  const setStat = (index: number, patch: Partial<CyberStat>) =>
    setForm({
      ...form,
      cyberStats: (form.cyberStats ?? []).map((s, i) => (i === index ? { ...s, ...patch } : s)),
    });

  const setPillar = (index: number, patch: Partial<CyberPillar>) =>
    setForm({
      ...form,
      cyberPillars: (form.cyberPillars ?? []).map((p, i) => (i === index ? { ...p, ...patch } : p)),
    });

  return (
    <Panel title={`Edit ${form.name || divisionKey}`} description={`Key: ${divisionKey}`}>
      <div className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Division name">
            <TextInput
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <Field label="Call-to-action label">
            <TextInput
              value={form.ctaLabel}
              onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Tagline">
          <TextArea
            rows={3}
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          />
        </Field>

        {isCyber && (
          <>
            <div className="border-t border-[#A7B0BE]/30 pt-6">
              <h3 className="mb-4 text-sm font-semibold tracking-tight text-[#0E2746]">
                Security stats
              </h3>
              <ul className="space-y-3">
                {(form.cyberStats ?? []).map((stat, index) => (
                  <li key={index} className="flex items-end gap-2">
                    <Field label="Value" className="w-28">
                      <TextInput
                        value={stat.value}
                        onChange={(e) => setStat(index, { value: e.target.value })}
                      />
                    </Field>
                    <Field label="Label" className="min-w-0 flex-1">
                      <TextInput
                        value={stat.label}
                        onChange={(e) => setStat(index, { label: e.target.value })}
                      />
                    </Field>
                    <IconButton
                      label="Remove stat"
                      tone="danger"
                      className="mb-1"
                      onClick={() =>
                        setForm({
                          ...form,
                          cyberStats: (form.cyberStats ?? []).filter((_, i) => i !== index),
                        })
                      }
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </IconButton>
                  </li>
                ))}
              </ul>
              <AdminButton
                variant="secondary"
                className="mt-3"
                onClick={() =>
                  setForm({
                    ...form,
                    cyberStats: [...(form.cyberStats ?? []), { value: "", label: "" }],
                  })
                }
              >
                <FiPlus className="h-4 w-4" />
                Add stat
              </AdminButton>
            </div>

            <div className="border-t border-[#A7B0BE]/30 pt-6">
              <h3 className="mb-4 text-sm font-semibold tracking-tight text-[#0E2746]">
                Pillar cards
              </h3>
              <div className="space-y-4">
                {(form.cyberPillars ?? []).map((pillar, index) => (
                  <div
                    key={pillar.id || index}
                    className="space-y-4 rounded-lg border border-[#A7B0BE]/40 bg-[#F7F9FC] p-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-[8rem_1fr]">
                      <Field label="Eyebrow">
                        <TextInput
                          value={pillar.label}
                          placeholder="ASSESS"
                          onChange={(e) => setPillar(index, { label: e.target.value })}
                        />
                      </Field>
                      <Field label="Title">
                        <TextInput
                          value={pillar.title}
                          onChange={(e) => setPillar(index, { title: e.target.value })}
                        />
                      </Field>
                    </div>
                    <Field label="Description">
                      <TextArea
                        rows={3}
                        value={pillar.description}
                        onChange={(e) => setPillar(index, { description: e.target.value })}
                      />
                    </Field>
                    <div className="flex justify-end">
                      <IconButton
                        label="Remove pillar"
                        tone="danger"
                        onClick={() =>
                          setForm({
                            ...form,
                            cyberPillars: (form.cyberPillars ?? []).filter((_, i) => i !== index),
                          })
                        }
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </div>
                ))}
              </div>
              <AdminButton
                variant="secondary"
                className="mt-3"
                onClick={() =>
                  setForm({
                    ...form,
                    cyberPillars: [
                      ...(form.cyberPillars ?? []),
                      {
                        id: `pillar-${Date.now()}`,
                        label: "",
                        title: "",
                        description: "",
                      },
                    ],
                  })
                }
              >
                <FiPlus className="h-4 w-4" />
                Add pillar
              </AdminButton>
            </div>
          </>
        )}

        <div className="flex items-center gap-3 border-t border-[#A7B0BE]/30 pt-4">
          <AdminButton onClick={onSave} disabled={!form.name.trim()}>
            <FiSave className="h-4 w-4" />
            Save division
          </AdminButton>
          <AdminButton variant="secondary" onClick={onCancel}>
            <FiX className="h-4 w-4" />
            Cancel
          </AdminButton>
        </div>
      </div>
    </Panel>
  );
}
