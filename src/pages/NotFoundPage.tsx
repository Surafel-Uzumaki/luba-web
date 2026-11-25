import { FiAlertCircle, FiArrowRight, FiHome, FiMail } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { paths } from "@/config/routePaths";
import { usePageMeta } from "@/hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Page not found", "That address is not a page on the Luba Technologies site.");

  return (
    <div className="w-full bg-white/40 px-6 py-28 sm:px-12 sm:py-36">
      <div className="max-w-3xl">
        <SectionHeading
          as="h1"
          kicker="Error 404"
          title="This page is not on the site."
          lede="The address requested does not correspond to any published route in the Luba Technologies architecture."
          icon={<FiAlertCircle className="h-4 w-4" />}
        />

        <div className="mt-10 flex flex-wrap gap-4">
          <Button to={paths.home} size="xl" className="group">
            <FiHome className="h-5 w-5" />
            <span>Return to Homepage</span>
            <FiArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="secondary" to={paths.contact} size="xl">
            <FiMail className="h-5 w-5" />
            <span>Contact Support</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
