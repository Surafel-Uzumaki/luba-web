import { useState } from "react";
import { FiRotateCcw, FiSave } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { MutableHero } from "@/context/AdminContext";
import {
  AdminButton,
  AdminPage,
  Field,
  Panel,
  SaveState,
  TextArea,
  TextInput
} from "@/admin/components/AdminUI";
import { useSavedFeedback } from "@/admin/components/adminHooks";

export function AdminHeroPage() {
  const { data, updateHero, updateSite } = useAdmin();
  const [form, setForm] = useState<MutableHero>({ ...data.hero });
  const { saved, notify } = useSavedFeedback();
  const dirty = JSON.stringify(form) !== JSON.stringify(data.hero);

  const set = <K extends keyof MutableHero>(key: K, value: MutableHero[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    updateHero(form);
    // The site statement is the same copy shown beneath the headline; keep the
    // two stores in sync so the footer and about page follow the hero edit.
    updateSite({ statement: form.statement });
    notify();
  };

  return (
    <AdminPage
      title="Hero section"
      description="The three text blocks rendered at the top of the homepage, in the order visitors read them."
      actions={
        <>
          <SaveState saved={saved} />
          {dirty && (
            <AdminButton variant="secondary" onClick={() => setForm({ ...data.hero })}>
              <FiRotateCcw className="h-4 w-4" />
              Discard changes
            </AdminButton>
          )}
          <AdminButton onClick={handleSave} disabled={!dirty}>
            <FiSave className="h-4 w-4" />
            Save changes
          </AdminButton>
        </>
      }
    >
      <div className="overflow-hidden rounded-xl border border-[#0E2746] bg-[#0E2746] px-6 py-8 sm:px-10 sm:py-12">
        <h2 className="max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
          {form.headline}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7B0BE] sm:text-base">
          {form.statement}
        </p>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[#A7B0BE]/70 sm:text-sm">
          {form.subLede}
        </p>
      </div>

      <Panel title="Hero copy" description="Changes appear in the preview above as you type.">
        <div className="space-y-5">
          <Field label="Headline">
            <TextInput value={form.headline} onChange={(e) => set("headline", e.target.value)} />
          </Field>
          <Field label="Statement" hint="Also updates the company statement used in the footer.">
            <TextArea
              rows={3}
              value={form.statement}
              onChange={(e) => set("statement", e.target.value)}
            />
          </Field>
          <Field label="Supporting paragraph">
            <TextArea
              rows={4}
              value={form.subLede}
              onChange={(e) => set("subLede", e.target.value)}
            />
          </Field>
        </div>
      </Panel>
    </AdminPage>
  );
}
