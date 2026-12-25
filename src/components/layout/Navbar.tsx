import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiArrowRight,
  FiCheck,
  FiBookOpen,
} from "react-icons/fi";
import { LubaLogo } from "@/components/ui/LubaLogo";
import { Button } from "@/components/ui/Button";
import { paths } from "@/config/routePaths";
import { useAdmin } from "@/context/AdminContext";
import { cn } from "@/lib/classNames";

export function Navbar() {
  const { data } = useAdmin();
  const navItems = data.nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopItems = navItems.filter((item) => item.to !== paths.contact);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300 ease-out border-b overflow-hidden",
        scrolled
          ? "bg-white/65 backdrop-blur-md border-[#A7B0BE] shadow-sm py-2 sm:py-3"
          : "bg-white/50 border-[#A7B0BE]/40 py-2 sm:py-4"
      )}
    >
      <div className="w-full px-4 sm:px-6 lg:px-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <NavLink
          to={paths.home}
          aria-label="Luba Technologies Group Home"
          className="group flex items-center transition-transform hover:scale-[1.01]"
        >
          <LubaLogo theme="light" size="md" />
        </NavLink>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 md:flex">
          {desktopItems.map((item) => {
            const isCurrent =
              item.to === paths.home
                ? location.pathname === paths.home
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === paths.home}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold tracking-tight transition-colors duration-200 rounded-lg",
                  isCurrent
                    ? "text-[#0E2746]"
                    : "text-[#0E2746]/70 hover:text-[#0E2746] hover:bg-[#A7B0BE]/15"
                )}
              >
                {item.label}
                {isCurrent && (
                  <motion.div
                    layoutId="navbar-active-indicator"
                    className="absolute inset-0 rounded-lg bg-[#A7B0BE]/20 border border-[#A7B0BE] -z-10"
                    transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.6 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Register — pill with animated icon */}
          <a
            href={paths.register}
            className="group relative inline-flex items-center gap-2 rounded-full border-2 border-[#0E2746]/20 bg-[#E8ECF2] px-4 py-2 text-xs font-bold tracking-wide text-[#0E2746] transition-all duration-200 hover:border-[#0E2746] hover:bg-[#E8ECF2] hover:shadow-md select-none"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E2746] transition-transform duration-200 group-hover:scale-110">
              <FiBookOpen className="h-3 w-3 text-[#E8ECF2]" />
            </span>
            <span>Register</span>
          </a>

          {/* Inquire — solid pill with animated arrow */}
          <a
            href={paths.contact}
            className="group inline-flex items-center gap-2 rounded-full bg-[#0E2746] px-5 py-2 text-xs font-bold tracking-wide text-[#E8ECF2] shadow-sm transition-all duration-200 hover:shadow-lg hover:scale-[1.03] select-none"
          >
            <span>Inquire</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E8ECF2]/15 transition-transform duration-200 group-hover:translate-x-0.5">
              <FiArrowRight className="h-3 w-3 text-[#E8ECF2]" />
            </span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A7B0BE] bg-white/40 text-[#0E2746] transition hover:bg-[#A7B0BE]/20 md:hidden cursor-pointer"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden border-t border-[#A7B0BE] bg-white/60 backdrop-blur-md px-6 pt-4 pb-6 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isCurrent =
                  item.to === paths.home
                    ? location.pathname === paths.home
                    : location.pathname.startsWith(item.to);

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === paths.home}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition border",
                      isCurrent
                        ? "bg-[#A7B0BE]/20 text-[#0E2746] border-[#A7B0BE]"
                        : "text-[#0E2746]/80 border-transparent hover:bg-[#A7B0BE]/10 hover:text-[#0E2746]"
                    )}
                    onClick={() => setOpen(false)}
                  >
                    <span>{item.label}</span>
                    {isCurrent && <FiCheck className="h-4 w-4 text-[#0E2746]" />}
                  </NavLink>
                );
              })}

              <div className="mt-4 pt-4 border-t border-[#A7B0BE] flex flex-col gap-3">
                <Button
                  to={paths.register}
                  variant="secondary"
                  className="w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  <FiBookOpen className="h-4 w-4" />
                  Register for LUBA Learn
                </Button>
                <Button
                  to={paths.contact}
                  variant="primary"
                  className="w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  Contact Engineering Team
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
