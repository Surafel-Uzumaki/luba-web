import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Service, Division } from "@/data/services";
import type { ProjectKind } from "@/data/projects";
import { services as defaultServices, divisions as defaultDivisions } from "@/data/services";
import { projectKinds as defaultProjects } from "@/data/projects";
import { cafeProduct as defaultProduct } from "@/data/products";
import { site as defaultSite, navItems as defaultNavItems } from "@/config/site";
import { loadContent, saveContent } from "@/lib/supabase";

// Mutable versions of the strict site / product types.
export type SocialLink = {
  id: string;
  platform: "instagram" | "telegram" | "whatsapp" | "tiktok" | "linkedin" | "twitter" | "youtube" | "facebook" | "other";
  label: string;
  url: string;
  handle: string;
  enabled: boolean;
};

export type MutableSite = {
  name: string;
  shortName: string;
  productName: string;
  url: string;
  domainLabel: string;
  email: string;
  phones: readonly [string, string];
  phoneDisplay: string;
  phoneTel: readonly [string, string];
  instagram: string;
  instagramHandle: string;
  statement: string;
};

export type MutableProduct = {
  name: string;
  summary: string;
  lede: string;
  facts: string[];
  delivery: string[];
  capabilities: { title: string; text: string }[];
};

export type MutableHero = {
  headline: string;
  statement: string;
  subLede: string;
};

export type MutableNav = { to: string; label: string };

export type MutableCopy = {
  homeServicesTitle: string;
  homeServicesLede: string;
  ctaTitle: string;
  ctaBody: string;
  servicesTitle: string;
  servicesLede: string;
  projectsTitle: string;
  projectsLede: string;
  aboutTitle: string;
  aboutIntro: string;
  standardsTitle: string;
  standardsLede: string;
  contactTitle: string;
  contactLede: string;
  registerTitleA: string;
  registerTitleB: string;
};

export type PasswordChangeResult =
  | { ok: true }
  | { ok: false; field: "current" | "new" | "confirm"; message: string };

type AdminData = {
  site: MutableSite;
  hero: MutableHero;
  nav: MutableNav[];
  copy: MutableCopy;
  socials: SocialLink[];
  services: Service[];
  divisions: Division[];
  projects: ProjectKind[];
  product: MutableProduct;
  updatedAt: string | null;
};

type AdminContextType = {
  isAuthenticated: boolean;
  data: AdminData;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  changePassword: (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string,
  ) => Promise<PasswordChangeResult>;
  updateSite: (site: Partial<MutableSite>) => void;
  updateHero: (hero: Partial<MutableHero>) => void;
  updateNav: (nav: MutableNav[]) => void;
  updateCopy: (copy: Partial<MutableCopy>) => void;
  updateSocials: (socials: SocialLink[]) => void;
  updateServices: (services: Service[]) => void;
  updateDivisions: (divisions: Division[]) => void;
  updateProjects: (projects: ProjectKind[]) => void;
  updateProduct: (product: MutableProduct) => void;
  exportContent: () => string;
  importContent: (json: string) => boolean;
  resetToDefaults: () => void;
};

// The shipped credential is stored as a salted SHA-256 digest, never as
// plaintext, so reading the client bundle does not reveal the password.
// A replacement password set from Settings is persisted the same way.
const DEFAULT_PASSWORD_DIGEST =
  "sha256-20a27a07d24e840ef3533ee08c6d0976a308d131b7514056caf0b6ca05424f36";
const PASSWORD_KEY = "luba-admin-password";
const STORAGE_KEY = "luba-admin-data";
const AUTH_KEY = "luba-admin-auth";

const HERO_SUB_LEDE =
  "From virtual education and floor software to offensive security and creative media — every division of Luba Technologies Group is built to give clients ownership, not dependency.";

