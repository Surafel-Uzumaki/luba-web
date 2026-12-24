import { useState } from "react";
import {
  FiInstagram, FiLinkedin, FiTwitter, FiYoutube,
  FiFacebook, FiPlus, FiSave, FiTrash2, FiX,
} from "react-icons/fi";
import {
  FaTelegram, FaWhatsapp, FaTiktok,
} from "react-icons/fa";
import { useAdmin } from "@/context/AdminContext";
import type { SocialLink } from "@/context/AdminContext";
import {
  AdminButton,
  AdminPage,
  Badge,
  Field,
  IconButton,
  Panel,
  SaveState,
  TextInput,
} from "@/admin/components/AdminUI";
import { useSavedFeedback } from "@/admin/components/adminHooks";

type Platform = SocialLink["platform"];

const PLATFORM_META: Record<Platform, { label: string; icon: React.ElementType; color: string; placeholder: string }> = {
  instagram: { label: "Instagram",  icon: FiInstagram, color: "bg-gradient-to-br from-purple-500 to-pink-500",    placeholder: "https://instagram.com/yourhandle" },
  telegram:  { label: "Telegram",   icon: FaTelegram,  color: "bg-[#2AABEE]",                                     placeholder: "https://t.me/yourhandle" },
  whatsapp:  { label: "WhatsApp",   icon: FaWhatsapp,  color: "bg-[#25D366]",                                     placeholder: "https://wa.me/251930181328" },
  tiktok:    { label: "TikTok",     icon: FaTiktok,    color: "bg-[#010101]",                                     placeholder: "https://tiktok.com/@yourhandle" },
  linkedin:  { label: "LinkedIn",   icon: FiLinkedin,  color: "bg-[#0A66C2]",                                     placeholder: "https://linkedin.com/company/yourname" },
  twitter:   { label: "X / Twitter",icon: FiTwitter,   color: "bg-[#1DA1F2]",                                     placeholder: "https://twitter.com/yourhandle" },
  youtube:   { label: "YouTube",    icon: FiYoutube,   color: "bg-[#FF0000]",                                     placeholder: "https://youtube.com/@yourchannel" },
  facebook:  { label: "Facebook",   icon: FiFacebook,  color: "bg-[#1877F2]",                                     placeholder: "https://facebook.com/yourpage" },
  other:     { label: "Other",      icon: FiPlus,      color: "bg-slate-500",                                     placeholder: "https://..." },
};

const PLATFORM_OPTIONS: Platform[] = [
  "instagram", "telegram", "whatsapp", "tiktok",
  "linkedin", "twitter", "youtube", "facebook", "other",
];

const EMPTY: Omit<SocialLink, "id"> = {
  platform: "instagram",
  label: "",
  url: "",
  handle: "",
  enabled: true,
};

