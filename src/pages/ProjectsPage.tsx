import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiLock,
  FiCheck,
  FiArrowRight,
  FiCpu,
  FiDatabase,
  FiLayers,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { projectKinds } from "@/data/projects";
import { usePageMeta } from "@/hooks/usePageMeta";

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

const projectIcons = [FiCpu, FiLayers, FiBriefcase, FiDatabase];

export function ProjectsPage() {
  usePageMeta(
    "Projects — Luba Technologies Group",
    "The kinds of work LUBA Software Solution and LUBA Cyber Solution deliver under Luba Technologies Group. This is not a list of named customers.",
  );

  return (
    <div className="w-full bg-white/40">
      {/* Header */}
      <header className="w-full border-b border-[#A7B0BE] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 bg-architect-grid">
        <motion.div className="max-w-5xl" {...revealProps}>
          <SectionHeading
            as="h1"
            kicker="Forms of Work"
            title="The kind of work LUBA Cyber & Software Solutions delivers."
            lede="These are archetypes of operational software built by LUBA Software Solution, the software engineering division of Luba Technologies Group. This is not a public client list. We do not publish named customers, case studies, or confidential financial metrics on this site."
            icon={<FiBriefcase className="h-4 w-4" />}
          />
        </motion.div>
      </header>

      {/* Confidentiality Mandate Banner */}
      <div className="w-full border-b border-[#A7B0BE] bg-white/40 px-6 py-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#0E2746]">
          <div className="flex items-center gap-3">
            <FiLock className="h-5 w-5 text-[#0E2746] shrink-0" />
            <span className="font-bold text-sm">
              Discreet Enterprise Architecture: Named client records, agreements, and revenues remain strictly private.
            </span>
          </div>
          <span className="font-sans text-xs text-[#A7B0BE]">
            ISO-27001-COMPLIANT SEPARATION
          </span>
        </div>
      </div>

      {/* Project Archetypes — staggered */}
      <section className="w-full px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <motion.div
          className="space-y-10"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
        >
          {projectKinds.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];
            return (
              <motion.div
                key={project.id}
                variants={cardItem}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                className="rounded-3xl border border-[#A7B0BE] bg-white/40 p-8 sm:p-12 shadow-2xs hover:border-[#0E2746] hover:shadow-md transition-all grid gap-10 lg:grid-cols-[1.5fr_1fr]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0E2746] text-[#FFFFFF] font-sans font-bold text-base">
                      {project.index}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#0E2746]">
                      Deployment Archetype
                    </span>
                  </div>

                  <h2 className="mt-5 font-sans text-3xl sm:text-4xl font-semibold text-[#0E2746]">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-lg font-bold text-[#0E2746] leading-relaxed">
                    {project.summary}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#0E2746]/75 font-medium">
                    {project.detail}
                  </p>
                </div>

                {/* Technical Blueprint Box */}
                <div className="flex flex-col justify-between rounded-2xl border-2 border-[#0E2746] bg-white/40 p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#A7B0BE] pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                        Architectural Model
                      </span>
                      <Icon className="h-4 w-4 text-[#0E2746]" />
                    </div>

                    <ul className="mt-5 space-y-3 text-xs text-[#0E2746] font-bold">
                      <li className="flex items-center gap-2.5">
                        <FiCheck className="h-4 w-4 text-[#0E2746] shrink-0" />
                        <span>Dedicated isolated container</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <FiCheck className="h-4 w-4 text-[#0E2746] shrink-0" />
                        <span>Independent Postgres data storage</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <FiCheck className="h-4 w-4 text-[#0E2746] shrink-0" />
                        <span>Audit-ready manual payment recording</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#A7B0BE] text-xs font-sans text-[#A7B0BE]">
                    STATUS: AVAILABLE FOR CUSTOM SPEC
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-20 rounded-3xl border-2 border-[#0E2746] bg-[#0E2746] p-8 sm:p-12 text-[#FFFFFF] flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-sans text-3xl font-semibold text-[#FFFFFF]">
              Do you have a different operational workflow?
            </h3>
            <p className="mt-2 text-base text-[#A7B0BE]">
              We engineer bespoke operational software tailored to your physical floor mechanics.
            </p>
          </div>

          <Button to={paths.contact} variant="white" size="xl" className="shrink-0">
            <span>Inquire About A New Archetype</span>
            <FiArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
