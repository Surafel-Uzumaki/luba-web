import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiLayers,
  FiCoffee,
  FiBookOpen,
  FiShield,
  FiPenTool,
  FiShare2,
  FiMonitor,
  FiClock,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { divisions } from "@/data/services";
import type { Service } from "@/data/services";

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
      Coming Soon
    </span>
  );
}

function ServiceIcon({ service }: { service: Service }) {
  const img = serviceImages[service.id];
  const Icon = serviceIcons[service.id] || FiLayers;
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-xl overflow-hidden shrink-0 border border-[#A7B0BE]">
      {img ? (
        <img src={img} alt={service.title} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#0E2746]">
          <Icon className="h-6 w-6 text-[#E8ECF2]" />
        </div>
      )}
    </div>
  );
}

// typed Variants imported to satisfy framer-motion v14 strict types
import { staggerContainer as container, cardReveal as cardItem } from "@/lib/motionVariants";
// (re-export aliases used below)

export function ServicesSection() {
  return (
    <section className="w-full border-t border-[#A7B0BE] bg-white/55 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          kicker=""
          title="Four divisions. One standard of execution."
          lede="LUBA Learn delivers practical tech education. LUBA Software Solution builds single-tenant software. LUBA Cyber Solution conducts security assessments. LUBA Media produces brand identity and content."
          icon={<FiLayers className="h-4 w-4" />}
        />
        <Button to={paths.services} variant="secondary" size="lg" className="shrink-0">
          <span>Explore All Services</span>
          <FiArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Division Blocks */}
      <div className="mt-16 space-y-14">
        {divisions.map((division, divIdx) => (
          <motion.div
            key={division.key}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: divIdx * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            className="rounded-3xl border border-[#A7B0BE] bg-white/58 overflow-hidden shadow-sm"
          >
            {/* Division Header */}
            <div className="border-b border-[#A7B0BE] px-7 py-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-[0.68rem] font-bold tracking-[0.20em] uppercase text-[#A7B0BE]">
                  Division {String(divIdx + 1).padStart(2, "0")}
                </span>
                <div className="mt-1 flex items-center gap-2 flex-wrap">
                  <h3 className="font-sans text-2xl font-bold text-[#0E2746]">
                    {division.name}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-[#0E2746]/70 font-medium max-w-xl">
                  {division.tagline}
                </p>
              </div>
              <div className="mt-4 sm:mt-0 shrink-0">
                <Button
                  to={division.key === "luba-learn" ? paths.register : `${paths.contact}?division=${division.key}`}
                  variant="primary"
                  size="md"
                  className="group"
                >
                  <span>{division.ctaLabel}</span>
                  <FiArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>

            <div className="px-7 py-6">
              {/* Service cards — staggered */}
              <motion.div
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
              >
                {division.services.map((service) => (
                  <motion.div
                    key={service.id}
                    variants={cardItem}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex gap-4 rounded-2xl border border-[#A7B0BE]/60 bg-white/55 p-5 hover:border-[#0E2746] hover:shadow-sm transition-all duration-200"
                  >
                    <ServiceIcon service={service} />
                    <div className="flex flex-col justify-center min-w-0 gap-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-sans text-sm font-bold text-[#0E2746] leading-snug">
                          {service.title}
                        </h4>
                        {service.comingSoon && <ComingSoonBadge />}
                      </div>
                      <p className="text-xs text-[#0E2746]/65 leading-relaxed line-clamp-2">
                        {service.summary}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Division CTA footer row */}
              <div className="mt-6 flex items-center justify-between border-t border-[#A7B0BE]/40 pt-5">
                <span className="flex items-center gap-2 text-xs font-bold text-[#A7B0BE] uppercase tracking-widest">
                  <FiMonitor className="h-3.5 w-3.5" />
                  {division.name}
                </span>
                <Button
                  to={division.key === "luba-learn" ? paths.register : `${paths.contact}?division=${division.key}`}
                  variant="secondary"
                  size="sm"
                  className="group"
                >
                  <span>{division.ctaLabel}</span>
                  <FiArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
