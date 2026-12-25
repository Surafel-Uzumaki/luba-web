import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheckCircle,
  FiCoffee,
  FiDollarSign,
  FiShield,
  FiPlus,
  FiClock,
  FiUserCheck,
} from "react-icons/fi";
import { cn } from "@/lib/classNames";

type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
};

const SAMPLE_MENU: MenuItem[] = [
  { id: "1", name: "Double Shot Espresso", price: 3.5, category: "Espresso Bar" },
  { id: "2", name: "Oat Flat White", price: 4.8, category: "Espresso Bar" },
  { id: "3", name: "Cold Brew Reserve", price: 5.2, category: "Cold Brew" },
  { id: "4", name: "Butter Croissant", price: 3.8, category: "Artisan Bakery" },
  { id: "5", name: "Avocado Sourdough", price: 9.5, category: "Kitchen" },
];

export function LubaCafeDemo() {
  const [activeTab, setActiveTab] = useState<"pos" | "ledger" | "audit">("pos");
  const [ticketItems, setTicketItems] = useState<{ item: MenuItem; qty: number }[]>([
    { item: SAMPLE_MENU[1], qty: 2 },
    { item: SAMPLE_MENU[3], qty: 1 },
  ]);
  const [serviceLocation, setServiceLocation] = useState<"Indoor" | "Outdoor Patio">("Indoor");
  const [paymentStatus, setPaymentStatus] = useState<"open" | "cash_verified" | "transfer_verified">("open");
  const [auditLog, setAuditLog] = useState<string[]>([
    "14:02:10 - Dedicated isolated instance started",
    "14:05:32 - Table 4 ticket opened (Indoor seating)",
  ]);

  const subtotal = ticketItems.reduce((acc, curr) => acc + curr.item.price * curr.qty, 0);

  const addItem = (item: MenuItem) => {
    setTicketItems((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => (i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { item, qty: 1 }];
    });
    setPaymentStatus("open");
    setAuditLog((prev) => [`${new Date().toLocaleTimeString()} - Added ${item.name}`, ...prev.slice(0, 4)]);
  };

  const handleRecordPayment = (type: "cash" | "transfer") => {
    if (type === "cash") {
      setPaymentStatus("cash_verified");
      setAuditLog((prev) => [
        `${new Date().toLocaleTimeString()} - Verified Cash recorded ($${subtotal.toFixed(2)}) by Counter Manager`,
        ...prev.slice(0, 4),
      ]);
    } else {
      setPaymentStatus("transfer_verified");
      setAuditLog((prev) => [
        `${new Date().toLocaleTimeString()} - Verified Bank Transfer checked ($${subtotal.toFixed(2)})`,
        ...prev.slice(0, 4),
      ]);
    }
  };

  return (
    <div className="w-full max-w-full rounded-2xl border-2 border-[#0E2746] bg-white/40 shadow-2xl overflow-hidden text-[#0E2746]">
      {/* Terminal Top Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-[#A7B0BE] bg-[#0E2746] px-5 py-4 text-[#FFFFFF]">
          <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/40 text-[#0E2746] font-bold">
            <FiCoffee className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans font-bold text-base tracking-tight text-[#FFFFFF]">
                Luba Café Terminal
              </span>
            </div>
            <p className="text-[0.68rem] text-[#A7B0BE]">Single-Tenant Isolated Architecture</p>
          </div>
        </div>
      </div>

      {/* Tabs — scrollable on mobile */}
      <div className="flex border-b border-[#A7B0BE] bg-white/40 px-4 pt-3 overflow-x-auto scrollbar-hide">
        <div className="flex min-w-max">
        <button
          onClick={() => setActiveTab("pos")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t-lg transition border-t border-x cursor-pointer",
            activeTab === "pos"
              ? "bg-[#0E2746] text-[#FFFFFF] border-[#0E2746] -mb-px"
              : "border-transparent text-[#0E2746]/70 hover:text-[#0E2746]"
          )}
        >
          <FiCoffee className="h-3.5 w-3.5" />
          <span>POS Terminal</span>
        </button>
        <button
          onClick={() => setActiveTab("ledger")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t-lg transition border-t border-x cursor-pointer",
            activeTab === "ledger"
              ? "bg-[#0E2746] text-[#FFFFFF] border-[#0E2746] -mb-px"
              : "border-transparent text-[#0E2746]/70 hover:text-[#0E2746]"
          )}
        >
          <FiDollarSign className="h-3.5 w-3.5" />
          <span>Payment Recording</span>
        </button>
        <button
          onClick={() => setActiveTab("audit")}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-t-lg transition border-t border-x cursor-pointer",
            activeTab === "audit"
              ? "bg-[#0E2746] text-[#FFFFFF] border-[#0E2746] -mb-px"
              : "border-transparent text-[#0E2746]/70 hover:text-[#0E2746]"
          )}
        >
          <FiShield className="h-3.5 w-3.5" />
          <span>Audit Ledger</span>
        </button>
        </div>
      </div>

      {/* Tab Contents */}
      <div className="p-5 sm:p-6 bg-white/40">
        <AnimatePresence mode="wait">
          {activeTab === "pos" && (
            <motion.div
              key="pos"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="grid gap-6 grid-cols-1 sm:grid-cols-[1.1fr_1.2fr]"
            >
              {/* Menu items picker */}
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#0E2746] mb-3">
                  Select Item to Add
                </p>
                <div className="space-y-2">
                  {SAMPLE_MENU.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => addItem(item)}
                      className="w-full flex items-center justify-between rounded-xl border border-[#A7B0BE] bg-white/40 px-3.5 py-2.5 text-left text-xs transition hover:border-[#0E2746] hover:bg-[#0E2746] hover:text-[#FFFFFF] group cursor-pointer"
                    >
                      <div>
                        <span className="font-bold text-sm tracking-tight">{item.name}</span>
                        <span className="block text-[0.68rem] text-[#A7B0BE] group-hover:text-[#FFFFFF]/70">
                          {item.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 font-sans font-bold">
                        <span>${item.price.toFixed(2)}</span>
                        <FiPlus className="h-4 w-4" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Ticket Display */}
              <div className="flex flex-col justify-between rounded-xl border-2 border-[#0E2746] bg-white/40 p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between border-b border-[#A7B0BE] pb-3">
                    <div>
                      <span className="font-sans text-sm font-bold text-[#0E2746]">TICKET #1084</span>
                      <span className="block text-xs text-[#A7B0BE] font-medium">Floor Staff: Sarah M.</span>
                    </div>

                    {/* Indoor / Outdoor toggle */}
                    <div className="flex rounded-lg border border-[#A7B0BE] bg-white/40 p-0.5 text-xs font-bold">
                      <button
                        onClick={() => setServiceLocation("Indoor")}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition cursor-pointer",
                          serviceLocation === "Indoor"
                            ? "bg-[#0E2746] text-[#FFFFFF]"
                            : "text-[#0E2746]"
                        )}
                      >
                        Indoor
                      </button>
                      <button
                        onClick={() => setServiceLocation("Outdoor Patio")}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition cursor-pointer",
                          serviceLocation === "Outdoor Patio"
                            ? "bg-[#0E2746] text-[#FFFFFF]"
                            : "text-[#0E2746]"
                        )}
                      >
                        Patio
                      </button>
                    </div>
                  </div>

                  {/* List of items */}
                  <div className="mt-3 max-h-40 overflow-y-auto space-y-2 pr-1">
                    {ticketItems.map((entry, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-xs py-1.5 border-b border-[#A7B0BE]/40 font-sans"
                      >
                        <span className="text-[#0E2746] font-semibold">
                          {entry.qty}x {entry.item.name}
                        </span>
                        <span className="font-bold text-[#0E2746]">
                          ${(entry.item.price * entry.qty).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtotal & Status */}
                <div className="mt-4 border-t border-[#A7B0BE] pt-3">
                  <div className="flex items-center justify-between text-base font-bold text-[#0E2746]">
                    <span>Total Amount</span>
                    <span className="font-sans text-xl">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wider border",
                        paymentStatus === "open"
                          ? "bg-white/40 text-[#0E2746] border-[#A7B0BE]"
                          : "bg-[#0E2746] text-[#FFFFFF] border-[#0E2746]"
                      )}
                    >
                      <FiClock className="h-3 w-3" />
                      {paymentStatus === "open"
                        ? "OPEN / UNPAID"
                        : paymentStatus === "cash_verified"
                        ? "PAID (VERIFIED CASH)"
                        : "PAID (VERIFIED TRANSFER)"}
                    </span>

                    <button
                      onClick={() => setActiveTab("ledger")}
                      className="text-xs font-bold text-[#0E2746] underline hover:text-[#0E2746]/80 cursor-pointer"
                    >
                      Record Payment &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "ledger" && (
            <motion.div
              key="ledger"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="space-y-4"
            >
              <div className="rounded-xl border border-[#A7B0BE] bg-white/40 p-5">
                <div className="flex items-center justify-between border-b border-[#A7B0BE] pb-3">
                  <div>
                    <p className="text-xs font-bold text-[#0E2746] uppercase tracking-wider">
                      Ticket Balance to Settle
                    </p>
                    <p className="font-sans text-3xl font-bold text-[#0E2746]">${subtotal.toFixed(2)}</p>
                  </div>
                  <span className="text-right text-xs text-[#A7B0BE] font-medium leading-tight">
                    Strict manual record.
                    <br />
                    No automated card debit.
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <button
                    onClick={() => handleRecordPayment("cash")}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border-2 p-4 font-bold text-xs uppercase tracking-wider transition cursor-pointer",
                      paymentStatus === "cash_verified"
                        ? "bg-[#0E2746] text-[#FFFFFF] border-[#0E2746]"
                        : "bg-white/40 text-[#0E2746] border-[#A7B0BE] hover:border-[#0E2746]"
                    )}
                  >
                    <FiDollarSign className="h-4 w-4" />
                    <span>Record Verified Cash Received</span>
                  </button>

                  <button
                    onClick={() => handleRecordPayment("transfer")}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border-2 p-4 font-bold text-xs uppercase tracking-wider transition cursor-pointer",
                      paymentStatus === "transfer_verified"
                        ? "bg-[#0E2746] text-[#FFFFFF] border-[#0E2746]"
                        : "bg-white/40 text-[#0E2746] border-[#A7B0BE] hover:border-[#0E2746]"
                    )}
                  >
                    <FiUserCheck className="h-4 w-4" />
                    <span>Confirm Verified Bank Transfer</span>
                  </button>
                </div>
              </div>

              {paymentStatus !== "open" && (
                <div className="flex items-center gap-2 rounded-lg bg-[#0E2746] p-3 text-xs text-[#FFFFFF] font-semibold">
                  <FiCheckCircle className="h-4 w-4 text-[#A7B0BE] shrink-0" />
                  <span>
                    Payment of ${subtotal.toFixed(2)} verified and recorded in the sovereign ledger.
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "audit" && (
            <motion.div
              key="audit"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="space-y-4"
            >
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-[#A7B0BE] bg-white/40 p-3">
                  <span className="block text-[0.65rem] uppercase font-bold text-[#A7B0BE]">Verified Cash</span>
                  <span className="font-sans text-base font-bold text-[#0E2746]">$312.50</span>
                </div>
                <div className="rounded-xl border border-[#A7B0BE] bg-white/40 p-3">
                  <span className="block text-[0.65rem] uppercase font-bold text-[#A7B0BE]">Bank Transfers</span>
                  <span className="font-sans text-base font-bold text-[#0E2746]">$485.00</span>
                </div>
                <div className="rounded-xl border border-[#0E2746] bg-[#0E2746] p-3 text-[#FFFFFF]">
                  <span className="block text-[0.65rem] uppercase font-bold text-[#A7B0BE]">Card Cuts / Fees</span>
                  <span className="font-sans text-base font-bold text-[#FFFFFF]">$0.00 (0%)</span>
                </div>
              </div>

              <div className="rounded-xl border border-[#A7B0BE] bg-[#0E2746] p-4 text-[#FFFFFF] font-sans text-xs leading-relaxed">
                <p className="text-[#A7B0BE] border-b border-[#A7B0BE]/40 pb-1.5 mb-2 flex items-center justify-between">
                  <span>REAL-TIME AUDIT LOG</span>
                  <span>ISOLATED POSTGRES</span>
                </p>
                {auditLog.map((log, i) => (
                  <p key={i} className="text-[#FFFFFF] truncate">
                    &gt; {log}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
