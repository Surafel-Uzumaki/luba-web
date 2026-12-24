import { Link } from "react-router";
import {
  FiArrowUp,
  FiMail,
  FiDatabase,
  FiCheck,
  FiPhone,
} from "react-icons/fi";
import {
  FiInstagram, FiLinkedin, FiTwitter, FiYoutube, FiFacebook,
} from "react-icons/fi";
import { FaTelegram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { LubaLogo } from "@/components/ui/LubaLogo";
import { Button } from "@/components/ui/Button";
import { useAdmin } from "@/contexts/AdminContext";
import type { SocialLink } from "@/contexts/AdminContext";
import { paths as routePaths } from "@/config/routePaths";

const SOCIAL_ICONS: Record<SocialLink["platform"], React.ElementType> = {
  instagram: FiInstagram,
  telegram:  FaTelegram,
  whatsapp:  FaWhatsapp,
  tiktok:    FaTiktok,
  linkedin:  FiLinkedin,
  twitter:   FiTwitter,
  youtube:   FiYoutube,
  facebook:  FiFacebook,
  other:     FiMail,
};

export function Footer() {
  const { data } = useAdmin();
  const site = data.site;
  const navItems = data.nav;
  const activeSocials = data.socials.filter((s) => s.enabled && s.url);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-[#A7B0BE] bg-white/60 text-[#0E2746] overflow-hidden">
      {/* Pre-Footer Action Section */}
      <div className="w-full border-b border-[#A7B0BE]/60 px-6 py-14 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h3 className="mt-4 font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0E2746]">
              Ready to work with Luba Technologies Group?
            </h3>
            <p className="mt-2 text-base text-[#0E2746]/75 max-w-2xl">
              Whether you need education, a secure software deployment, a penetration test, or brand and media work — reach out and we will scope the right engagement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button to={routePaths.contact} variant="primary" size="lg">
              <FiMail className="h-4 w-4" />
              <span>Contact Engineering</span>
            </Button>
            <Button to={routePaths.products} variant="secondary" size="lg">
              Explore {site.productName}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer Navigation Columns */}
      <div className="w-full px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-4">
            <LubaLogo theme="light" size="md" />
            <p className="text-sm leading-relaxed text-[#0E2746]/75 pt-2">
              {site.statement} LUBA Learn, LUBA Software Solution, LUBA Cyber Solution, and LUBA Media — four divisions built on the same standard: client-owned output, no shared infrastructure, no platform dependency.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs font-semibold text-[#0E2746]">
              <div className="flex items-center gap-2">
                <FiDatabase className="h-4 w-4 text-[#0E2746]" />
                <span>Isolated DB per deployment</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheck className="h-4 w-4 text-[#0E2746]" />
                <span>Manual verified payment ledger</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#0E2746] uppercase">
              Divisions & Profile
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#0E2746]/75 transition-colors duration-150 hover:text-[#0E2746] hover:underline underline-offset-4 font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#0E2746] uppercase">
              Services & Solutions
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#0E2746]/75 font-medium">
              <li>
                <Link to={routePaths.products} className="hover:text-[#0E2746] transition">
                  {site.productName} POS Terminal
                </Link>
              </li>
              <li>
                <Link to={routePaths.services} className="hover:text-[#0E2746] transition">
                  Cash & Bank Transfer Audit
                </Link>
              </li>
              <li>
                <Link to={routePaths.about} className="hover:text-[#0E2746] transition">
                  About The Group
                </Link>
              </li>
              <li>
                <Link to={routePaths.projects} className="hover:text-[#0E2746] transition">
                  Project Archetypes
                </Link>
              </li>
              <li>
                <Link to={routePaths.contact} className="hover:text-[#0E2746] transition">
                  Get In Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Inquiries */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#0E2746] uppercase">
              Direct Inquiries
            </h4>
            <p className="mt-4 text-sm text-[#0E2746]/75">
              Direct correspondence via email, phone, or Instagram:
            </p>
            <p className="mt-2 text-base font-bold">
              <a
                href={`mailto:${site.email}`}
                className="text-[#0E2746] underline decoration-[#A7B0BE] hover:decoration-[#0E2746] transition"
              >
                {site.email}
              </a>
            </p>

            {/* Phone numbers */}
            <div className="mt-3 flex items-start gap-2">
              <FiPhone className="h-4 w-4 text-[#0E2746] shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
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

            {/* Social channels */}
            {activeSocials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {activeSocials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.platform];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#A7B0BE] bg-white/55 px-3.5 py-1.5 text-xs font-semibold text-[#0E2746] transition-all hover:border-[#0E2746] hover:bg-white"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{social.handle || social.label}</span>
                    </a>
                  );
                })}
              </div>
            )}

            <div className="mt-4 rounded-lg border border-[#A7B0BE] bg-white/55 p-3 text-xs leading-relaxed text-[#0E2746]/75">
              This public site does not send server emails. Notes drafted via the contact page are generated locally in your browser.
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Architectural Note */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#A7B0BE] pt-8 text-xs text-[#0E2746]/75 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Public corporate profile at {site.domainLabel}. Single-tenant deployments are independent and isolated.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-[#A7B0BE] bg-white/55 px-3.5 py-1.5 text-xs font-semibold text-[#0E2746] transition-all duration-150 hover:border-[#0E2746] hover:bg-white/70 cursor-pointer"
          >
            <span>Back to top</span>
            <FiArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
