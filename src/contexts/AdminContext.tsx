import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Service, Division } from "@/data/services";
import type { ProjectKind } from "@/data/projects";
import { services as defaultServices, divisions as defaultDivisions } from "@/data/services";
import { projectKinds as defaultProjects } from "@/data/projects";
import { cafeProduct as defaultProduct } from "@/data/products";
import { site as defaultSite } from "@/config/site";

// Mutable versions of the strict site / product types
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

type AdminData = {
  site: MutableSite;
  services: Service[];
  divisions: Division[];
  projects: ProjectKind[];
  product: MutableProduct;
  heroStatement: string;
};

type AdminContextType = {
  isAuthenticated: boolean;
  data: AdminData;
  login: (password: string) => boolean;
  logout: () => void;
  updateSite: (site: Partial<MutableSite>) => void;
  updateServices: (services: Service[]) => void;
  updateDivisions: (divisions: Division[]) => void;
  updateProjects: (projects: ProjectKind[]) => void;
  updateProduct: (product: MutableProduct) => void;
  updateHeroStatement: (statement: string) => void;
  resetToDefaults: () => void;
};

const ADMIN_PASSWORD = "luba2026admin";
const STORAGE_KEY = "luba-admin-data";
const AUTH_KEY = "luba-admin-auth";

const defaultData: AdminData = {
  site: { ...defaultSite } as MutableSite,
  services: defaultServices,
  divisions: defaultDivisions,
  projects: defaultProjects,
  product: {
    name: defaultProduct.name,
    summary: defaultProduct.summary,
    lede: defaultProduct.lede,
    facts: [...defaultProduct.facts],
    delivery: [...defaultProduct.delivery],
    capabilities: [...defaultProduct.capabilities],
  },
  heroStatement: defaultSite.statement,
};

const AdminContext = createContext<AdminContextType | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(AUTH_KEY) === "true";
  });

  const [data, setData] = useState<AdminData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultData;
      }
    }
    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem(AUTH_KEY, String(isAuthenticated));
  }, [isAuthenticated]);

  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
  };

  const updateSite = (site: Partial<MutableSite>) =>
    setData((prev) => ({ ...prev, site: { ...prev.site, ...site } }));

  const updateServices = (services: Service[]) =>
    setData((prev) => ({ ...prev, services }));

  const updateDivisions = (divisions: Division[]) =>
    setData((prev) => ({ ...prev, divisions }));

  const updateProjects = (projects: ProjectKind[]) =>
    setData((prev) => ({ ...prev, projects }));

  const updateProduct = (product: MutableProduct) =>
    setData((prev) => ({ ...prev, product }));

  const updateHeroStatement = (statement: string) =>
    setData((prev) => ({ ...prev, heroStatement: statement }));

  const resetToDefaults = () => {
    if (confirm("Reset all content to defaults? This cannot be undone.")) {
      setData(defaultData);
      alert("All data has been reset to defaults.");
    }
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated, data, login, logout,
        updateSite, updateServices, updateDivisions,
        updateProjects, updateProduct, updateHeroStatement,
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
