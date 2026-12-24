import { MotionConfig } from "framer-motion";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AdminProvider } from "./context/AdminContext";

export function App() {
  return (
    <AdminProvider>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </AdminProvider>
  );
}
