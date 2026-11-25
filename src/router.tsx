import { createBrowserRouter } from "react-router";
import { PageLayout } from "@/components/layout/PageLayout";
import { paths } from "@/config/routePaths";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { LubaLearnRegisterPage } from "@/pages/LubaLearnRegisterPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { RouteErrorPage } from "@/pages/RouteErrorPage";
import { ServicesPage } from "@/pages/ServicesPage";

export const router = createBrowserRouter([
  {
    path: paths.home,
    element: <PageLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "services", element: <ServicesPage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "register", element: <LubaLearnRegisterPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
