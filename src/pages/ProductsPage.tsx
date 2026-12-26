import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheck,
  FiX,
  FiShoppingBag,
  FiArrowRight,
  FiSliders,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { useAdmin } from "@/context/AdminContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { cn } from "@/lib/classNames";

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] as const },
} as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const cardItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.25, 0.1, 0.25, 1] as const } },
};

type ScopeOption = {
  id: string;
  label: string;
  desc: string;
  defaultIncluded: boolean;
};

const scopeOptions: ScopeOption[] = [
  {
    id: "counter",
    label: "Counter-Led Order Entry",
    desc: "Single or dual counter terminals with quick category lookup and custom item notes.",
    defaultIncluded: true,
  },
  {
    id: "cash_transfer",
    label: "Manual Payment Verification Ledger",
    desc: "Staff confirm cash in hand or check bank transfer receipt before marking ticket settled.",
    defaultIncluded: true,
  },
  {
    id: "reporting",
    label: "End-of-Day Shift & Audit Reports",
    desc: "Discrepancy-free daily reconciliation of collected money vs open balances.",
    defaultIncluded: true,
  },
  {
    id: "floor",
    label: "Floor Staff Tablet Entry",
    desc: "Waiters enter tickets tableside on mobile tablets without payment access.",
    defaultIncluded: false,
  },
  {
    id: "tables",
    label: "Multi-Zone Layout (Indoor & Patio)",
    desc: "Table assignments, indoor/outdoor designation, and active ticket grouping.",
    defaultIncluded: false,
  },
  {
    id: "inventory",
    label: "Basic Stock & Shift Audit",
    desc: "Track daily ingredient usage and end-of-shift cash drawer balance.",
    defaultIncluded: false,
  },
];

