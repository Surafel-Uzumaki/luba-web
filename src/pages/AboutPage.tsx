import { motion } from "framer-motion";
import {
  FiShield,
  FiDatabase,
  FiLock,
  FiCheckCircle,
  FiArrowRight,
  FiCpu,
  FiUsers,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { site } from "@/config/site";
import { usePageMeta } from "@/hooks/usePageMeta";

import { staggerContainer as container, cardReveal as cardItem } from "@/lib/motionVariants";

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: "easeOut" },
} as const;

const principles = [
  {
    icon: FiDatabase,
    badge: "Architectural Isolation",
    title: "Separate by design",
    text: "Each café is its own build and its own database. One café cannot query or open another café's orders, payments, or staff records under any operational condition.",
  },
  {
    icon: FiShield,
    badge: "Client-Owned Execution",
    title: "Delivered, not rented",
    text: "Every engagement across all four divisions results in something the client owns — a course completion, a security report, a deployed system, or a brand identity. We do not sell subscriptions to our infrastructure.",
  },
  {
    icon: FiLock,
    badge: "Discreet Operations",
    title: "A public profile, and a private office",
    text: "This website is the public face of Luba Technologies Group. Internal records of clients, contractual agreements, penetration test findings, and financial transactions are strictly segregated and never published here.",
  },
];

const technicalStandards = [
  {
    title: "Deterministic Delivery",
    desc: "Every engagement — course, build, or report — is scoped and delivered against a fixed, agreed specification.",
  },
  {
    title: "Physical Data Isolation",
    desc: "LUBA Software Solution uses real dedicated database instances per client — no shared row-level security workarounds.",
  },
  {
    title: "Immutable Order Log",
    desc: "Order records maintain the exact prices, notes, and timestamps present when placed.",
  },
  {
    title: "Zero Card Intermediaries",
    desc: "No credit card terminal integrations, eliminating intermediary fees and outage vectors.",
  },
];

