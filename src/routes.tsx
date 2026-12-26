import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import { PageLayout } from "@/components/layout/PageLayout";
import { paths } from "@/config/routePaths";

// ── Public pages (eagerly loaded) ────────────────────────────────────────────
import { HomePage }               from "@/pages/HomePage";
import { AboutPage }              from "@/pages/AboutPage";
import { ContactPage }            from "@/pages/ContactPage";
import { LubaLearnRegisterPage }  from "@/pages/LubaLearnRegisterPage";
import { NotFoundPage }           from "@/pages/NotFoundPage";
import { ProductsPage }           from "@/pages/ProductsPage";
import { ProjectsPage }           from "@/pages/ProjectsPage";
import { RouteErrorPage }         from "@/pages/RouteErrorPage";
import { ServicesPage }           from "@/pages/ServicesPage";

// ── Admin (lazy-loaded — not downloaded until /admin is visited) ──────────────
const AdminLayout       = lazy(() => import("@/admin/components/AdminLayout").then(m => ({ default: m.AdminLayout })));
const AdminGuard        = lazy(() => import("@/admin/components/AdminGuard").then(m => ({ default: m.AdminGuard })));
const AdminLoginPage    = lazy(() => import("@/admin/pages/AdminLoginPage").then(m => ({ default: m.AdminLoginPage })));
const AdminDashboard    = lazy(() => import("@/admin/pages/AdminDashboard").then(m => ({ default: m.AdminDashboard })));
const AdminSitePage     = lazy(() => import("@/admin/pages/AdminSitePage").then(m => ({ default: m.AdminSitePage })));
const AdminHeroPage     = lazy(() => import("@/admin/pages/AdminHeroPage").then(m => ({ default: m.AdminHeroPage })));
const AdminServicesPage = lazy(() => import("@/admin/pages/AdminServicesPage").then(m => ({ default: m.AdminServicesPage })));
const AdminDivisionsPage= lazy(() => import("@/admin/pages/AdminDivisionsPage").then(m => ({ default: m.AdminDivisionsPage })));
const AdminProjectsPage = lazy(() => import("@/admin/pages/AdminProjectsPage").then(m => ({ default: m.AdminProjectsPage })));
const AdminProductsPage = lazy(() => import("@/admin/pages/AdminProductsPage").then(m => ({ default: m.AdminProductsPage })));
const AdminCoursesPage  = lazy(() => import("@/admin/pages/AdminCoursesPage").then(m => ({ default: m.AdminCoursesPage })));
const AdminCopyPage     = lazy(() => import("@/admin/pages/AdminCopyPage").then(m => ({ default: m.AdminCopyPage })));
const AdminSocialsPage  = lazy(() => import("@/admin/pages/AdminSocialsPage").then(m => ({ default: m.AdminSocialsPage })));
const AdminSettingsPage = lazy(() => import("@/admin/pages/AdminSettingsPage").then(m => ({ default: m.AdminSettingsPage })));

const AdminFallback = () => (
  <div className="flex h-screen items-center justify-center bg-[#0E2746]">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
  </div>
);

function LazyAdmin({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<AdminFallback />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  /* ── Public site ─────────────────────────────────────── */
  {
    path: paths.home,
    element: <PageLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true,  element: <HomePage /> },
      { path: "about",    element: <AboutPage /> },
      { path: "services", element: <ServicesPage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "contact",  element: <ContactPage /> },
      { path: "register", element: <LubaLearnRegisterPage /> },
      { path: "*",        element: <NotFoundPage /> },
    ],
  },

  /* ── Admin login ──────────────────────────────────────── */
  {
    path: paths.adminLogin,
    element: <LazyAdmin><AdminLoginPage /></LazyAdmin>,
  },

  /* ── Admin panel (guarded, fully lazy) ───────────────── */
  {
    path: paths.admin,
    element: (
      <LazyAdmin>
        <AdminGuard>
          <AdminLayout />
        </AdminGuard>
      </LazyAdmin>
    ),
    children: [
      { index: true,          element: <LazyAdmin><AdminDashboard /></LazyAdmin> },
      { path: "site",         element: <LazyAdmin><AdminSitePage /></LazyAdmin> },
      { path: "hero",         element: <LazyAdmin><AdminHeroPage /></LazyAdmin> },
      { path: "services",     element: <LazyAdmin><AdminServicesPage /></LazyAdmin> },
      { path: "divisions",    element: <LazyAdmin><AdminDivisionsPage /></LazyAdmin> },
      { path: "projects",     element: <LazyAdmin><AdminProjectsPage /></LazyAdmin> },
      { path: "products",     element: <LazyAdmin><AdminProductsPage /></LazyAdmin> },
      { path: "courses",      element: <LazyAdmin><AdminCoursesPage /></LazyAdmin> },
      { path: "copy",         element: <LazyAdmin><AdminCopyPage /></LazyAdmin> },
      { path: "socials",      element: <LazyAdmin><AdminSocialsPage /></LazyAdmin> },
      { path: "settings",     element: <LazyAdmin><AdminSettingsPage /></LazyAdmin> },
    ],
  },
]);
