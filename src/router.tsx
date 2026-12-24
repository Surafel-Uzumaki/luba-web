import { createBrowserRouter } from "react-router";
import { PageLayout } from "@/components/layout/PageLayout";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { paths } from "@/config/routePaths";

import { AboutPage }              from "@/pages/AboutPage";
import { ContactPage }            from "@/pages/ContactPage";
import { HomePage }               from "@/pages/HomePage";
import { LubaLearnRegisterPage }  from "@/pages/LubaLearnRegisterPage";
import { NotFoundPage }           from "@/pages/NotFoundPage";
import { ProductsPage }           from "@/pages/ProductsPage";
import { ProjectsPage }           from "@/pages/ProjectsPage";
import { RouteErrorPage }         from "@/pages/RouteErrorPage";
import { ServicesPage }           from "@/pages/ServicesPage";

import { AdminLoginPage }         from "@/pages/admin/AdminLoginPage";
import { AdminDashboard }         from "@/pages/admin/AdminDashboard";
import { AdminSitePage }          from "@/pages/admin/AdminSitePage";
import { AdminHeroPage }          from "@/pages/admin/AdminHeroPage";
import { AdminServicesPage }      from "@/pages/admin/AdminServicesPage";
import { AdminDivisionsPage }     from "@/pages/admin/AdminDivisionsPage";
import { AdminProjectsPage }      from "@/pages/admin/AdminProjectsPage";
import { AdminProductsPage }      from "@/pages/admin/AdminProductsPage";
import { AdminCoursesPage }       from "@/pages/admin/AdminCoursesPage";
import { AdminCopyPage }          from "@/pages/admin/AdminCopyPage";
import { AdminSocialsPage }       from "@/pages/admin/AdminSocialsPage";
import { AdminSettingsPage }      from "@/pages/admin/AdminSettingsPage";

export const router = createBrowserRouter([
  /* ── Public site ───────────────────────────────────── */
  {
    path: paths.home,
    element: <PageLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true,              element: <HomePage /> },
      { path: "about",            element: <AboutPage /> },
      { path: "services",         element: <ServicesPage /> },
      { path: "products",         element: <ProductsPage /> },
      { path: "projects",         element: <ProjectsPage /> },
      { path: "contact",          element: <ContactPage /> },
      { path: "register",         element: <LubaLearnRegisterPage /> },
      { path: "*",                element: <NotFoundPage /> },
    ],
  },

  /* ── Admin login (no layout) ────────────────────────── */
  {
    path: paths.adminLogin,
    element: <AdminLoginPage />,
  },

  /* ── Admin panel (guarded) ──────────────────────────── */
  {
    path: paths.admin,
    element: (
      <AdminGuard>
        <AdminLayout />
      </AdminGuard>
    ),
    children: [
      { index: true,              element: <AdminDashboard /> },
      { path: "site",             element: <AdminSitePage /> },
      { path: "hero",             element: <AdminHeroPage /> },
      { path: "services",         element: <AdminServicesPage /> },
      { path: "divisions",        element: <AdminDivisionsPage /> },
      { path: "projects",         element: <AdminProjectsPage /> },
      { path: "products",         element: <AdminProductsPage /> },
      { path: "courses",          element: <AdminCoursesPage /> },
      { path: "copy",             element: <AdminCopyPage /> },
      { path: "socials",          element: <AdminSocialsPage /> },
      { path: "settings",         element: <AdminSettingsPage /> },
    ],
  },
]);
