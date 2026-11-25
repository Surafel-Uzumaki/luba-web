import { motion } from "framer-motion";
import {
  FiLayers,
  FiCoffee,
  FiArrowRight,
  FiBookOpen,
  FiShield,
  FiPenTool,
  FiShare2,
  FiCheckCircle,
  FiClock,
  FiTarget,
  FiAlertTriangle,
  FiFileText,
  FiRefreshCw,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { divisions } from "@/data/services";
import type { Service } from "@/data/services";
import { usePageMeta } from "@/hooks/usePageMeta";
import { staggerContainer as container, cardReveal as cardItem } from "@/lib/motionVariants";

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: "easeOut" as const },
} as const;

const pillarIcons: Record<string, typeof FiShield> = {
  "pentest":    FiTarget,
  "assessment": FiAlertTriangle,
  "report":     FiFileText,
  "retest":     FiRefreshCw,
};

const serviceIcons: Record<string, typeof FiLayers> = {
  "ordering":       FiCoffee,
  "luba-learn":     FiBookOpen,
  "cybersecurity":  FiShield,
  "graphic-design": FiPenTool,
  "social-media":   FiShare2,
};

const serviceImages: Record<string, string> = {
  "luba-learn":     "/luba-learn-icon.jpeg",
  "cybersecurity":  "/cyber-icon.jpg",
  "graphic-design": "/graphics-icon.jpg",
  "social-media":   "/social-icon.jpg",
  "ordering":       "/coffee-icon.jpg",
};

function ComingSoonBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#0E2746]/20 bg-[#E8ECF2] px-2.5 py-0.5 text-[0.6rem] font-bold tracking-widest uppercase text-[#0E2746] select-none shrink-0">
      <FiClock className="h-2.5 w-2.5 shrink-0" />
      Coming Soon — December
    </span>
  );
}

function ServiceIcon({ service, large = false }: { service: Service; large?: boolean }) {
  const img = serviceImages[service.id];
  const Icon = serviceIcons[service.id] || FiLayers;
  const size = large ? "h-16 w-16 rounded-2xl" : "h-12 w-12 rounded-xl";
  return (
    <div className={`flex items-center justify-center overflow-hidden shrink-0 border border-[#A7B0BE] ${size}`}>
      {img ? (
        <img src={img} alt={service.title} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#0E2746]">
          <Icon className={large ? "h-7 w-7 text-[#E8ECF2]" : "h-5 w-5 text-[#E8ECF2]"} />
        </div>
      )}
    </div>
  );
}

