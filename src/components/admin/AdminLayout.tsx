import { useState } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome, FiInfo, FiLayers, FiPackage, FiFolder,
  FiBookOpen, FiSettings, FiLogOut, FiMenu,
  FiGlobe, FiShield,
} from "react-icons/fi";
import { LubaLogo } from "@/components/ui/LubaLogo";
import { useAdmin } from "@/contexts/AdminContext";
import { paths } from "@/config/routePaths";

const NAV = [
  { label: "Dashboard",    icon: FiHome,     to: "/admin" },
  { label: "Site Info",    icon: FiGlobe,    to: "/admin/site" },
  { label: "Hero",         icon: FiInfo,     to: "/admin/hero" },
  { label: "Services",     icon: FiLayers,   to: "/admin/services" },
  { label: "Divisions",    icon: FiShield,   to: "/admin/divisions" },
  { label: "Projects",     icon: FiFolder,   to: "/admin/projects" },
  { label: "Products",     icon: FiPackage,  to: "/admin/products" },
  { label: "LUBA Learn",   icon: FiBookOpen, to: "/admin/courses" },
  { label: "Settings",     icon: FiSettings, to: "/admin/settings" },
];

export function AdminLayout() {
  const { logout } = useAdmin();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(paths.adminLogin);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/10">
        <LubaLogo theme="dark" size="sm" />
        <div className="mt-2 text-xs font-bold uppercase tracking-widest text-[#A7B0BE]/60">Admin Panel</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to || (item.to !== "/admin" && location.pathname.startsWith(item.to));
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                active
                  ? "bg-white text-[#0E2746] shadow-sm"
                  : "text-[#A7B0BE] hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#A7B0BE] hover:bg-white/10 hover:text-white transition-all"
        >
          <FiGlobe className="h-4 w-4 shrink-0" />
          View Website
        </a>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#A7B0BE] hover:bg-red-500/20 hover:text-red-300 transition-all"
        >
          <FiLogOut className="h-4 w-4 shrink-0" />
          Log Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#f4f6f9] overflow-hidden">

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-[#0E2746] shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-60 bg-[#0E2746] z-50 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-[#A7B0BE] px-5 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-[#f4f6f9] transition-colors"
            >
              <FiMenu className="h-5 w-5 text-[#0E2746]" />
            </button>
            <div>
              <span className="text-sm font-bold text-[#0E2746]">
                {NAV.find((n) => n.to === location.pathname || (n.to !== "/admin" && location.pathname.startsWith(n.to)))?.label ?? "Admin"}
              </span>
              <span className="ml-2 text-xs text-[#A7B0BE]">/ Luba Technologies Group</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-xs font-semibold text-[#A7B0BE]">Admin</span>
            <div className="h-8 w-8 rounded-full bg-[#0E2746] flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
