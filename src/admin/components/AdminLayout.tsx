import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiBookOpen,
  FiEdit3,
  FiExternalLink,
  FiFolder,
  FiGlobe,
  FiHome,
  FiInfo,
  FiLayers,
  FiLogOut,
  FiMenu,
  FiPackage,
  FiSettings,
  FiShare2,
  FiX,
} from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import { paths } from "@/config/routePaths";
import { cn } from "@/lib/classNames";

type NavEntry = { label: string; to: string; icon: typeof FiHome };

const NAV_GROUPS: { heading: string; items: NavEntry[] }[] = [
  {
    heading: "Overview",
    items: [{ label: "Dashboard", to: paths.admin, icon: FiHome }],
  },
  {
    heading: "Content",
    items: [
      { label: "Hero",           to: "/admin/hero",      icon: FiInfo    },
      { label: "Site Info",      to: "/admin/site",      icon: FiGlobe   },
      { label: "Services",       to: "/admin/services",  icon: FiLayers  },
      { label: "Divisions",      to: "/admin/divisions", icon: FiEdit3   },
      { label: "Projects",       to: "/admin/projects",  icon: FiFolder  },
      { label: "Products",       to: "/admin/products",  icon: FiPackage },
      { label: "LUBA Learn",     to: "/admin/courses",   icon: FiBookOpen},
      { label: "Page Copy",      to: "/admin/copy",      icon: FiEdit3   },
      { label: "Social Media",   to: "/admin/socials",   icon: FiShare2  },
    ],
  },
  {
    heading: "System",
    items: [{ label: "Settings", to: "/admin/settings",  icon: FiSettings}],
  },
];

const ALL_NAV = NAV_GROUPS.flatMap((g) => g.items);

function isActive(pathname: string, to: string) {
  return to === paths.admin ? pathname === paths.admin : pathname.startsWith(to);
}

function currentLabel(pathname: string) {
  return ALL_NAV.find((item) => isActive(pathname, item.to))?.label ?? "Admin";
}

export function AdminLayout() {
  const { logout } = useAdmin();
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(paths.adminLogin, { replace: true });
  };

  const SidebarInner = () => (
    <div className="admin-sidebar flex h-full flex-col">
      {/* Brand */}
      <div className="border-b border-white/[0.08] px-5 py-5">
        <Link to={paths.admin} onClick={() => setDrawerOpen(false)} className="block">
          <div className="flex items-center gap-3">
            {/* Icon mark only */}
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
              <svg viewBox="0 0 250 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" aria-hidden="true">
                <g transform="translate(5, 7) scale(1.0)">
                  <path fill="#E8ECF2" d="M15 182 L129 11 L150 46 L81 150 L144 145 C130 164 115 181 101 182 Z" />
                  <path fill="#E8ECF2" d="M162 66 L235 182 L188 182 L151 123 L125 123 Z" />
                </g>
              </svg>
            </div>
            {/* Wordmark */}
            <div className="min-w-0">
              <p className="text-[1.1rem] font-bold leading-none tracking-tight text-white">
                Luba
              </p>
              <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-white/40">
                Technologies Group
              </p>
            </div>
          </div>
        </Link>
        {/* Divider + badge */}
        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white/40">
            Content Admin
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" title="Panel active" />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5 scrollbar-hide">
        {NAV_GROUPS.map((group) => (
          <div key={group.heading}>
            <p className="mb-1.5 px-3 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/30">
              {group.heading}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(location.pathname, item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setDrawerOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-[0.82rem] font-medium transition-all duration-150",
                        active
                          ? "bg-white/[0.12] text-white shadow-sm"
                          : "text-white/55 hover:bg-white/[0.06] hover:text-white/90",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-[1.05rem] w-[1.05rem] shrink-0",
                          active ? "text-white" : "text-white/40",
                        )}
                      />
                      <span>{item.label}</span>
                      {active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/60" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="space-y-0.5 border-t border-white/[0.08] px-3 py-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-[0.82rem] font-medium text-white/50 transition-all hover:bg-white/[0.06] hover:text-white/90"
        >
          <FiExternalLink className="h-4 w-4 shrink-0 text-white/35" />
          View website
        </a>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[0.82rem] font-medium text-white/50 transition-all hover:bg-red-500/20 hover:text-red-300"
        >
          <FiLogOut className="h-4 w-4 shrink-0 text-white/35" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-root flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden w-[220px] shrink-0 flex-col lg:flex">
        <SidebarInner />
      </aside>

      {/* Mobile drawer backdrop */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed left-0 top-0 z-50 flex h-full w-[220px] flex-col lg:hidden"
            >
              <SidebarInner />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white px-5 shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 lg:hidden"
            >
              {drawerOpen ? (
                <FiX className="h-5 w-5" />
              ) : (
                <FiMenu className="h-5 w-5" />
              )}
            </button>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Admin</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-slate-700">
                {currentLabel(location.pathname)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:flex"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              Site
            </a>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0E2746] text-xs font-semibold text-white">
              A
            </div>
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