export function AboutPage() {
  usePageMeta(
    "About — Luba Technologies Group",
    "Luba Technologies Group unites LUBA Learn, LUBA Software Solution, LUBA Cyber Solution, and LUBA Media under one standard of deterministic, secure, client-owned execution.",
  );

  return (
    <div className="w-full bg-white/40">
      {/* Page Header */}
      <header className="w-full border-b border-[#A7B0BE] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 bg-architect-grid">
        <motion.div className="max-w-5xl" {...revealProps}>
          <SectionHeading
            as="h1"
            kicker="Company & Divisions"
            title="An umbrella built for client ownership."
            lede="We build applications a business can run under its own name, with its own data, instead of a shared account inside someone else's product."
            icon={<FiShield className="h-4 w-4" />}
          />
        </motion.div>
      </header>

      {/* Main Philosophy Section */}
      <section className="w-full grid gap-16 border-b border-[#A7B0BE] px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28">
        <motion.div {...revealProps}>
          <span className="text-xs font-bold uppercase tracking-widest text-[#0E2746]">
            The Luba Approach
          </span>
          <h2 className="mt-3 font-sans text-4xl sm:text-5xl font-semibold text-[#0E2746]">
            Why we build standalone systems
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-[#0E2746]/80 font-normal">
            <p>
              Luba Technologies Group is structured around four divisions: LUBA Learn, LUBA Software Solution, LUBA Cyber Solution, and LUBA Media. Each operates independently but is held to the same standard — deterministic output, no shared infrastructure, and work that is handed to the client rather than rented from a platform.
            </p>
            <p>
              LUBA Learn delivers practical, virtual courses for youth, students, and professionals who want real skills in Cybersecurity, Full-Stack Development, Graphic Design, Video Editing, Digital Marketing, and more. LUBA Software Solution engineers secure, single-tenant floor ordering software that clients own outright. LUBA Cyber Solution conducts professional penetration testing and security assessments with structured findings reports. LUBA Media produces brand identity, design systems, video content, and social media management.
            </p>
            <p>
              The flagship software product of LUBA Software Solution is <strong className="text-[#0E2746] font-bold">{site.productName}</strong> — a fully isolated, single-tenant POS and operational management system built for venues that need direct control over their data and payment records.
            </p>
          </div>

          <div className="mt-10 flex gap-4">
            <Button to={paths.services} size="lg">Our Services</Button>
            <Button variant="secondary" to={paths.products} size="lg">
              Luba Café Specs
            </Button>
          </div>
        </motion.div>

        {/* Blueprint Summary Card */}
        <motion.div
          {...revealProps}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          className="flex flex-col justify-between rounded-3xl border-2 border-[#0E2746] bg-white/40 p-8 sm:p-10 shadow-lg"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#A7B0BE] pb-4">
              <span className="kicker">Core System Architecture</span>
              <span className="font-sans text-xs font-bold text-[#0E2746]">SPEC v2.4</span>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] shrink-0">
                  <FiCpu className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#0E2746]">Single-Tenant Dedicated Runtime</h4>
                  <p className="text-xs text-[#0E2746]/75 mt-1 leading-relaxed">
                    Isolated compute runtime completely decoupled from other deployments.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] shrink-0">
                  <FiDatabase className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#0E2746]">Independent Database Isolation</h4>
                  <p className="text-xs text-[#0E2746]/75 mt-1 leading-relaxed">
                    Dedicated PostgreSQL storage. Zero shared customer tables or tenant IDs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] shrink-0">
                  <FiCheckCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#0E2746]">Strict Cash & Transfer Verification</h4>
                  <p className="text-xs text-[#0E2746]/75 mt-1 leading-relaxed">
                    Payments are confirmed by human staff before closing tickets.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2746] text-[#FFFFFF] shrink-0">
                  <FiUsers className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#0E2746]">White-Label Brand Sovereignty</h4>
                  <p className="text-xs text-[#0E2746]/75 mt-1 leading-relaxed">
                    Your color scheme, logo, and custom operational flow throughout the UI.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#A7B0BE] text-xs font-sans text-[#0E2746]/75">
            Public Profile URL: <span className="font-bold text-[#0E2746]">{site.url}</span>
          </div>
        </motion.div>
      </section>

      {/* The 3 Core Principles */}
      <section className="w-full px-6 py-20 sm:px-10 sm:py-28 lg:px-16 border-b border-[#A7B0BE]">
        <motion.div {...revealProps}>
          <SectionHeading
            kicker="Core Tenets"
            title="How we hold the work."
            lede="Three non-negotiable principles that define every project and software deployment we deliver."
          />
        </motion.div>

        <motion.div
          className="mt-14 grid gap-8 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                variants={cardItem}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-3xl border border-[#A7B0BE] bg-white/40 p-8 shadow-2xs hover:border-[#0E2746] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-sm font-bold text-[#A7B0BE]">
                      0{index + 1}
                    </span>
                    <span className="rounded-full border border-[#A7B0BE] bg-white/40 px-3 py-0.5 text-xs font-bold text-[#0E2746] uppercase">
                      {principle.badge}
                    </span>
                  </div>

                  <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E2746] text-[#FFFFFF]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 font-sans text-2xl font-semibold text-[#0E2746]">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#0E2746]/75 font-medium">
                    {principle.text}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#A7B0BE] text-xs font-bold text-[#0E2746] uppercase tracking-wider">
                  Guaranteed in architecture
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Technical Standards Grid */}
      <section className="w-full px-6 py-20 sm:px-10 sm:py-28 lg:px-16 bg-white/40">
        <motion.div className="max-w-4xl" {...revealProps}>
          <SectionHeading
            kicker="Group Standards"
            title="Standards that apply across all divisions."
            lede="From education delivery to penetration testing, software deployments, and media production — all four divisions of Luba Technologies Group operate under the same non-negotiable standards."
          />
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {technicalStandards.map((std) => (
            <motion.div
              key={std.title}
              variants={cardItem}
              className="rounded-2xl border border-[#A7B0BE] bg-white/40 p-6 shadow-2xs"
            >
              <h4 className="font-sans text-lg font-bold text-[#0E2746]">{std.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#0E2746]/75 font-medium">{std.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-14 flex justify-start">
          <Button to={paths.contact} size="xl">
            <span>Inquire About A Dedicated System</span>
            <FiArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