export function AdminSocialsPage() {
  const { data, updateSocials } = useAdmin();
  const [socials, setSocials] = useState<SocialLink[]>(data.socials);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<SocialLink>({ id: "", ...EMPTY });
  const { saved, notify } = useSavedFeedback();

  const commit = (next: SocialLink[]) => {
    setSocials(next);
    updateSocials(next);
    notify();
  };

  const startEdit = (s: SocialLink) => { setForm({ ...s }); setEditing(s.id); };
  const startNew  = () => {
    const id = `social-${Date.now()}`;
    setForm({ id, ...EMPTY });
    setEditing("__new__");
  };
  const cancel = () => setEditing(null);

  const save = () => {
    if (!form.url.trim()) return;
    const next =
      editing === "__new__"
        ? [...socials, form]
        : socials.map((s) => (s.id === form.id ? form : s));
    commit(next);
    setEditing(null);
  };

  const toggle = (id: string) =>
    commit(socials.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));

  const remove = (id: string) => {
    commit(socials.filter((s) => s.id !== id));
    if (editing === id) setEditing(null);
  };

  const enabledCount = socials.filter((s) => s.enabled && s.url).length;

  return (
    <AdminPage
      title="Social media"
      description="Manage every social channel. Enabled channels with a URL appear in the footer and contact page."
      actions={
        <>
          <SaveState saved={saved} />
          <AdminButton onClick={startNew}>
            <FiPlus className="h-4 w-4" />
            Add channel
          </AdminButton>
        </>
      }
    >
      {editing === "__new__" && (
        <Panel title="New social channel">
          <SocialForm form={form} setForm={setForm} onSave={save} onCancel={cancel} isNew />
        </Panel>
      )}

      <Panel
        title="Channels"
        description={`${enabledCount} active channel${enabledCount !== 1 ? "s" : ""} shown on the site.`}
      >
        {socials.length === 0 && (
          <p className="py-6 text-center text-sm text-slate-400">
            No channels yet. Add one above.
          </p>
        )}
        <ul className="-mx-5 -mb-5">
          {socials.map((social) => {
            const meta = PLATFORM_META[social.platform];
            const Icon = meta.icon;

            if (editing === social.id) {
              return (
                <li key={social.id} className="border-t border-slate-100 px-5 py-4 first:border-t-0">
                  <SocialForm form={form} setForm={setForm} onSave={save} onCancel={cancel} />
                </li>
              );
            }

            return (
              <li
                key={social.id}
                className={`flex items-center gap-4 border-t border-slate-100 px-5 py-3.5 first:border-t-0 ${
                  !social.enabled || !social.url ? "opacity-50" : ""
                }`}
              >
                {/* Platform icon */}
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${meta.color}`}>
                  <Icon className="h-4 w-4" />
                </span>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800">
                      {social.label || meta.label}
                    </span>
                    {social.enabled && social.url
                      ? <Badge tone="live">Active</Badge>
                      : <Badge tone="soon">{!social.url ? "No URL" : "Hidden"}</Badge>
                    }
                  </div>
                  {social.handle && (
                    <p className="mt-0.5 truncate text-xs text-slate-400">{social.handle}</p>
                  )}
                  {social.url && (
                    <p className="mt-0.5 truncate text-xs text-slate-400">{social.url}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => toggle(social.id)}
                    className={`rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold transition-colors ${
                      social.enabled
                        ? "border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    }`}
                  >
                    {social.enabled ? "Hide" : "Show"}
                  </button>
                  <IconButton label="Edit" onClick={() => startEdit(social)}>
                    <FiSave className="hidden" />
                    ✎
                  </IconButton>
                  <IconButton label="Delete" tone="danger" onClick={() => remove(social.id)}>
                    <FiTrash2 className="h-4 w-4" />
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel title="Preview" description="How enabled channels appear in the footer.">
        <div className="flex flex-wrap gap-3">
          {socials.filter((s) => s.enabled && s.url).length === 0 && (
            <p className="text-sm text-slate-400">No active channels to preview.</p>
          )}
          {socials
            .filter((s) => s.enabled && s.url)
            .map((social) => {
              const meta = PLATFORM_META[social.platform];
              const Icon = meta.icon;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:shadow"
                >
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${meta.color}`}>
                    <Icon className="h-3 w-3" />
                  </span>
                  {social.label || meta.label}
                  {social.handle && (
                    <span className="text-slate-400">{social.handle}</span>
                  )}
                </a>
              );
            })}
        </div>
      </Panel>
    </AdminPage>
  );
}

function SocialForm({
  form,
  setForm,
  onSave,
  onCancel,
  isNew = false,
}: {
  form: SocialLink;
  setForm: (f: SocialLink) => void;
  onSave: () => void;
  onCancel: () => void;
  isNew?: boolean;
}) {
  const meta = PLATFORM_META[form.platform];

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Platform">
          <select
            value={form.platform}
            onChange={(e) => {
              const platform = e.target.value as Platform;
              const m = PLATFORM_META[platform];
              setForm({
                ...form,
                platform,
                label: m.label,
              });
            }}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-[#0E2746]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E2746]/10"
          >
            {PLATFORM_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {PLATFORM_META[p].label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Display label" hint="Shown next to the icon on the site.">
          <TextInput
            value={form.label}
            placeholder={meta.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
          />
        </Field>

        <Field label="URL" className="sm:col-span-2">
          <TextInput
            type="url"
            value={form.url}
            placeholder={meta.placeholder}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
          />
        </Field>

        <Field label="Handle / username" hint="e.g. @luba_technologies — shown as a subtitle.">
          <TextInput
            value={form.handle}
            placeholder="@yourhandle"
            onChange={(e) => setForm({ ...form, handle: e.target.value })}
          />
        </Field>

        <Field label="Visibility">
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              role="switch"
              aria-checked={form.enabled}
              onClick={() => setForm({ ...form, enabled: !form.enabled })}
              className={`inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                form.enabled
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              <span className={`relative inline-block h-3.5 w-6 rounded-full transition-colors ${
                form.enabled ? "bg-emerald-400" : "bg-slate-300"
              }`}>
                <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white shadow-sm transition-all duration-200 ${
                  form.enabled ? "left-3" : "left-1"
                }`} />
              </span>
              {form.enabled ? "Visible on site" : "Hidden"}
            </button>
          </div>
        </Field>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-100 pt-4">
        <AdminButton onClick={onSave} disabled={!form.url.trim()}>
          <FiSave className="h-4 w-4" />
          {isNew ? "Add channel" : "Save changes"}
        </AdminButton>
        <AdminButton variant="secondary" onClick={onCancel}>
          <FiX className="h-4 w-4" />
          Cancel
        </AdminButton>
      </div>
    </div>
  );
}
