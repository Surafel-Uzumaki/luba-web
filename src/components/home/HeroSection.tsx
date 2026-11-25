import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiShield,
  FiLayers,
  FiMail,
  FiBookOpen,
  FiCoffee,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { paths } from "@/config/routePaths";
import { site } from "@/config/site";
import { staggerContainer, statReveal } from "@/lib/motionVariants";
import { LubaCafeDemo } from "./LubaCafeDemo";

export function HeroSection() {
  return (
    <section className="relative w-full border-b border-[#A7B0BE] bg-white/55 overflow-hidden">
      {/* Precision subtle grid */}
      <div className="absolute inset-0 bg-architect-grid pointer-events-none opacity-40" />

      {/* Main Full-Width Hero Container */}
      <div className="relative w-full px-6 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          {/* Left Column: Bold Typography & Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col justify-center"
          >
            {/* Huge Confident Display Headline */}
            <h1 className="mt-6 font-sans text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#0E2746] leading-[1.03]">
              Technology that works for the people running it.
            </h1>

            {/* Narrative Sub-Lede */}
            <p className="mt-6 text-xl sm:text-2xl font-normal leading-relaxed text-[#0E2746]/85 max-w-2xl">
              {site.statement}
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#0E2746]/75 max-w-2xl font-medium">
              From virtual education and floor software to offensive security and creative media — every division of Luba Technologies Group is built to give clients ownership, not dependency.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button to={paths.products} size="xl" className="group">
                <span>Explore {site.productName}</span>
                <FiArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>

              <Button to={paths.contact} variant="secondary" size="xl">
                <FiMail className="h-5 w-5" />
                <span>Get In Touch</span>
              </Button>
            </div>

            {/* Four-Division Pillar Matrix */}
            <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4 border-t border-[#A7B0BE] pt-8">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                  <FiBookOpen className="h-4 w-4" />
                  <span>LUBA Learn</span>
                </div>
                <p className="mt-2 text-xs text-[#0E2746]/75 leading-relaxed">
                  Virtual courses in Cybersecurity, Full-Stack Dev, Graphic Design, and Digital Marketing for youth (15+) and professionals.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                  <FiCoffee className="h-4 w-4" />
                  <span>LUBA Software</span>
                </div>
                <p className="mt-2 text-xs text-[#0E2746]/75 leading-relaxed">
                  Single-tenant floor ordering software — owned and deployed by the client. Flagship product: Luba Café.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                  <FiShield className="h-4 w-4" />
                  <span>LUBA Cyber</span>
                </div>
                <p className="mt-2 text-xs text-[#0E2746]/75 leading-relaxed">
                  Penetration testing and security assessments for web apps, networks, and infrastructure.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                  <FiLayers className="h-4 w-4" />
                  <span>LUBA Media</span>
                </div>
                <p className="mt-2 text-xs text-[#0E2746]/75 leading-relaxed">
                  Brand identity, graphic design, video production, and social media management — end to end.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Live Interactive Simulator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full"
          >
            <LubaCafeDemo />
          </motion.div>
        </div>
      </div>

      {/* Edge-to-Edge Architectural Metrics Strip */}
      <div className="w-full border-t border-[#A7B0BE]/60 bg-white/55 px-6 py-12 sm:px-10 lg:px-16">
        <motion.div
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={statReveal} className="border-l-2 border-[#0E2746] pl-5">
            <span className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E2746] tabular-nums">
              100%
            </span>
            <p className="text-xs font-bold text-[#0E2746] uppercase tracking-widest mt-1">
              Isolated Database Build
            </p>
            <p className="text-xs text-[#A7B0BE] mt-0.5">Physical single-tenant Postgres</p>
          </motion.div>

          <motion.div variants={statReveal} className="border-l-2 border-[#0E2746] pl-5">
            <span className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E2746] tabular-nums">
              0%
            </span>
            <p className="text-xs font-bold text-[#0E2746] uppercase tracking-widest mt-1">
              Card Processing Fees
            </p>
            <p className="text-xs text-[#A7B0BE] mt-0.5">Zero intermediary fee deductions</p>
          </motion.div>

          <motion.div variants={statReveal} className="border-l-2 border-[#0E2746] pl-5">
            <span className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E2746] tabular-nums">
              Zero
            </span>
            <p className="text-xs font-bold text-[#0E2746] uppercase tracking-widest mt-1">
              Cross-Tenant Data Exposure
            </p>
            <p className="text-xs text-[#A7B0BE] mt-0.5">Absolute cryptographic boundary</p>
          </motion.div>

          <motion.div variants={statReveal} className="border-l-2 border-[#0E2746] pl-5">
            <span className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E2746] tabular-nums">
              Direct
            </span>
            <p className="text-xs font-bold text-[#0E2746] uppercase tracking-widest mt-1">
              Verified Settlement
            </p>
            <p className="text-xs text-[#A7B0BE] mt-0.5">Auditable human reconciliation</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
