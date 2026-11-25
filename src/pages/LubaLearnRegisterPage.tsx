import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiClock,
  FiCheck,
  FiArrowRight,
  FiMail,
  FiPhone,
  FiInstagram,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { paths } from "@/config/routePaths";

const COURSES = [
  "Cybersecurity",
  "Full-Stack Development",
  "Graphic Design",
  "Video Editing",
  "Digital Marketing",
  "Python Programming",
  "UI/UX with Figma",
  "Mobile App Development",
  "Linux & Networking Fundamentals",
];

export function LubaLearnRegisterPage() {
  usePageMeta(
    "Register — LUBA Learn",
    "LUBA Learn course registration opens December 2026. Tracks include Cybersecurity, Full-Stack Development, Graphic Design, Video Editing, Digital Marketing, Python, UI/UX, Mobile App Development, and Linux & Networking.",
  );

  return (
    <div className="w-full">
      {/* Header */}
      <header className="w-full border-b border-[#A7B0BE] bg-white/55 px-6 py-16 sm:px-10 sm:py-24 lg:px-16 bg-architect-grid">
        <div className="max-w-5xl">
          <SectionHeading
            as="h1"
            kicker="LUBA Learn"
            title="Course Registration"
            lede="Registration for LUBA Learn opens in December 2026. Leave your details below and we will reach out as soon as enrollment is live."
            icon={<FiBookOpen className="h-4 w-4" />}
          />
        </div>
      </header>

      {/* Coming Soon Block */}
      <section className="w-full px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">

          {/* Left — course list */}
          <div className="space-y-8">
            {/* Launch badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0E2746] bg-[#0E2746] px-5 py-2 text-xs font-bold tracking-widest uppercase text-[#E8ECF2] select-none">
              <FiClock className="h-3.5 w-3.5 shrink-0" />
              <span>Launching December 2026</span>
            </div>

            {/* Course list */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="rounded-3xl border-2 border-[#0E2746] bg-[#0E2746] p-7 sm:p-9"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#E8ECF2] mb-5">
                Available Course Tracks
              </p>
              <div className="space-y-2">
                {COURSES.map((course, i) => (
                  <motion.div
                    key={course}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                    className="flex items-center gap-3 rounded-xl border border-[#A7B0BE]/30 bg-white/10 px-4 py-3"
                  >
                    <FiCheck className="h-4 w-4 text-[#E8ECF2] shrink-0" />
                    <span className="text-sm font-semibold text-[#E8ECF2]">{course}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Back to services */}
            <Button to={paths.services} variant="secondary" size="md" className="group">
              <FiArrowRight className="h-4 w-4 rotate-180" />
              <span>Back to Services</span>
            </Button>
          </div>

          {/* Right — coming soon card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Main coming soon card */}
            <div className="rounded-3xl border-2 border-[#0E2746] bg-white/55 p-8 sm:p-10 shadow-lg flex flex-col items-start gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0E2746] text-[#E8ECF2]">
                <FiClock className="h-7 w-7" />
              </div>

              <div>
                <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#0E2746]">
                  Registration Opens December 2026
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#0E2746]/75 font-medium">
                  LUBA Learn is currently in development. All nine course tracks — from Cybersecurity and Full-Stack Development to Graphic Design and Digital Marketing — will be available for enrollment in December 2026.
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#0E2746]/75 font-medium">
                  To be notified when registration opens, or to ask a question about a specific track, reach out directly to the LUBA Learn team.
                </p>
              </div>

              <div className="w-full pt-4 border-t border-[#A7B0BE] flex flex-col gap-3">
                <a
                  href={`mailto:${site.email}?subject=LUBA Learn Registration Interest`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0E2746] bg-[#0E2746] px-6 py-3.5 text-sm font-bold text-[#E8ECF2] hover:bg-[#0E2746]/90 transition-all duration-150"
                >
                  <FiMail className="h-4 w-4 shrink-0" />
                  <span>Email Us About LUBA Learn</span>
                </a>
              </div>
            </div>

            {/* Contact info card */}
            <div className="rounded-2xl border border-[#A7B0BE] bg-white/55 p-7 space-y-5">
              <div className="flex items-start gap-4">
                <FiMail className="h-5 w-5 text-[#0E2746] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">Email</h4>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm font-bold text-[#0E2746] underline decoration-[#A7B0BE] hover:decoration-[#0E2746] transition mt-0.5 block"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#A7B0BE] pt-5">
                <FiPhone className="h-5 w-5 text-[#0E2746] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">Phone</h4>
                  <div className="flex flex-col gap-0.5 mt-0.5">
                    {site.phones.map((phone, i) => (
                      <a
                        key={phone}
                        href={site.phoneTel[i]}
                        className="text-sm font-bold text-[#0E2746] underline decoration-[#A7B0BE] hover:decoration-[#0E2746] transition"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#A7B0BE] pt-5">
                <FiInstagram className="h-5 w-5 text-[#0E2746] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">Instagram</h4>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#0E2746] underline decoration-[#A7B0BE] hover:decoration-[#0E2746] transition mt-0.5 block"
                  >
                    {site.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
