import { useState } from "react";
import { FiRotateCcw, FiSave } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { MutableCopy } from "@/context/AdminContext";
import {
  AdminButton,
  AdminPage,
  Field,
  Panel,
  SaveState,
  TextArea,
  TextInput,
} from "@/admin/components/AdminUI";
import { useSavedFeedback } from "@/admin/components/adminHooks";

type CopyField = {
  key: keyof MutableCopy;
  label: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
};

const GROUPS: { title: string; description?: string; fields: CopyField[] }[] = [
  {
    title: "Homepage — services section",
    description: "Heading and lead paragraph above the division blocks.",
    fields: [
      { key: "homeServicesTitle", label: "Section title" },
      { key: "homeServicesLede", label: "Section lead", multiline: true, rows: 3 },
    ],
  },
  {
    title: "Homepage — closing call to action",
    description: "The dark full-width block above the footer.",
    fields: [
      { key: "ctaTitle", label: "Block title" },
      { key: "ctaBody", label: "Block paragraph", multiline: true, rows: 3 },
    ],
  },
  {
    title: "Services page header",
    fields: [
      { key: "servicesTitle", label: "Page title" },
      { key: "servicesLede", label: "Page lead", multiline: true, rows: 3 },
    ],
  },
  {
    title: "Projects page header",
    fields: [
      { key: "projectsTitle", label: "Page title" },
      { key: "projectsLede", label: "Page lead", multiline: true, rows: 3 },
    ],
  },
  {
    title: "About page",
    fields: [
      { key: "aboutTitle", label: "Approach heading" },
      { key: "aboutIntro", label: "Approach paragraph", multiline: true, rows: 4 },
      { key: "standardsTitle", label: "Standards heading" },
      { key: "standardsLede", label: "Standards lead", multiline: true, rows: 3 },
    ],
  },
  {
    title: "Contact page header",
    fields: [
      { key: "contactTitle", label: "Page title" },
      { key: "contactLede", label: "Page lead", multiline: true, rows: 3 },
    ],
  },
  {
    title: "LUBA Learn registration hero",
    fields: [
      { key: "registerTitleA", label: "Headline, first line" },
      { key: "registerTitleB", label: "Headline, second line" },
    ],
  },
];

export function AdminCopyPage() {
  const { data, updateCopy } = useAdmin();
  const [form, setForm] = useState<MutableCopy>({ ...data.copy });
  const { saved, notify } = useSavedFeedback();
  const dirty = JSON.stringify(form) !== JSON.stringify(data.copy);

  return (
    <AdminPage
      title="Page copy"
      description="Headings and lead paragraphs for the public pages. Each block names the page and section it controls."
      actions={
        <>
          <SaveState saved={saved} />
          {dirty && (
            <AdminButton variant="secondary" onClick={() => setForm({ ...data.copy })}>
              <FiRotateCcw className="h-4 w-4" />
              Discard changes
            </AdminButton>
          )}
          <AdminButton
            onClick={() => {
              updateCopy(form);
              notify();
            }}
            disabled={!dirty}
          >
            <FiSave className="h-4 w-4" />
            Save changes
          </AdminButton>
        </>
      }
    >
      {GROUPS.map((group) => (
        <Panel key={group.title} title={group.title} description={group.description}>
          <div className="space-y-5">
            {group.fields.map((field) => (
              <Field key={field.key} label={field.label} hint={field.hint}>
                {field.multiline ? (
                  <TextArea
                    rows={field.rows ?? 3}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  />
                ) : (
                  <TextInput
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  />
                )}
              </Field>
            ))}
          </div>
        </Panel>
      ))}
    </AdminPage>
  );
}
