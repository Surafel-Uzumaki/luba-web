import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiEdit2, FiPlus, FiSave, FiTrash2, FiX } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import type { Service } from "@/data/services";
import {
  AdminButton,
  AdminPage,
  Badge,
  Field,
  IconButton,
  Panel,
  SaveState,
  StatusPill,
  TextArea,
  TextInput
} from "@/admin/components/AdminUI";
import { useSavedFeedback } from "@/admin/components/adminHooks";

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
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Service>(EMPTY);
  const { saved, notify } = useSavedFeedback();

  const commit = (next: Service[]) => {
    updateServices(next);
    notify();
  };

  const startEdit = (service: Service) => {
    setForm({ ...service });
    setEditing(service.id);
  };

  const startNew = () => {
    const fallbackDivision = data.divisions[0];
    setForm({
      ...EMPTY,
      id: `service-${Date.now()}`,
      divisionKey: fallbackDivision?.key ?? "",
      division: fallbackDivision?.name ?? "",
    });
    setEditing("__new__");
  };

  const cancel = () => setEditing(null);

  const save = () => {
    if (!form.title.trim()) return;
    const next =
      editing === "__new__"
        ? [...data.services, form]
        : data.services.map((s) => (s.id === form.id ? form : s));
    commit(next);
    setEditing(null);
  };

  const remove = (id: string) => {
    commit(data.services.filter((s) => s.id !== id));
    if (editing === id) setEditing(null);
  };

  const move = (id: string, direction: -1 | 1) => {
    const index = data.services.findIndex((s) => s.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= data.services.length) return;
    const next = [...data.services];
    [next[index], next[target]] = [next[target], next[index]];
    commit(next);
  };

  return (
    <AdminPage
      title="Services"
      description="Service entries grouped under their division on the services page and homepage."
      actions={
        <>
          <SaveState saved={saved} />
          <AdminButton onClick={startNew}>
            <FiPlus className="h-4 w-4" />
            Add service
          </AdminButton>
        </>
      }
    >
      {editing === "__new__" && (
        <Panel title="New service">
          <ServiceForm
            form={form}
            setForm={setForm}
            divisions={data.divisions}
            onSave={save}
            onCancel={cancel}
          />
        </Panel>
      )}

      <Panel title="Published entries" description={`${data.services.length} entries in list order.`}>
        <ul className="divide-y divide-[#A7B0BE]/30">
          {data.services.map((service) =>
            editing === service.id ? (
              <li key={service.id} className="pt-4 first:pt-0">
                <ServiceForm
                  form={form}
                  setForm={setForm}
                  divisions={data.divisions}
                  onSave={save}
                  onCancel={cancel}
                />
              </li>
            ) : (
              <li
                key={service.id}
                className="flex items-start gap-4 py-4 first:pt-1 last:pb-1"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#0E2746]">
                      {service.title}
                    </span>
                    <Badge>{service.division}</Badge>
                    {service.comingSoon && <Badge tone="soon">Coming soon</Badge>}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#0E2746]/60">
                    {service.summary}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <IconButton
                    label="Move service up"
                    onClick={() => move(service.id, -1)}
                  >
                    <FiChevronUp className="h-4 w-4" />
                  </IconButton>
                  <IconButton
                    label="Move service down"
                    onClick={() => move(service.id, 1)}
                  >
                    <FiChevronDown className="h-4 w-4" />
                  </IconButton>
                  <IconButton label="Edit service" onClick={() => startEdit(service)}>
                    <FiEdit2 className="h-4 w-4" />
                  </IconButton>
                  <IconButton label="Delete service" tone="danger" onClick={() => remove(service.id)}>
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

function ServiceForm({
  form,
  setForm,
  divisions,
  onSave,
  onCancel,
}: {
  form: Service;
  setForm: React.Dispatch<React.SetStateAction<Service>>;
  divisions: ReturnType<typeof useAdmin>["data"]["divisions"];
  onSave: () => void;
  onCancel: () => void;
}) {
  const set = <K extends keyof Service>(key: K, value: Service[K]) =>
    setForm({ ...form, [key]: value });

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Title">
          <TextInput value={form.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Division">
          <select
            value={form.divisionKey}
            onChange={(e) => {
              const key = e.target.value;
              const division = divisions.find((d) => d.key === key);
              setForm((prev) => ({
                ...prev,
                divisionKey: key,
                division: division?.name ?? prev.division,
              }));
            }}
            className="w-full rounded-lg border border-[#A7B0BE]/70 bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#0E2746] transition-colors focus:border-[#0E2746] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E2746]/15"
          >
            {divisions.map((division) => (
              <option key={division.key} value={division.key}>
                {division.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Summary" className="sm:col-span-2">
          <TextInput value={form.summary} onChange={(e) => set("summary", e.target.value)} />
        </Field>
        <Field label="Detail" className="sm:col-span-2">
          <TextArea rows={3} value={form.detail} onChange={(e) => set("detail", e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <StatusPill
            active={form.comingSoon}
            onToggle={() => set("comingSoon", !form.comingSoon)}
          />
        </div>
      </div>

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