const defaultCopy: MutableCopy = {
  homeServicesTitle: "Four divisions. One standard of execution.",
  homeServicesLede:
    "LUBA Learn delivers practical tech education. LUBA Software Solution builds single-tenant software. LUBA Cyber Solution conducts security assessments. LUBA Media produces brand identity and content.",
  ctaTitle: "Tell us what you want to build, learn, or launch.",
  ctaBody:
    "Every engagement across Luba Technologies Group starts with understanding your exact requirements — whether that is a course track, a software deployment, a security assessment, or a media project.",
  servicesTitle: "Four divisions built for client ownership.",
  servicesLede:
    "LUBA Learn educates. LUBA Software Solution builds single-tenant software. LUBA Cyber Solution conducts security assessments. LUBA Media designs and manages brand presence. Every engagement is scoped, executed, and handed over — not rented.",
  projectsTitle: "The kind of work LUBA Cyber & Software Solutions delivers.",
  projectsLede:
    "These are archetypes of operational software built by LUBA Software Solution, the software engineering division of Luba Technologies Group. This is not a public client list. We do not publish named customers, case studies, or confidential financial metrics on this site.",
  aboutTitle: "Why we build standalone systems",
  aboutIntro:
    "Luba Technologies Group is structured around four divisions: LUBA Learn, LUBA Software Solution, LUBA Cyber Solution, and LUBA Media. Each operates independently but is held to the same standard — deterministic output, no shared infrastructure, and work that is handed to the client rather than rented from a platform.",
  standardsTitle: "Standards that apply across all divisions.",
  standardsLede:
    "From education delivery to penetration testing, software deployments, and media production — all four divisions of Luba Technologies Group operate under the same non-negotiable standards.",
  contactTitle: "Write when you are ready.",
  contactLede:
    "Whether you are inquiring about LUBA Learn courses, a LUBA Software Solution build, a LUBA Cyber Solution security assessment, or a LUBA Media project — draft your note below. The form validates locally and formats your message for direct email correspondence.",
  registerTitleA: "Learn real skills.",
  registerTitleB: "Build your future.",
};

const defaultSocials: SocialLink[] = [
  { id: "instagram", platform: "instagram", label: "Instagram", url: "https://instagram.com/luba_technologies", handle: "@luba_technologies", enabled: true },
  { id: "telegram",  platform: "telegram",  label: "Telegram",  url: "",                                        handle: "",                     enabled: false },
  { id: "whatsapp",  platform: "whatsapp",  label: "WhatsApp",  url: "",                                        handle: "",                     enabled: false },
  { id: "tiktok",    platform: "tiktok",    label: "TikTok",    url: "",                                        handle: "",                     enabled: false },
  { id: "linkedin",  platform: "linkedin",  label: "LinkedIn",  url: "",                                        handle: "",                     enabled: false },
];

const defaultData: AdminData = {
  site: { ...defaultSite } as MutableSite,
  hero: {
    headline: "Technology that works for the people running it.",
    statement: defaultSite.statement,
    subLede: HERO_SUB_LEDE,
  },
  nav: defaultNavItems.map((item) => ({ to: item.to, label: item.label })),
  copy: { ...defaultCopy },
  socials: defaultSocials,
  services: defaultServices,
  divisions: defaultDivisions,
  projects: defaultProjects,
  product: {
    name: defaultProduct.name,
    summary: defaultProduct.summary,
    lede: defaultProduct.lede,
    facts: [...defaultProduct.facts],
    delivery: [...defaultProduct.delivery],
    capabilities: defaultProduct.capabilities.map((c) => ({ ...c })),
  },
  updatedAt: null,
};

