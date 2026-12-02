import { useState } from "react";
import { FiSave, FiPlus, FiTrash2, FiEdit2, FiX } from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";
import type { MutableProduct } from "@/contexts/AdminContext";

type Capability = { title: string; text: string };

export function AdminProductsPage() {
  const { data, updateProduct } = useAdmin();
  const [product, setProduct] = useState<MutableProduct>({ ...data.product });
  const [caps, setCaps] = useState<Capability[]>([...data.product.capabilities]);
  const [facts, setFacts] = useState<string[]>([...data.product.facts]);
  const [delivery, setDelivery] = useState<string[]>([...data.product.delivery]);
  const [saved, setSaved] = useState(false);
  const [editingCap, setEditingCap] = useState<number | null>(null);
  const [capForm, setCapForm] = useState<Capability>({ title: "", text: "" });

  const handleSave = () => {
    const updated: MutableProduct = { ...product, capabilities: caps, facts, delivery };
    updateProduct(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const startEditCap = (i: number) => { setCapForm({ ...caps[i] }); setEditingCap(i); };
  const saveCap = () => {
    if (editingCap === null) return;
    const updated = caps.map((c, i) => (i === editingCap ? capForm : c));
    setCaps(updated);
    setEditingCap(null);
  };
  const addCap = () => setCaps([...caps, { title: "New Capability", text: "Description here." }]);
  const delCap = (i: number) => setCaps(caps.filter((_, ci) => ci !== i));

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0E2746]">Products</h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">Edit Luba Café product details</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm font-semibold text-green-600">✓ Saved</span>}
          <button onClick={handleSave} className="inline-flex items-center gap-2 rounded-xl bg-[#0E2746] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0E2746]/90 transition-all shadow-md">
            <FiSave className="h-4 w-4" />Save All
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Core info */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-[#0E2746]">Core Info</h2>
          {(["name", "summary", "lede"] as const).map((key) => (
            <div key={key}>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#0E2746]/60 mb-1.5">{key}</label>
              {key === "lede" ? (
                <textarea rows={3} value={product[key]} onChange={(e) => setProduct({ ...product, [key]: e.target.value })}
                  className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none" />
              ) : (
                <input type="text" value={product[key]} onChange={(e) => setProduct({ ...product, [key]: e.target.value })}
                  className="w-full rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
              )}
            </div>
          ))}
        </div>

        {/* Facts */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#0E2746]">Architectural Facts</h2>
            <button onClick={() => setFacts([...facts, "New fact."])}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#A7B0BE] px-3 py-1.5 text-xs font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
              <FiPlus className="h-3.5 w-3.5" />Add
            </button>
          </div>
          <div className="space-y-2">
            {facts.map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="text" value={f} onChange={(e) => setFacts(facts.map((x, xi) => xi === i ? e.target.value : x))}
                  className="flex-1 rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                <button onClick={() => setFacts(facts.filter((_, fi) => fi !== i))}
                  className="p-2 rounded-lg hover:bg-red-50 text-[#A7B0BE] hover:text-red-500 transition-colors">
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#0E2746]">Delivery Items</h2>
            <button onClick={() => setDelivery([...delivery, "New delivery item"])}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#A7B0BE] px-3 py-1.5 text-xs font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
              <FiPlus className="h-3.5 w-3.5" />Add
            </button>
          </div>
          <div className="space-y-2">
            {delivery.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="text" value={d} onChange={(e) => setDelivery(delivery.map((x, xi) => xi === i ? e.target.value : x))}
                  className="flex-1 rounded-xl border border-[#A7B0BE] bg-[#f4f6f9] px-4 py-2.5 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                <button onClick={() => setDelivery(delivery.filter((_, di) => di !== i))}
                  className="p-2 rounded-lg hover:bg-red-50 text-[#A7B0BE] hover:text-red-500 transition-colors">
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="rounded-2xl border border-[#A7B0BE] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-[#0E2746]">Capabilities</h2>
            <button onClick={addCap}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#A7B0BE] px-3 py-1.5 text-xs font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
              <FiPlus className="h-3.5 w-3.5" />Add
            </button>
          </div>
          <div className="space-y-3">
            {caps.map((cap, i) => (
              <div key={i} className="rounded-xl border border-[#A7B0BE] overflow-hidden">
                {editingCap === i ? (
                  <div className="p-4 space-y-3">
                    <input type="text" value={capForm.title} onChange={(e) => setCapForm({ ...capForm, title: e.target.value })}
                      placeholder="Title"
                      className="w-full rounded-lg border border-[#A7B0BE] bg-[#f4f6f9] px-3 py-2 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all" />
                    <textarea rows={2} value={capForm.text} onChange={(e) => setCapForm({ ...capForm, text: e.target.value })}
                      placeholder="Description"
                      className="w-full rounded-lg border border-[#A7B0BE] bg-[#f4f6f9] px-3 py-2 text-sm text-[#0E2746] focus:outline-none focus:border-[#0E2746] transition-all resize-none" />
                    <div className="flex gap-2">
                      <button onClick={saveCap} className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E2746] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0E2746]/90 transition-all">
                        <FiSave className="h-3.5 w-3.5" />Save
                      </button>
                      <button onClick={() => setEditingCap(null)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#A7B0BE] px-3.5 py-2 text-xs font-semibold text-[#0E2746] hover:bg-[#f4f6f9] transition-all">
                        <FiX className="h-3.5 w-3.5" />Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm text-[#0E2746]">{cap.title}</div>
                      <div className="text-xs text-[#0E2746]/65 mt-0.5">{cap.text}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => startEditCap(i)} className="p-1.5 rounded-lg hover:bg-[#f4f6f9] text-[#A7B0BE] hover:text-[#0E2746] transition-colors">
                        <FiEdit2 className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => delCap(i)} className="p-1.5 rounded-lg hover:bg-red-50 text-[#A7B0BE] hover:text-red-500 transition-colors">
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
