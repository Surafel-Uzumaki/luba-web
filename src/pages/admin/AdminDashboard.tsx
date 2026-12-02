import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  FiGlobe, FiLayers, FiFolder, FiPackage, FiBookOpen,
  FiArrowRight, FiShield, FiInfo, FiSettings,
} from "react-icons/fi";
import { useAdmin } from "@/contexts/AdminContext";

const cards = [
  { label: "Site Info",   desc: "Edit company name, email, phones, Instagram",   icon: FiGlobe,    to: "/admin/site",      color: "bg-blue-50 border-blue-200 text-blue-700" },
  { label: "Hero",        desc: "Edit the homepage headline and statement",        icon: FiInfo,     to: "/admin/hero",      color: "bg-purple-50 border-purple-200 text-purple-700" },
  { label: "Services",    desc: "Add, edit or remove service entries",             icon: FiLayers,   to: "/admin/services",  color: "bg-green-50 border-green-200 text-green-700" },
  { label: "Divisions",   desc: "Edit division names, taglines, and details",      icon: FiShield,   to: "/admin/divisions", color: "bg-orange-50 border-orange-200 text-orange-700" },
  { label: "Projects",    desc: "Manage project showcase entries",                 icon: FiFolder,   to: "/admin/projects",  color: "bg-pink-50 border-pink-200 text-pink-700" },
  { label: "Products",    desc: "Edit Luba Café product details and capabilities", icon: FiPackage,  to: "/admin/products",  color: "bg-cyan-50 border-cyan-200 text-cyan-700" },
  { label: "LUBA Learn",  desc: "Manage course tracks and registration info",      icon: FiBookOpen, to: "/admin/courses",   color: "bg-indigo-50 border-indigo-200 text-indigo-700" },
  { label: "Settings",    desc: "Change admin password and reset data",            icon: FiSettings, to: "/admin/settings",  color: "bg-gray-50 border-gray-200 text-gray-700" },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item    = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export function AdminDashboard() {
  const { data } = useAdmin();

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0E2746]">Welcome back, Admin 👋</h1>
        <p className="mt-1 text-sm text-[#A7B0BE]">
          Manage every section of the Luba Technologies Group website from here.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Services",  value: data.services.length },
          { label: "Projects",  value: data.projects.length },
          { label: "Divisions", value: data.divisions.length },
          { label: "Courses",   value: data.divisions.find(d => d.key === "luba-learn")?.courses?.length ?? 0 },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-[#A7B0BE] bg-white p-5 shadow-sm">
            <div className="text-3xl font-black text-[#0E2746]">{s.value}</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#A7B0BE]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Section cards */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} variants={item}>
              <Link
                to={card.to}
                className="group flex flex-col gap-4 rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-fit rounded-xl border p-3 ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-[#0E2746]">{card.label}</div>
                  <div className="mt-1 text-xs text-[#A7B0BE] leading-relaxed">{card.desc}</div>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-[#0E2746]/50 group-hover:text-[#0E2746] transition-colors">
                  Edit <FiArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Site preview link */}
      <div className="mt-10 rounded-2xl border border-[#A7B0BE] bg-[#0E2746] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold text-white">Live Website</div>
          <div className="text-xs text-[#A7B0BE] mt-0.5">{data.site.url}</div>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#0E2746] hover:bg-[#E8ECF2] transition-all"
        >
          <FiGlobe className="h-3.5 w-3.5" />
          Open Site
          <FiArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