async function digest(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(`luba:${value}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `sha256-${hex}`;
}

const AdminContext = createContext<AdminContextType | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_KEY) === "true",
  );
  const [passwordDigest, setPasswordDigest] = useState<string | null>(() =>
    localStorage.getItem(PASSWORD_KEY),
  );
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState<AdminData>(() => {
    // Start with localStorage as instant fallback while Supabase loads
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultData;
    try {
      const parsed = JSON.parse(stored) as Partial<AdminData>;
      return {
        site:      { ...defaultData.site,    ...parsed.site    },
        hero:      { ...defaultData.hero,    ...parsed.hero    },
        nav:       parsed.nav                ?? defaultData.nav,
        copy:      { ...defaultData.copy,    ...parsed.copy    },
        socials:   parsed.socials            ?? defaultData.socials,
        services:  parsed.services           ?? defaultData.services,
        divisions: parsed.divisions          ?? defaultData.divisions,
        projects:  parsed.projects           ?? defaultData.projects,
        product:   { ...defaultData.product, ...parsed.product },
        updatedAt: parsed.updatedAt          ?? null,
      };
    } catch {
      return defaultData;
    }
  });

  // ── Load from Supabase on mount ──────────────────────────────────────────
  useEffect(() => {
    loadContent().then((remote) => {
      if (remote) {
        const parsed = remote as Partial<AdminData>;
        const merged: AdminData = {
          site:      { ...defaultData.site,    ...parsed.site    },
          hero:      { ...defaultData.hero,    ...parsed.hero    },
          nav:       parsed.nav                ?? defaultData.nav,
          copy:      { ...defaultData.copy,    ...parsed.copy    },
          socials:   parsed.socials            ?? defaultData.socials,
          services:  parsed.services           ?? defaultData.services,
          divisions: parsed.divisions          ?? defaultData.divisions,
          projects:  parsed.projects           ?? defaultData.projects,
          product:   { ...defaultData.product, ...parsed.product },
          updatedAt: parsed.updatedAt          ?? null,
        };
        setData(merged);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      }
      setLoading(false);
    });
  }, []);

  // ── Persist to localStorage + Supabase on every data change ─────────────
  useEffect(() => {
    if (loading) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    saveContent(data as unknown as Record<string, unknown>);
  }, [data, loading]);

  useEffect(() => {
    if (isAuthenticated) sessionStorage.setItem(AUTH_KEY, "true");
    else sessionStorage.removeItem(AUTH_KEY);
  }, [isAuthenticated]);

  const login = async (password: string): Promise<boolean> => {
    const attempt = await digest(password);
    const expected = passwordDigest ?? DEFAULT_PASSWORD_DIGEST;
    const ok = attempt === expected;
    if (ok) setIsAuthenticated(true);
    return ok;
  };

  const logout = () => setIsAuthenticated(false);

  const changePassword = async (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string,
  ): Promise<PasswordChangeResult> => {
    const currentAttempt = await digest(currentPassword);
    const expected = passwordDigest ?? DEFAULT_PASSWORD_DIGEST;
    if (currentAttempt !== expected) {
      return { ok: false, field: "current", message: "Current password is incorrect." };
    }
    if (newPassword.length < 8) {
      return { ok: false, field: "new", message: "New password must be at least 8 characters." };
    }
    if (newPassword !== confirmPassword) {
      return { ok: false, field: "confirm", message: "New passwords do not match." };
    }
    const next = await digest(newPassword);
    setPasswordDigest(next);
    localStorage.setItem(PASSWORD_KEY, next);
    return { ok: true };
  };

  const commit = (updater: (prev: AdminData) => AdminData) =>
    setData((prev) => ({ ...updater(prev), updatedAt: new Date().toISOString() }));

  const updateSite = (site: Partial<MutableSite>) =>
    commit((prev) => ({ ...prev, site: { ...prev.site, ...site } }));

  const updateHero = (hero: Partial<MutableHero>) =>
    commit((prev) => ({ ...prev, hero: { ...prev.hero, ...hero } }));

  const updateNav = (nav: MutableNav[]) => commit((prev) => ({ ...prev, nav }));

  const updateCopy = (copy: Partial<MutableCopy>) =>
    commit((prev) => ({ ...prev, copy: { ...prev.copy, ...copy } }));

  const updateSocials = (socials: SocialLink[]) =>
    commit((prev) => ({ ...prev, socials }));

  const updateServices = (services: Service[]) =>
    commit((prev) => {
      // The services list is the single source of truth. Division blocks on the
      // public pages render `division.services`, so regroup the flat list into
      // each division on every write to keep both views in sync.
      const divisions = prev.divisions.map((division) => ({
        ...division,
        services: services.filter((s) => s.divisionKey === division.key),
      }));
      return { ...prev, services, divisions };
    });

  const updateDivisions = (divisions: Division[]) =>
    commit((prev) => ({ ...prev, divisions }));

  const updateProjects = (projects: ProjectKind[]) =>
    commit((prev) => ({ ...prev, projects }));

  const updateProduct = (product: MutableProduct) =>
    commit((prev) => ({ ...prev, product }));

  const exportContent = () => JSON.stringify(data, null, 2);

  const importContent = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as Partial<AdminData>;
      if (!parsed || typeof parsed !== "object") return false;
      setData((prev) => ({
        site: { ...prev.site, ...parsed.site },
        hero: { ...prev.hero, ...parsed.hero },
        nav: parsed.nav ?? prev.nav,
        copy: { ...prev.copy, ...parsed.copy },
        socials: parsed.socials ?? prev.socials,
        services: parsed.services ?? prev.services,
        divisions: parsed.divisions ?? prev.divisions,
        projects: parsed.projects ?? prev.projects,
        product: { ...prev.product, ...parsed.product },
        updatedAt: new Date().toISOString(),
      }));
      return true;
    } catch {
      return false;
    }
  };

  const resetToDefaults = () => {
    setData({ ...defaultData, updatedAt: null });
    sessionStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(PASSWORD_KEY);
    setPasswordDigest(null);
    setIsAuthenticated(false);
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        data,
        login,
        logout,
        changePassword,
        updateSite,
        updateHero,
        updateNav,
        updateCopy,
        updateSocials,
        updateServices,
        updateDivisions,
        updateProjects,
        updateProduct,
        exportContent,
        importContent,
        resetToDefaults,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
