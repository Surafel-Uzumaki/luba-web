import { useState } from "react";
import { FiEye, FiEyeOff, FiPlus, FiRotateCcw, FiSave, FiTrash2 } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { MutableProduct } from "@/context/AdminContext";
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

export function AdminProductsPage() {
  const { data, updateProduct } = useAdmin();
  const [form, setForm] = useState<MutableProduct>({
    ...data.product,
    facts: [...data.product.facts],
    delivery: [...data.product.delivery],
    capabilities: data.product.capabilities.map((c) => ({ ...c })),
  });
  const { saved, notify } = useSavedFeedback();
  const [previewOpen, setPreviewOpen] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(data.product);

  const set = <K extends keyof MutableProduct>(key: K, value: MutableProduct[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setListItem = (
    key: "facts" | "delivery",
    index: number,
    value: string,
  ) => setForm((prev) => ({ ...prev, [key]: prev[key].map((v, i) => (i === index ? value : v)) }));

  const addListItem = (key: "facts" | "delivery") =>
    setForm((prev) => ({ ...prev, [key]: [...prev[key], ""] }));

  const removeListItem = (key: "facts" | "delivery", index: number) =>
    setForm((prev) => ({ ...prev, [key]: prev[key].filter((_, i) => i !== index) }));

  const setCapability = (index: number, patch: Partial<{ title: string; text: string }>) =>
    setForm((prev) => ({
      ...prev,
      capabilities: prev.capabilities.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    }));

  return (
    <AdminPage
      title="Products"
      description="Copy for the flagship product page: overview, architectural commitments, delivery scope, and capabilities."
      actions={
        <>
          <SaveState saved={saved} />
          {dirty && (
            <AdminButton variant="secondary" onClick={() => setForm({ ...data.product })}>
              <FiRotateCcw className="h-4 w-4" />
              Discard changes
            </AdminButton>
          )}
          <AdminButton
            onClick={() => {
              updateProduct(form);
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
      <Panel title="Overview" description="Shown in the product page heading and homepage section.">
        <div className="space-y-5">
          <Field label="Product name">
            <TextInput value={form.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Summary">
            <TextArea rows={2} value={form.summary} onChange={(e) => set("summary", e.target.value)} />
          </Field>
          <Field label="Lead paragraph">
            <TextArea rows={4} value={form.lede} onChange={(e) => set("lede", e.target.value)} />
          </Field>
        </div>
      </Panel>

      <ListEditor
        title="Architectural commitments"
        description="Short factual lines listed beneath the product lead paragraph."
        items={form.facts}
        placeholder="e.g. Each café has its own database."
        onChange={(i, v) => setListItem("facts", i, v)}
        onAdd={() => addListItem("facts")}
        onRemove={(i) => removeListItem("facts", i)}
      />

      <ListEditor
        title="Delivery scope"
        description="What a client deployment includes, listed on the product page."
        items={form.delivery}
        placeholder="e.g. A separate build for that café."
        onChange={(i, v) => setListItem("delivery", i, v)}
        onAdd={() => addListItem("delivery")}
        onRemove={(i) => removeListItem("delivery", i)}
      />

      <Panel
        title="Capabilities"
        description={`${form.capabilities.length} capability cards.`}
        action={
          <AdminButton
            variant="secondary"
            onClick={() => setForm((prev) => ({
              ...prev,
              capabilities: [...prev.capabilities, { title: "", text: "" }],
            }))}
          >
            <FiPlus className="h-4 w-4" />
            Add capability
          </AdminButton>
        }
      >
        <div className="space-y-5">
          {form.capabilities.map((capability, index) => (
            <div
              key={index}
              className="space-y-4 rounded-lg border border-[#A7B0BE]/40 bg-[#F7F9FC] p-4"
            >
              <div className="flex items-start gap-3">
                <Field label="Title" className="min-w-0 flex-1">
                  <TextInput
                    value={capability.title}
                    placeholder="e.g. Reporting"
                    onChange={(e) => setCapability(index, { title: e.target.value })}
                  />
                </Field>
                <IconButton
                  label="Remove capability"
                  tone="danger"
                  className="mt-6"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      capabilities: prev.capabilities.filter((_, i) => i !== index),
                    }))
                  }
                >
                  <FiTrash2 className="h-4 w-4" />
                </IconButton>
              </div>
              <Field label="Description">
                <TextArea
                  rows={2}
                  value={capability.text}
                  onChange={(e) => setCapability(index, { text: e.target.value })}
                />
              </Field>
            </div>
          ))}
        </div>
      </Panel>

      <button
        type="button"
        onClick={() => setPreviewOpen((v) => !v)}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E2746]/60 transition-colors hover:text-[#0E2746]"
      >
        {previewOpen ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
        {previewOpen ? "Hide raw content" : "Show raw content"}
      </button>

      {previewOpen && (
        <pre className="overflow-x-auto rounded-xl border border-[#A7B0BE]/50 bg-white p-4 text-xs leading-relaxed text-[#0E2746]/70">
          {JSON.stringify(form, null, 2)}
        </pre>
      )}
    </AdminPage>
  );
}

function ListEditor({
  title,
  description,
  items,
  placeholder,
  onChange,
  onAdd,
  onRemove,
}: {
  title: string;
  description: string;
  items: string[];
  placeholder: string;
  onChange: (index: number, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <Panel
      title={title}
      description={description}
      action={
        <AdminButton variant="secondary" onClick={onAdd}>
          <FiPlus className="h-4 w-4" />
          Add line
        </AdminButton>
      }
    >
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <TextInput
              value={item}
              placeholder={placeholder}
              onChange={(e) => onChange(index, e.target.value)}
            />
            <IconButton label="Remove line" tone="danger" onClick={() => onRemove(index)}>
              <FiTrash2 className="h-4 w-4" />
            </IconButton>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-lg border border-dashed border-[#A7B0BE]/60 px-4 py-3 text-xs text-[#0E2746]/45">
            No entries yet. Use “Add line” to create one.
          </li>
        )}
      </ul>
    </Panel>
  );
}
