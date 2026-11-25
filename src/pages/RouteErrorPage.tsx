import { isRouteErrorResponse, useRouteError } from "react-router";
import { FiAlertTriangle, FiRefreshCw, FiHome } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { paths } from "@/config/routePaths";

function detailFor(error: unknown): string {
  if (isRouteErrorResponse(error)) {
    return `The router returned HTTP ${error.status}. Reload the page or return to the main dashboard.`;
  }
  return "This view stopped before it could finish rendering. The remainder of the application runtime is intact.";
}

export function RouteErrorPage() {
  const error = useRouteError();

  return (
    <div className="min-h-screen w-full bg-white/40 flex items-center justify-center px-6 py-20 text-[#0E2746]">
      <div className="w-full max-w-2xl rounded-3xl border-2 border-[#0E2746] bg-white/40 p-8 sm:p-14 shadow-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#0E2746] bg-white/40 px-4 py-1 text-xs font-bold uppercase text-[#0E2746]">
          <FiAlertTriangle className="h-4 w-4" />
          <span>Runtime Exception</span>
        </div>

        <h1 className="mt-5 font-sans text-3xl sm:text-4xl font-semibold text-[#0E2746]">
          This page could not be displayed.
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#0E2746]/80 font-medium">
          {detailFor(error)}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button
            type="button"
            onClick={() => window.location.reload()}
            size="lg"
            className="gap-2"
          >
            <FiRefreshCw className="h-4 w-4" />
            <span>Reload Application</span>
          </Button>
          <Button variant="secondary" to={paths.home} size="lg" className="gap-2">
            <FiHome className="h-4 w-4" />
            <span>Return Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
