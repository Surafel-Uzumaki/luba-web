import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  FiArrowRight,
  FiLayers,
  FiCoffee,
  FiBookOpen,
  FiShield,
  FiPenTool,
  FiShare2,
  FiClock,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { divisions } from "@/data/services";
import type { Service, Division } from "@/data/services";
import { staggerContainer as container, cardReveal as cardItem } from "@/lib/motionVariants";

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

// Division accent — left border colour strip per card
const divisionAccentClass: Record<string, string> = {
  "luba-learn":    "from-[#0E2746] to-[#A7B0BE]",
  "luba-software": "from-[#0E2746] to-[#0E2746]/40",
  "luba-cyber":    "from-[#0E2746] to-[#A7B0BE]/60",
  "luba-media":    "from-[#A7B0BE] to-[#0E2746]/30",
};

function ComingSoonBadge() {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="inline-flex items-center gap-1 rounded-full border border-[#0E2746]/20 bg-[#E8ECF2] px-2.5 py-0.5 text-[0.6rem] font-bold tracking-widest uppercase text-[#0E2746] select-none shrink-0"
    >
      <FiClock className="h-2.5 w-2.5 shrink-0" />
      Coming Soon
    </motion.span>
  );
}

function ServiceIcon({ service }: { service: Service }) {
  const img = serviceImages[service.id];
  const Icon = serviceIcons[service.id] || FiLayers;
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl overflow-hidden shrink-0 border border-[#A7B0BE]/60 shadow-sm">
      {img ? (
        <img src={img} alt={service.title} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#0E2746]">
          <Icon className="h-7 w-7 text-[#E8ECF2]" />
        </div>
      )}
    </div>
  );
}

// Tilt card — subtle 3D perspective on mouse move
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-40, 40], [4, -4]);
  const rotateY = useTransform(x, [-60, 60], [-4, 4]);

  function onMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onMouseLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Number counter that animates once in view
function DivisionNumber({ n }: { n: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="text-[0.68rem] font-bold tracking-[0.20em] uppercase text-[#A7B0BE]"
    >
      Division {String(n).padStart(2, "0")}
    </motion.span>
  );
}

function DivisionBlock({ division, divIdx }: { division: Division; divIdx: number }) {
  const ctaPath = division.key === "luba-learn"
    ? paths.register
    : `${paths.contact}?division=${division.key}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: divIdx * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative rounded-3xl border border-[#A7B0BE] bg-white/60 overflow-hidden shadow-md"
    >
      {/* Animated gradient left accent bar */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: divIdx * 0.1 + 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ originY: 0 }}
        className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${divisionAccentClass[division.key] ?? "from-[#0E2746] to-[#A7B0BE]"}`}
      />

      {/* Division Header */}
      <div className="pl-6 pr-7 py-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#A7B0BE]/50">
        <div>
          <DivisionNumber n={divIdx + 1} />
          <motion.h3
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: divIdx * 0.1 + 0.1 }}
            className="mt-1 font-sans text-2xl font-bold text-[#0E2746]"
          >
            {division.name}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: divIdx * 0.1 + 0.2 }}
            className="mt-1 text-sm text-[#0E2746]/70 font-medium max-w-xl"
          >
            {division.tagline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: divIdx * 0.1 + 0.25 }}
          className="mt-4 sm:mt-0 shrink-0"
        >
          <Button to={ctaPath} variant="primary" size="md" className="group">
            <span>{division.ctaLabel}</span>
            <FiArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>

      {/* Service cards */}
      <div className="pl-6 pr-7 py-7">
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {division.services.map((service) => (
            <motion.div key={service.id} variants={cardItem}>
              <TiltCard>
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(14,39,70,0.10)" }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-4 rounded-2xl border border-[#A7B0BE]/60 bg-white/70 p-5 hover:border-[#0E2746] transition-colors duration-200 h-full"
                >
                  <ServiceIcon service={service} />
                  <div className="flex flex-col justify-center min-w-0 gap-2">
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
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 flex items-center justify-between border-t border-[#A7B0BE]/40 pt-5"
        >
          <span className="flex items-center gap-2 text-xs font-bold text-[#A7B0BE] uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0E2746]/30" />
            {division.name}
          </span>
          <Button to={ctaPath} variant="secondary" size="sm" className="group">
            <span>{division.ctaLabel}</span>
            <FiArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section className="w-full border-t border-[#A7B0BE] bg-white/55 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      {/* Section heading row */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
      >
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
      </motion.div>

      {/* Division blocks */}
      <div className="mt-16 space-y-10">
        {divisions.map((division, divIdx) => (
          <DivisionBlock key={division.key} division={division} divIdx={divIdx} />
        ))}
      </div>
    </section>
  );
}
