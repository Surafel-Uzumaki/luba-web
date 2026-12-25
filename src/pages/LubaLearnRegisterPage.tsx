import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  FiBookOpen, FiClock, FiCheck, FiArrowRight,
  FiMail, FiPhone, FiInstagram,
  FiShield, FiCode, FiPenTool, FiVideo,
  FiTrendingUp, FiTerminal, FiLayout,
  FiSmartphone, FiWifi, FiStar,
} from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { paths } from "@/config/routePaths";
import { Link } from "react-router";

const COURSES = [
  { name: "Cybersecurity",                   icon: FiShield,      desc: "Ethical hacking, threat modeling & network defense", color: "from-rose-500/20 to-rose-500/5" },
  { name: "Full-Stack Development",          icon: FiCode,        desc: "React, Node.js, databases & API design",             color: "from-blue-500/20 to-blue-500/5" },
  { name: "Graphic Design",                  icon: FiPenTool,     desc: "Brand identity, layouts, Adobe & Figma",             color: "from-purple-500/20 to-purple-500/5" },
  { name: "Video Editing",                   icon: FiVideo,       desc: "Premiere Pro, color grading & motion cuts",          color: "from-orange-500/20 to-orange-500/5" },
  { name: "Digital Marketing",               icon: FiTrendingUp,  desc: "SEO, paid ads & social media strategy",              color: "from-green-500/20 to-green-500/5" },
  { name: "Python Programming",              icon: FiTerminal,    desc: "Scripting, automation & data fundamentals",          color: "from-yellow-500/20 to-yellow-500/5" },
  { name: "UI/UX with Figma",                icon: FiLayout,      desc: "Wireframes, prototypes & design systems",            color: "from-cyan-500/20 to-cyan-500/5" },
  { name: "Mobile App Development",          icon: FiSmartphone,  desc: "React Native, iOS & Android deployment",             color: "from-indigo-500/20 to-indigo-500/5" },
  { name: "Linux & Networking Fundamentals", icon: FiWifi,        desc: "CLI, TCP/IP & server administration",                color: "from-teal-500/20 to-teal-500/5" },
];

const STATS = [
  { value: "9",        label: "Course Tracks"    },
  { value: "15+",      label: "Minimum Age"      },
  { value: "100%",     label: "Virtual"          },
  { value: "Dec 2026", label: "Launch Date"      },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp  = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } } };

export function LubaLearnRegisterPage() {
  const { data } = useAdmin();
  const site = data.site;

  // Course tracks are managed from the admin panel; the static list above only
  // supplies presentation metadata (icon, colour, description) for known tracks.
  const courseMeta = new Map(COURSES.map((course) => [course.name, course]));
  const tracks = (
    data.divisions.find((d) => d.key === "luba-learn")?.courses ?? []
  ).map(
    (name) =>
      courseMeta.get(name) ?? {
        name,
        icon: FiBookOpen,
        desc: "Course track added from the content admin.",
        color: "from-[#A7B0BE]/20 to-[#A7B0BE]/5",
      },
  );
  const stats = [{ value: String(tracks.length), label: "Course Tracks" }, ...STATS.slice(1)];
  const copy = data.copy;
  usePageMeta(
    "Register — LUBA Learn",
    "LUBA Learn course registration opens December 2026. Nine tracks: Cybersecurity, Full-Stack Dev, Graphic Design, Video Editing, Digital Marketing, Python, UI/UX, Mobile App Dev, and Linux & Networking.",
  );

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="w-full overflow-x-hidden">

      {/* ══════════════════════════════════════════════
          HERO — full-bleed navy with parallax + image
      ══════════════════════════════════════════════ */}
      <header ref={heroRef} className="relative w-full min-h-[88vh] flex flex-col justify-center overflow-hidden bg-[#0E2746]">

        {/* Background image with parallax */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/luba-learn-icon.jpeg"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E2746]/60 via-[#0E2746]/80 to-[#0E2746]" />
        </motion.div>

        {/* Animated dot grid */}
        <div className="absolute inset-0 z-0 bg-dot-matrix opacity-20 pointer-events-none" />

        {/* Glowing orbs */}
        <div className="absolute top-[-10%] left-[-5%] h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[-10%] right-[-5%] h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none z-0" />

        {/* Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
        >
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A7B0BE]"
          >
            <FiBookOpen className="h-3.5 w-3.5" />
            LUBA Learn · Registration
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 font-sans font-bold tracking-tight text-white leading-[1.0] text-[clamp(3rem,8vw,6rem)]"
          >
            {copy.registerTitleA}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A7B0BE] to-white/60">
              {copy.registerTitleB}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-7 max-w-2xl text-lg sm:text-xl text-[#A7B0BE] leading-relaxed"
          >
            Nine hands-on tech tracks for youth (15+) and career switchers. No fluff — just practical skills you own. Opening for enrollment in December 2026.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={`mailto:${site.email}?subject=LUBA Learn – Notify Me When Registration Opens`}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0E2746] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200"
            >
              <FiMail className="h-4 w-4" />
              Notify Me When Open
              <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <Link
              to={paths.services}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200"
            >
              <FiArrowRight className="h-4 w-4 rotate-180" />
              All Services
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-16 pt-10 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-white tracking-tight">{s.value}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#A7B0BE]">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f4f6f9] to-transparent z-10 pointer-events-none" />
      </header>


      {/* ══════════════════════════════════════════════
          COURSE TRACKS
      ══════════════════════════════════════════════ */}
      <section className="w-full px-6 py-24 sm:px-10 sm:py-32 lg:px-16 border-b border-[#A7B0BE]">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0E2746]/50 mb-3">Nine tracks. Zero fluff.</div>
            <h2 className="font-sans text-4xl sm:text-5xl font-bold text-[#0E2746] leading-tight">
              Course Tracks
            </h2>
          </div>
          <p className="text-sm text-[#0E2746]/65 max-w-xs leading-relaxed">
            Every track is built around practical output — portfolios, deployments, and real-world skills you can show.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {tracks.map((course, i) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.name}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative rounded-3xl border border-[#A7B0BE] bg-white/70 p-7 overflow-hidden hover:border-[#0E2746] hover:shadow-xl transition-all duration-300 cursor-default"
              >
                {/* Coloured gradient blob */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

                {/* Number */}
                <div className="absolute top-5 right-6 text-[2.5rem] font-black text-[#0E2746]/5 leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E2746] text-white group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-sans text-base font-bold text-[#0E2746] leading-snug">{course.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#0E2746]/60">{course.desc}</p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#0E2746]/40 group-hover:text-[#0E2746]/70 transition-colors">
                    <FiCheck className="h-3.5 w-3.5" />
                    Enrolling December 2026
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>


      {/* ══════════════════════════════════════════════
          LAUNCH COUNTDOWN BANNER
      ══════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-[#0E2746] px-6 py-14 sm:px-10 lg:px-16 border-b border-[#A7B0BE]"
      >
        <div className="absolute inset-0 bg-dot-matrix opacity-10 pointer-events-none" />
        <div className="absolute -top-20 right-1/3 h-80 w-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-white shrink-0">
              <FiClock className="h-7 w-7" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#A7B0BE]">Opening Soon</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-white">Registration opens December 2026</div>
            </div>
          </div>
          <a
            href={`mailto:${site.email}?subject=LUBA Learn – Notify Me When Registration Opens`}
            className="shrink-0 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0E2746] hover:bg-[#E8ECF2] hover:-translate-y-0.5 shadow-lg transition-all duration-200"
          >
            <FiStar className="h-4 w-4" />
            Get Early Notification
          </a>
        </div>
      </motion.div>


      {/* ══════════════════════════════════════════════
          TRACKS + CONTACT SPLIT
      ══════════════════════════════════════════════ */}
      <section className="w-full px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-[1fr_420px] lg:items-start">

          {/* Left — track pills + who it's for */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp}>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0E2746]/50 mb-3">Who this is for</div>
              <h2 className="font-sans text-4xl sm:text-5xl font-bold text-[#0E2746] leading-tight">
                Two tracks.<br />One standard.
              </h2>
              <p className="mt-5 text-base text-[#0E2746]/70 leading-relaxed max-w-lg">
                Whether you're 15 starting from scratch or a professional switching careers, every LUBA Learn course delivers the same depth, structure, and practical outcome.
              </p>
            </motion.div>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {[
                {
                  title: "Youth Track",
                  age: "Ages 15 – 25",
                  desc: "Foundation-level courses designed for students and young adults entering the tech field for the first time.",
                  features: ["Beginner-friendly pace", "Mentored projects", "Portfolio at graduation"],
                },
                {
                  title: "Professional Track",
                  age: "Any age",
                  desc: "Accelerated tracks for career switchers and working professionals who need job-ready skills fast.",
                  features: ["Faster curriculum", "Industry-standard tools", "Deployable final project"],
                },
              ].map((track) => (
                <motion.div
                  key={track.title}
                  variants={fadeUp}
                  className="rounded-3xl border-2 border-[#0E2746] bg-white/60 p-7 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="text-xs font-bold uppercase tracking-widest text-[#0E2746]/50">{track.age}</div>
                  <h3 className="mt-2 text-xl font-bold text-[#0E2746]">{track.title}</h3>
                  <p className="mt-3 text-sm text-[#0E2746]/65 leading-relaxed">{track.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {track.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-xs font-semibold text-[#0E2746]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E2746] text-white shrink-0">
                          <FiCheck className="h-3 w-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* FAQ */}
            <motion.div
              variants={fadeUp}
              className="mt-8 rounded-3xl border border-[#A7B0BE] bg-white/60 p-7"
            >
              <div className="text-xs font-bold uppercase tracking-widest text-[#0E2746]/50 mb-6">Common Questions</div>
              <div className="space-y-5">
                {[
                  { q: "Is it online or in-person?",    a: "Fully virtual — attend from anywhere in the world." },
                  { q: "Do I need prior experience?",   a: "Most tracks start from zero. Some advanced ones assume basic computer literacy." },
                  { q: "What do I get at the end?",     a: "A deployable project and a skills portfolio, not just a certificate." },
                  { q: "How long are the courses?",     a: "Details release closer to December 2026 — email us to get the full syllabus first." },
                ].map((item, i, arr) => (
                  <div key={item.q} className={`pb-5 ${i < arr.length - 1 ? "border-b border-[#A7B0BE]" : ""}`}>
                    <div className="text-sm font-bold text-[#0E2746]">{item.q}</div>
                    <div className="mt-1.5 text-xs text-[#0E2746]/60 leading-relaxed">{item.a}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right — sticky contact sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24 flex flex-col gap-5"
          >
            {/* Main CTA card */}
            <div className="relative overflow-hidden rounded-3xl bg-[#0E2746] p-8 shadow-2xl">
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-blue-400/10 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#A7B0BE]">
                  <FiStar className="h-3 w-3" />
                  Priority Access
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white leading-snug">
                  Be first to know when enrollment opens.
                </h3>
                <p className="mt-3 text-sm text-[#A7B0BE] leading-relaxed">
                  Drop us an email and we'll send you the full syllabus, pricing, and schedule the moment it's ready.
                </p>

                <a
                  href={`mailto:${site.email}?subject=LUBA Learn – Notify Me When Registration Opens`}
                  className="group mt-7 flex items-center justify-between gap-3 w-full rounded-2xl bg-white px-6 py-4 text-sm font-bold text-[#0E2746] hover:bg-[#E8ECF2] hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
                >
                  <span className="flex items-center gap-2.5">
                    <FiMail className="h-4 w-4" />
                    Email LUBA Learn
                  </span>
                  <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>

                <div className="mt-5 pt-5 border-t border-white/15 space-y-3.5">
                  {site.phones.map((phone, i) => (
                    <a key={phone} href={site.phoneTel[i]}
                      className="flex items-center gap-3 text-sm font-semibold text-[#A7B0BE] hover:text-white transition-colors"
                    >
                      <FiPhone className="h-4 w-4 shrink-0" />
                      {phone}
                    </a>
                  ))}
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-semibold text-[#A7B0BE] hover:text-white transition-colors"
                  >
                    <FiInstagram className="h-4 w-4 shrink-0" />
                    {site.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* All courses pill list */}
            <div className="rounded-3xl border border-[#A7B0BE] bg-white/60 p-7">
              <div className="text-xs font-bold uppercase tracking-widest text-[#0E2746]/50 mb-5">All {tracks.length} Tracks</div>
              <div className="flex flex-wrap gap-2">
                {tracks.map((c) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#A7B0BE] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#0E2746] hover:border-[#0E2746] hover:bg-white transition-colors"
                    >
                      <Icon className="h-3 w-3" />
                      {c.name}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
