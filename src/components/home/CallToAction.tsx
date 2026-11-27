import { motion } from "framer-motion";
import { FiMail, FiArrowRight, FiFileText } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { paths } from "@/config/routePaths";
import { site } from "@/config/site";

export function CallToAction() {
  return (
    <section className="w-full border-t border-[#A7B0BE] bg-white/40 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative rounded-3xl border-2 border-[#0E2746] bg-[#0E2746] p-8 sm:p-14 lg:p-20 text-[#FFFFFF] overflow-hidden shadow-2xl glow-on-hover"
      >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-[#A7B0BE]/30 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-5 font-sans text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FFFFFF] leading-tight"
          >
            Tell us what you want to build, learn, or launch.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-5 text-lg sm:text-xl text-[#A7B0BE] leading-relaxed max-w-2xl"
          >
            Every engagement across Luba Technologies Group starts with understanding your exact requirements — whether that is a course track, a software deployment, a security assessment, or a media project.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button to={paths.contact} variant="white" size="xl" className="group">
              <FiFileText className="h-5 w-5" />
              <span>Get In Touch</span>
              <FiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>

            <Button
              to={paths.projects}
              variant="outline"
              size="xl"
              className="border-[#A7B0BE] text-[#FFFFFF] hover:bg-white/40 hover:text-[#0E2746]"
            >
              <span>Explore Our Work</span>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-[#A7B0BE]/40 flex flex-wrap items-center gap-6 text-xs font-sans text-[#A7B0BE]"
          >
            <span className="flex items-center gap-2 text-[#FFFFFF]">
              <FiMail className="h-4 w-4" />
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </span>
            <span>•</span>
            <span>CLIENT CONFIDENTIALITY GUARANTEED</span>
            <span>•</span>
            <span>DIRECT DEVELOPER CONSULTATION</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
