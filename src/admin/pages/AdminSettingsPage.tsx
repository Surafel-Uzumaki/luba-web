import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { FiDownload, FiEye, FiEyeOff, FiKey, FiRefreshCw, FiAlertTriangle, FiUpload } from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import {
  AdminButton,
  AdminPage,
  ConfirmButton,
  Field,
  Panel,
  TextInput,
} from "@/admin/components/AdminUI";

export function AdminSettingsPage() {
  const { changePassword, resetToDefaults, exportContent, importContent } = useAdmin();
  const navigate = useNavigate();

  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState<
    { type: "success" | "error"; text: string } | null
  >(null);
  const [pending, setPending] = useState(false);
  const [portMessage, setPortMessage] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const handleDownload = () => {
    const blob = new Blob([exportContent()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `luba-content-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setPortMessage("Content JSON downloaded.");
  };

  const handleImport = async (file: File) => {
    const text = await file.text();
    const ok = importContent(text);
    setPortMessage(
      ok ? "Content imported and applied to the site." : "Import failed: the file is not valid content JSON.",
    );
    if (fileInput.current) fileInput.current.value = "";
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setMessage(null);
    const result = await changePassword(currentPass, newPass, confirmPass);
    setPending(false);
    if (result.ok) {
      setMessage({ type: "success", text: "Password updated for this browser." });
      setCurrentPass("");
      setNewPass("");
      setConfirmPass("");
    } else {
      setMessage({ type: "error", text: result.message });
    }
  };

  const handleReset = () => {
    resetToDefaults();
    navigate("/admin/login", { replace: true });
  };

  return (
    <AdminPage
      title="Settings"
      description="Admin credential for this browser and content reset for the whole panel."
    >
      <Panel title="Admin password" description="Applies to this browser only; the shipped digest remains the fallback.">
        <form onSubmit={handleChangePassword} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Current password">
              <TextInput
                type={show ? "text" : "password"}
                value={currentPass}
                autoComplete="current-password"
                onChange={(e) => setCurrentPass(e.target.value)}
                required
              />
            </Field>
            <Field label="New password" hint="Minimum 8 characters.">
              <TextInput
                type={show ? "text" : "password"}
                value={newPass}
                autoComplete="new-password"
                onChange={(e) => setNewPass(e.target.value)}
                required
              />
            </Field>
            <Field label="Confirm new password">
              <TextInput
                type={show ? "text" : "password"}
                value={confirmPass}
                autoComplete="new-password"
                onChange={(e) => setConfirmPass(e.target.value)}
                required
              />
            </Field>
            <div className="flex items-end gap-3">
              <AdminButton type="submit" disabled={pending}>
                <FiKey className="h-4 w-4" />
                {pending ? "Updating…" : "Update password"}
              </AdminButton>
              <AdminButton
                type="button"
                variant="secondary"
                onClick={() => setShow((v) => !v)}
                aria-pressed={show}
              >
                {show ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                {show ? "Hide values" : "Show values"}
              </AdminButton>
            </div>
          </div>

          {message && (
            <p
              role="status"
              className={
                message.type === "success"
                  ? "text-xs font-semibold text-emerald-700"
                  : "text-xs font-semibold text-red-600"
              }
            >
              {message.text}
            </p>
          )}
        </form>
      </Panel>

      <Panel
        title="Content portability"
        description="Export the current content as JSON to keep it in the repository, or import a previously exported file."
      >
        <div className="flex flex-wrap items-center gap-3">
          <AdminButton variant="secondary" onClick={handleDownload}>
            <FiDownload className="h-4 w-4" />
            Download content JSON
          </AdminButton>
          <AdminButton variant="secondary" onClick={() => fileInput.current?.click()}>
            <FiUpload className="h-4 w-4" />
            Import content JSON
          </AdminButton>
          <input
            ref={fileInput}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleImport(file);
            }}
          />
        </div>
        {portMessage && (
          <p role="status" className="mt-3 text-xs font-semibold text-[#0E2746]/60">
            {portMessage}
          </p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-[#0E2746]/45">
          Content lives in this browser's localStorage. Exporting and committing the JSON to the
          repository is what makes an edit permanent for every visitor.
        </p>
      </Panel>

      <Panel
        tone="danger"
        title="Reset content"
        description="Clears every stored edit and the replacement password, then signs you out."
      >
        <div className="flex items-start gap-4">
          <FiAlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
          <p className="text-xs leading-relaxed text-red-700/80">
            All services, divisions, projects, product copy, hero text, site details, and course
            tracks return to the content shipped in the codebase. This cannot be undone.
          </p>
          <ConfirmButton onConfirm={handleReset}>
            <FiRefreshCw className="h-4 w-4" />
            Reset all content
          </ConfirmButton>
        </div>
      </Panel>

      <Panel title="Storage notes">
        <dl className="divide-y divide-[#A7B0BE]/30 text-sm">
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="font-medium text-[#0E2746]/60">Content</dt>
            <dd className="text-right text-[#0E2746]/80">
              Browser localStorage, applied instantly to this browser
            </dd>
          </div>
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="font-medium text-[#0E2746]/60">Session</dt>
            <dd className="text-right text-[#0E2746]/80">
              sessionStorage; signing in again is required after the tab closes
            </dd>
          </div>
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="font-medium text-[#0E2746]/60">Password</dt>
            <dd className="text-right text-[#0E2746]/80">
              Stored as a SHA-256 digest, never as plaintext
            </dd>
          </div>
        </dl>
      </Panel>
    </AdminPage>
  );
}
