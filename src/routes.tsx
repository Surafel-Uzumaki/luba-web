import { createBrowserRouter } from "react-router";
import { PageLayout } from "@/components/layout/PageLayout";
import { AdminLayout } from "@/admin/components/AdminLayout";
import { AdminGuard } from "@/admin/components/AdminGuard";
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

import { AdminLoginPage }         from "@/admin/pages/AdminLoginPage";
import { AdminDashboard }         from "@/admin/pages/AdminDashboard";
import { AdminSitePage }          from "@/admin/pages/AdminSitePage";
import { AdminHeroPage }          from "@/admin/pages/AdminHeroPage";
import { AdminServicesPage }      from "@/admin/pages/AdminServicesPage";
import { AdminDivisionsPage }     from "@/admin/pages/AdminDivisionsPage";
import { AdminProjectsPage }      from "@/admin/pages/AdminProjectsPage";
import { AdminProductsPage }      from "@/admin/pages/AdminProductsPage";
import { AdminCoursesPage }       from "@/admin/pages/AdminCoursesPage";
import { AdminCopyPage }          from "@/admin/pages/AdminCopyPage";
import { AdminSocialsPage }       from "@/admin/pages/AdminSocialsPage";
import { AdminSettingsPage }      from "@/admin/pages/AdminSettingsPage";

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