export function ProductsPage() {
  const { data } = useAdmin();
  const cafeProduct = data.product;
  const [selectedScopes, setSelectedScopes] = useState<Record<string, boolean>>(
    scopeOptions.reduce((acc, opt) => ({ ...acc, [opt.id]: opt.defaultIncluded }), {})
  );

  usePageMeta(
    "Products — Luba Technologies Group",
    "Luba Café is the flagship product of LUBA Software Solution. Café ordering, manual payment recording, and operational reporting — each deployment is its own isolated build and database.",
  );

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCount = Object.values(selectedScopes).filter(Boolean).length;

  return (
    <div className="w-full bg-white/40">
      {/* Product Hero Header */}
      <header className="w-full border-b border-[#A7B0BE] px-4 py-10 sm:px-10 sm:py-20 sm:py-28 lg:px-16 bg-architect-grid">
        <motion.div className="max-w-5xl" {...revealProps}>
          <SectionHeading
            as="h1"
            kicker="LUBA Software Solution"
            title={cafeProduct.name}
            lede={cafeProduct.lede}
            icon={<FiShoppingBag className="h-4 w-4" />}
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {cafeProduct.facts.map((fact) => (
              <div
                key={fact}
                className="flex items-center gap-3 rounded-xl border border-[#A7B0BE] bg-white/40 px-5 py-4 shadow-2xs"
              >
                <FiCheck className="h-5 w-5 text-[#0E2746] shrink-0" />
                <span className="text-sm font-bold text-[#0E2746]">{fact}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </header>

      {/* Interactive Deployment Scoping Tool */}
      <section className="w-full border-b border-[#A7B0BE] bg-white/40 px-4 py-10 sm:px-10 sm:py-20 sm:py-28 lg:px-16">
        <motion.div className="max-w-4xl" {...revealProps}>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A7B0BE] bg-white/40 px-4 py-1 text-xs font-bold tracking-widest uppercase text-[#0E2746]">
            <FiSliders className="h-3.5 w-3.5" />
            <span>Interactive Scoping Tool</span>
          </div>
          <h2 className="mt-4 font-sans text-2xl sm:text-4xl sm:text-5xl font-semibold text-[#0E2746]">
            Choose the operational scope for your build
          </h2>
          <p className="mt-3 text-lg text-[#0E2746]/75">
            Every Luba Café deployment is customized before compile. Toggle the modules that fit your venue's exact floor structure:
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-[1.3fr_0.9fr]">
          {/* Options grid */}
          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {scopeOptions.map((opt) => {
              const active = selectedScopes[opt.id];
              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  variants={cardItem}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleScope(opt.id)}
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition-all cursor-pointer",
                    active
                      ? "border-[#0E2746] bg-white/40 shadow-md"
                      : "border-[#A7B0BE] bg-white/40 hover:border-[#0E2746]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-sans font-bold text-base text-[#0E2746]">
                        {opt.label}
                      </span>
                      <div
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-md border-2 transition",
                          active
                            ? "bg-[#0E2746] border-[#0E2746] text-[#FFFFFF]"
                            : "border-[#A7B0BE] bg-white/40"
                        )}
                      >
                        {active && <FiCheck className="h-4 w-4" />}
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#0E2746]/75 font-medium">
                      {opt.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#A7B0BE]/40 text-[0.68rem] font-bold uppercase tracking-wider text-[#0E2746]">
                    {active ? "Active in Scope" : "Optional Add-on"}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Scope Summary Preview Box */}
          <div className="rounded-3xl border-2 border-[#0E2746] bg-[#0E2746] p-8 text-[#FFFFFF] flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#A7B0BE]/40 pb-4">
                <span className="text-xs font-sans uppercase tracking-widest text-[#A7B0BE]">
                  Deployment Blueprint
                </span>
                <span className="rounded-full border border-[#A7B0BE] px-3 py-0.5 font-sans text-xs text-[#FFFFFF]">
                  {selectedCount} Active Modules
                </span>
              </div>

              <h3 className="mt-6 font-sans text-3xl font-semibold text-[#FFFFFF]">
                Luba Café Build Spec
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B0BE]">
                Compiled into an isolated container deployment with its own database and your custom branding.
              </p>

              <div className="mt-8 space-y-3 font-sans text-xs">
                <div className="flex items-center justify-between py-2 border-b border-[#A7B0BE]/30">
                  <span className="text-[#A7B0BE]">Database Architecture:</span>
                  <span className="text-[#FFFFFF] font-bold">Dedicated Postgres</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#A7B0BE]/30">
                  <span className="text-[#A7B0BE]">Card Processing:</span>
                  <span className="text-[#FFFFFF]">None (Direct Ledger)</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#A7B0BE]/30">
                  <span className="text-[#A7B0BE]">License Model:</span>
                  <span className="text-[#FFFFFF]">Sovereign Deployment</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#A7B0BE]/30">
                  <span className="text-[#A7B0BE]">Per-Swipe Take:</span>
                  <span className="text-[#FFFFFF] font-bold">$0.00 (0% fees)</span>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#A7B0BE]/40">
              <Button to={paths.contact} variant="white" size="lg" className="w-full justify-center">
                <span>Inquire About This Blueprint</span>
                <FiArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Deep-Dive */}
      <section className="w-full px-4 py-10 sm:px-10 sm:py-20 sm:py-28 lg:px-16 border-b border-[#A7B0BE]">
        <motion.div {...revealProps}>
          <SectionHeading
            kicker="Product Capabilities"
            title="What Luba Café covers."
            lede="These are core product capabilities, not a generic promise that every café build includes every option. The foundation is ordering, recording verified payments, and operational reporting."
          />
        </motion.div>

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {cafeProduct.capabilities.map((capability) => (
            <motion.div
              key={capability.title}
              variants={cardItem}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-2xl border border-[#A7B0BE] bg-white/40 p-8 shadow-2xs hover:border-[#0E2746] hover:shadow-md transition-all"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] mb-5">
                <FiCheck className="h-5 w-5" />
              </div>
              <h3 className="font-sans text-2xl font-semibold text-[#0E2746]">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0E2746]/75 font-medium">
                {capability.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Architectural Boundaries */}
      <section className="w-full px-4 py-10 sm:px-10 sm:py-20 sm:py-28 lg:px-16 bg-white/40">
        <motion.div className="max-w-4xl" {...revealProps}>
          <SectionHeading
            kicker="Deliberate Boundaries"
            title="What it deliberately does not do."
            lede="Clear boundaries create stable, bulletproof software. Here is what Luba Café purposefully omits by design."
          />
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#0E2746] bg-white/40 p-8">
            <div className="flex items-center gap-2.5 text-lg font-bold text-[#0E2746]">
              <FiX className="h-6 w-6 text-[#0E2746]" />
              <span>No Credit Card Processing</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#0E2746]/80 font-medium">
              Card payments are strictly not part of Luba Café. The product does not charge cards, does not collect payment token data, and does not treat an unverified transfer as collected revenue.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#0E2746] bg-white/40 p-8">
            <div className="flex items-center gap-2.5 text-lg font-bold text-[#0E2746]">
              <FiX className="h-6 w-6 text-[#0E2746]" />
              <span>No Cross-Venue Shared Database</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#0E2746]/80 font-medium">
              A deployment never touches or reads another café's database. There are no shared multi-tenant tables, cross-customer queries, or platform-wide customer profiles.
            </p>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-start gap-4">
          <Button to={paths.contact} size="xl">
            <span>Inquire About A Venue Deployment</span>
            <FiArrowRight className="h-5 w-5" />
          </Button>
          <Button to={paths.services} variant="secondary" size="xl">
            View All Services
          </Button>
        </div>
      </section>
    </div>
  );
}