export function ServicesPage() {
  usePageMeta(
    "Services — Luba Technologies Group",
    "Luba Technologies Group delivers education through LUBA Learn, software engineering through LUBA Software Solution, cybersecurity through LUBA Cyber Solution, and brand design through LUBA Media.",
  );

  return (
    <div className="w-full">
      {/* Page Header */}
      <header className="w-full border-b border-[#A7B0BE] bg-white/55 px-6 py-20 sm:px-10 sm:py-28 lg:px-16 bg-architect-grid">
        <motion.div className="max-w-5xl" {...revealProps}>
          <SectionHeading
            as="h1"
            kicker=""
            title="Four divisions built for client ownership."
            lede="LUBA Learn educates. LUBA Software Solution builds single-tenant software. LUBA Cyber Solution conducts security assessments. LUBA Media designs and manages brand presence. Every engagement is scoped, executed, and handed over — not rented."
            icon={<FiLayers className="h-4 w-4" />}
          />
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#0E2746] bg-[#0E2746] px-5 py-2 text-xs font-bold tracking-widest uppercase text-[#E8ECF2] select-none">
            <FiClock className="h-3.5 w-3.5 shrink-0" />
            <span>All Services Launching December 2026</span>
          </div>
        </motion.div>
      </header>

      {/* Division Sections */}
      {divisions.map((division, divIdx) => (
        <section
          key={division.key}
          className="w-full border-b border-[#A7B0BE] bg-white/55 px-6 py-20 sm:px-10 sm:py-24 lg:px-16"
        >
          <motion.div
            className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between mb-12"
            {...revealProps}
          >
            <div>
              <span className="text-[0.68rem] font-bold tracking-[0.20em] uppercase text-[#A7B0BE]">
                Division {String(divIdx + 1).padStart(2, "0")}
              </span>
              <div className="mt-2 flex items-center gap-3 flex-wrap">
                <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#0E2746] leading-tight">
                  {division.name}
                </h2>
              </div>
              <p className="mt-2 text-base text-[#0E2746]/70 font-medium max-w-2xl">
                {division.tagline}
              </p>
            </div>
            <div className="shrink-0">
              <Button
                to={division.key === "luba-learn" ? paths.register : `${paths.contact}?division=${division.key}`}
                variant="primary"
                size="lg"
                className="group"
              >
                <span>{division.ctaLabel}</span>
                <FiArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>

          {/* Service Detail Cards — staggered */}
          <motion.div
            className="space-y-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {division.services.map((service) => (
              <motion.div
                key={service.id}
                variants={cardItem}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                className="rounded-3xl border border-[#A7B0BE] bg-white/58 p-7 sm:p-9 shadow-sm hover:border-[#0E2746] hover:shadow-md transition-all duration-200 grid gap-7 md:grid-cols-[auto_1fr]"
              >
                <ServiceIcon service={service} large />

                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap mb-2">
                      <h3 className="font-sans text-xl font-bold text-[#0E2746]">
                        {service.title}
                      </h3>
                      <span className="text-[0.65rem] font-bold tracking-widest uppercase text-[#A7B0BE] border border-[#A7B0BE] rounded-full px-2.5 py-0.5 shrink-0">
                        {division.name}
                      </span>
                      {service.comingSoon && <ComingSoonBadge />}
                    </div>
                    <p className="text-sm font-semibold text-[#0E2746] leading-snug">
                      {service.summary}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0E2746]/70 font-medium">
                      {service.detail}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#0E2746] uppercase tracking-wider">
                    <FiCheckCircle className="h-3.5 w-3.5 text-[#0E2746]" />
                    <span>Dedicated Delivery</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* LUBA Cyber Solution — stats strip + pillars */}
          {division.cyberStats && (
            <motion.div
              className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
            >
              {division.cyberStats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={cardItem}
                  className="rounded-2xl border border-[#A7B0BE] bg-white/58 p-5 text-center"
                >
                  <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0E2746] tabular-nums">{stat.value}</span>
                  <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-widest text-[#A7B0BE]">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {division.cyberPillars && (
            <div className="mt-10">
              <motion.p
                className="text-xs font-bold uppercase tracking-widest text-[#0E2746] mb-6"
                {...revealProps}
              >
                Our Core Security Capabilities
              </motion.p>
              <motion.div
                className="grid gap-5 sm:grid-cols-2"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
              >
                {division.cyberPillars.map((pillar, pIdx) => {
                  const PIcon = pillarIcons[pillar.id] || FiShield;
                  return (
                    <motion.div
                      key={pillar.id}
                      variants={cardItem}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="rounded-2xl border border-[#A7B0BE] bg-[#0E2746] p-7 shadow-sm hover:border-[#A7B0BE]/80 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A7B0BE]/30 bg-white/10 shrink-0">
                          <PIcon className="h-5 w-5 text-[#E8ECF2]" />
                        </div>
                        <span className="text-[0.65rem] font-bold tracking-[0.22em] uppercase text-[#A7B0BE]">
                          {String(pIdx + 1).padStart(2, "0")} · {pillar.label}
                        </span>
                      </div>
                      <h4 className="font-sans text-lg font-bold text-[#E8ECF2] leading-snug">
                        {pillar.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#A7B0BE] font-medium">
                        {pillar.description}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              to={division.key === "luba-learn" ? paths.register : `${paths.contact}?division=${division.key}`}
              variant="primary"
              size="lg"
              className="group"
            >
              <span>{division.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Button>
            <Button to={paths.contact} variant="secondary" size="lg">
              General Inquiry
            </Button>
          </div>
        </section>
      ))}

      {/* Engagement Pipeline */}
      <section className="w-full bg-white/55 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <motion.div className="max-w-4xl" {...revealProps}>
          <SectionHeading
            kicker="Engagement Pipeline"
            title="How every project is delivered."
            lede="From initial scoping through final handover, every project milestone is verified before release. No shared infrastructure, no dependency on third-party platforms."
          />
        </motion.div>
        <motion.div
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {[
            { step: "01", title: "Discovery & Scoping",          desc: "We understand your requirements, counter flow, staff roles, and delivery expectations before any work begins." },
            { step: "02", title: "Isolated Build & Provisioning", desc: "Your dedicated codebase and private database instance are compiled and provisioned independently." },
            { step: "03", title: "Validation & Testing",          desc: "Every build is tested against the agreed scope across all target hardware and environments." },
            { step: "04", title: "Handover & Sovereign Run",      desc: "Your team takes full operational ownership. The system belongs to you, not a shared platform." },
          ].map((s) => (
            <motion.div
              key={s.step}
              variants={cardItem}
              className="rounded-2xl border border-[#A7B0BE] bg-white/58 p-7 shadow-sm flex flex-col gap-4"
            >
              <span className="font-sans text-3xl font-bold text-[#0E2746] tabular-nums">{s.step}</span>
              <div>
                <h3 className="font-sans text-base font-bold text-[#0E2746]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#0E2746]/70 font-medium">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-14 flex flex-wrap gap-4">
          <Button to={paths.contact} size="xl" className="group">
            <span>Discuss A Custom Engagement</span>
            <FiArrowRight className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
          </Button>
          <Button to={paths.products} variant="secondary" size="xl">
            Explore Luba Café
          </Button>
        </div>
      </section>
    </div>
  );
}
