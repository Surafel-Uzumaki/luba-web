import { Navigate } from "react-router";
import { useAdmin } from "@/contexts/AdminContext";
import { paths } from "@/config/routePaths";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdmin();
  if (!isAuthenticated) return <Navigate to={paths.adminLogin} replace />;
  return <>{children}</>;
}
