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
import { useAdmin } from "@/context/AdminContext";

const capabilityIcons = [
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiBarChart2,
  FiUsers,
];

export function ProductsSection() {
  const { data } = useAdmin();
  const cafeProduct = data.product;

  return (
    <section className="w-full border-t border-[#A7B0BE] bg-white/40 px-4 py-10 sm:px-10 sm:py-20 sm:py-28 lg:px-16">
      <div className="grid grid-cols-1 gap-10 lg:gap-16 lg:grid-cols-[1fr_1.3fr] lg:items-start">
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
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {cafeProduct.capabilities.map((cap, index) => {
            const Icon = capabilityIcons[index % capabilityIcons.length];
            return (
              <motion.div
                key={cap.title}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.25, 0.1, 0.25, 1] } },
                }}
                whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(14,39,70,0.12)" }}
                transition={{ duration: 0.2 }}
                className="shine-effect rounded-2xl border border-[#A7B0BE] bg-white/40 p-6 shadow-sm hover:border-[#0E2746] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] group-hover:scale-110 transition-transform duration-200">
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
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.25, 0.1, 0.25, 1] } },
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border-2 border-[#0E2746] bg-[#0E2746] p-6 text-[#FFFFFF] flex flex-col justify-between shadow-lg"
          >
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
