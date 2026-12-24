import { useState } from "react";
import { FiRotateCcw, FiSave } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { MutableSite } from "@/context/AdminContext";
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

function telLink(phone: string): string {
  const normalized = phone.replace(/[^\d+]/g, "");
  return normalized ? `tel:${normalized}` : "";
}

export function AdminSitePage() {
  const { data, updateSite, updateNav } = useAdmin();
  const [form, setForm] = useState<MutableSite>({ ...data.site });
  const [nav, setNav] = useState(data.nav);
  const { saved, notify } = useSavedFeedback();
  const { saved: navSaved, notify: notifyNav } = useSavedFeedback();
  const dirty = JSON.stringify(form) !== JSON.stringify(data.site);
  const navDirty = JSON.stringify(nav) !== JSON.stringify(data.nav);

  const set = <K extends keyof MutableSite>(key: K, value: MutableSite[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setPhone = (index: 0 | 1, value: string) =>
    setForm((prev) => {
      const phones: [string, string] = [prev.phones[0] ?? "", prev.phones[1] ?? ""];
      const phoneTel: [string, string] = [prev.phoneTel[0] ?? "", prev.phoneTel[1] ?? ""];
      phones[index] = value;
      phoneTel[index] = telLink(value);
      return {
        ...prev,
        phones,
        phoneTel,
        phoneDisplay: phones.filter(Boolean).join("  |  "),
      };
    });

  const handleSave = () => {
    updateSite(form);
    notify();
    if (navDirty) {
      updateNav(nav);
      notifyNav();
    }
  };

  const handleReset = () => setForm({ ...data.site });

  return (
    <AdminPage
      title="Site information"
      description="Company identity and contact details used across the header, footer, contact page, and about page."
      actions={
        <>
          <SaveState saved={saved} />
          {dirty && (
            <AdminButton variant="secondary" onClick={handleReset}>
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
      <Panel title="Identity" description="Public naming for the group and its flagship product.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company name">
            <TextInput value={form.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Short name">
            <TextInput value={form.shortName} onChange={(e) => set("shortName", e.target.value)} />
          </Field>
          <Field label="Flagship product name">
            <TextInput
              value={form.productName}
              onChange={(e) => set("productName", e.target.value)}
            />
          </Field>
          <Field label="Domain label" hint="Shown in the footer copyright line.">
            <TextInput
              value={form.domainLabel}
              onChange={(e) => set("domainLabel", e.target.value)}
            />
          </Field>
        </div>
      </Panel>

      <Panel title="Contact channels" description="Email, phone, and Instagram links rendered site-wide.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Public website URL">
            <TextInput type="url" value={form.url} onChange={(e) => set("url", e.target.value)} />
          </Field>
          <Field label="Email address">
            <TextInput
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
          <Field label="Instagram URL">
            <TextInput
              type="url"
              value={form.instagram}
              onChange={(e) => set("instagram", e.target.value)}
            />
          </Field>
          <Field label="Instagram handle">
            <TextInput
              value={form.instagramHandle}
              onChange={(e) => set("instagramHandle", e.target.value)}
            />
          </Field>
          <Field label="Primary phone">
            <TextInput
              value={form.phones[0] ?? ""}
              placeholder="+251 930 181 328"
              onChange={(e) => setPhone(0, e.target.value)}
            />
          </Field>
          <Field label="Secondary phone">
            <TextInput
              value={form.phones[1] ?? ""}
              placeholder="+251 941 225 055"
              onChange={(e) => setPhone(1, e.target.value)}
            />
          </Field>
          <Field
            label="Phone display text"
            className="sm:col-span-2"
            hint="Derived from the numbers above; edit it only to change how they are presented together."
          >
            <TextInput
              value={form.phoneDisplay}
              onChange={(e) => set("phoneDisplay", e.target.value)}
            />
          </Field>
        </div>
      </Panel>

      <Panel
        title="Navigation labels"
        description="Labels for the six public routes shown in the navbar and footer. Routes themselves stay fixed."
        action={
          <>
            <SaveState saved={navSaved} />
            {navDirty && (
              <AdminButton
                variant="secondary"
                onClick={() => {
                  updateNav(nav);
                  notifyNav();
                }}
              >
                <FiSave className="h-4 w-4" />
                Save labels
              </AdminButton>
            )}
          </>
        }
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {nav.map((item, index) => (
            <Field key={item.to} label={item.to === "/" ? "Home label" : `${item.to.slice(1)} label`}>
              <TextInput
                value={item.label}
                onChange={(e) =>
                  setNav((prev) =>
                    prev.map((entry, i) => (i === index ? { ...entry, label: e.target.value } : entry)),
                  )
                }
              />
            </Field>
          ))}
        </div>
      </Panel>

      <Panel title="Company statement" description="The paragraph used on the homepage and footer.">
        <Field label="Statement">
          <TextArea
            rows={4}
            value={form.statement}
            onChange={(e) => set("statement", e.target.value)}
          />
        </Field>
      </Panel>
    </AdminPage>
  );
}
