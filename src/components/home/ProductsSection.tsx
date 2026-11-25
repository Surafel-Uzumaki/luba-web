import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiBarChart2,
  FiUsers,
  FiShield,
  FiDatabase,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { cafeProduct } from "@/data/products";

const capabilityIcons = [
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiBarChart2,
  FiUsers,
];

export function ProductsSection() {
  return (
    <section className="w-full border-t border-[#A7B0BE] bg-white/40 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        {/* Left Column: Heading and Core Commitments */}
        <div>
          <SectionHeading
            kicker=""
            title={cafeProduct.name}
            lede={cafeProduct.summary}
            icon={<FiShoppingBag className="h-4 w-4" />}
          />

          <div className="mt-8 space-y-6">
            <p className="text-lg leading-relaxed text-[#0E2746]/80">
              {cafeProduct.lede}
            </p>

            {/* Core Delivery Facts */}
            <div className="rounded-2xl border-2 border-[#0E2746] bg-white/40 p-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0E2746] flex items-center gap-2">
                <FiShield className="h-4 w-4" />
                Architectural Commitments
              </span>
              <ul className="space-y-3">
                {cafeProduct.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3 text-sm text-[#0E2746]">
                    <FiCheckCircle className="h-4 w-4 text-[#0E2746] mt-0.5 shrink-0" />
                    <span className="font-semibold">{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Button to={paths.products} size="lg" className="group">
                <span>Explore Full Product Specifications</span>
                <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column: Capabilities Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {cafeProduct.capabilities.map((cap, index) => {
            const Icon = capabilityIcons[index % capabilityIcons.length];
            return (
              <motion.div
                key={cap.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.15 }}
                className="rounded-2xl border border-[#A7B0BE] bg-white/40 p-6 shadow-2xs hover:border-[#0E2746] hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] group-hover:bg-[#0E2746] transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-sans text-xl font-semibold text-[#0E2746]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#0E2746]/75 font-medium">
                    {cap.text}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Architectural isolation callout card */}
          <div className="rounded-2xl border-2 border-[#0E2746] bg-[#0E2746] p-6 text-[#FFFFFF] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-wider text-[#A7B0BE]">
                <FiDatabase className="h-4 w-4" />
                <span>DATA SOVEREIGNTY</span>
              </div>
              <h3 className="mt-3 font-sans text-2xl font-semibold text-[#FFFFFF]">
                Zero Shared Tenants
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A7B0BE]">
                Each café runs with its own build files, runtime container, and dedicated PostgreSQL database.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#A7B0BE]/40 text-[0.72rem] text-[#A7B0BE] font-sans">
              NO CROSS-CAFÉ LEAK IS MATHEMATICALLY POSSIBLE.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
