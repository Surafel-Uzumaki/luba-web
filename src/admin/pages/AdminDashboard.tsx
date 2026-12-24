import { Link } from "react-router";
import {
  FiArrowRight,
  FiBookOpen,
  FiEdit3,
  FiExternalLink,
  FiFolder,
  FiGlobe,
  FiInfo,
  FiLayers,
  FiPackage,
  FiSettings,
} from "react-icons/fi";
import { useAdmin } from "@/context/AdminContext";
import { AdminPage, Panel } from "@/admin/components/AdminUI";
import { cn } from "@/lib/classNames";

export function AdminDashboard() {
  const { data } = useAdmin();

  const learnDiv = data.divisions.find((d) => d.key === "luba-learn");
  const courseCount = learnDiv?.courses?.length ?? 0;
  const liveCount = data.services.filter((s) => !s.comingSoon).length;
  const soonCount = data.services.filter((s) => s.comingSoon).length;

  const stats = [
    { label: "Total services",   value: data.services.length,    sub: `${liveCount} live, ${soonCount} upcoming` },
    { label: "Divisions",        value: data.divisions.length,   sub: "Active divisions"                          },
    { label: "Project types",    value: data.projects.length,    sub: "Operational archetypes"                    },
    { label: "Course tracks",    value: courseCount,             sub: "LUBA Learn tracks"                         },
  ];

  const sections = [
    { label: "Hero",          detail: "Homepage headline, statement, and supporting text.",       icon: FiInfo,     to: "/admin/hero",      count: null },
    { label: "Site Info",     detail: "Company name, email, phones, and social links.",           icon: FiGlobe,    to: "/admin/site",      count: null },
    { label: "Services",      detail: `${data.services.length} entries — ${soonCount} upcoming.`,icon: FiLayers,   to: "/admin/services",  count: data.services.length },
    { label: "Divisions",     detail: "Names, taglines, and call-to-action labels.",              icon: FiEdit3,    to: "/admin/divisions", count: data.divisions.length },
    { label: "Projects",      detail: "Operational archetype entries on the projects page.",      icon: FiFolder,   to: "/admin/projects",  count: data.projects.length },
    { label: "Products",      detail: `${data.product.name} overview and capabilities.`,         icon: FiPackage,  to: "/admin/products",  count: data.product.capabilities.length },
    { label: "LUBA Learn",    detail: "Course tracks and registration settings.",                 icon: FiBookOpen, to: "/admin/courses",   count: courseCount },
    { label: "Page Copy",     detail: "Headings and lead paragraphs for every page.",             icon: FiEdit3,    to: "/admin/copy",      count: null },
    { label: "Settings",      detail: "Admin password, content export, and reset.",              icon: FiSettings, to: "/admin/settings",  count: null },
  ];

  return (
    <AdminPage
      title="Dashboard"
      description="Every editable section of the website, with a summary of what is currently stored."
      actions={
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
        >
          <FiExternalLink className="h-4 w-4" />
          Open website
        </a>
      }
    >
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80"
          >
            <p className="text-3xl font-bold tabular-nums text-[#0E2746]">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold text-slate-700">{stat.label}</p>
            <p className="mt-0.5 text-[0.7rem] text-slate-400">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Content sections */}
      <Panel
        title="Content sections"
        description="Click any row to edit that section of the site."
      >
        <ul className="-mx-5 -mb-5">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <li key={section.to}>
                <Link
                  to={section.to}
                  className={cn(
                    "group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50",
                    index !== sections.length - 1 && "border-b border-slate-100",
                  )}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition-colors group-hover:border-[#0E2746]/20 group-hover:bg-[#0E2746]/5 group-hover:text-[#0E2746]">
                    <Icon className="h-[1.05rem] w-[1.05rem]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">{section.label}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{section.detail}</p>
                  </div>
                  {section.count !== null && (
                    <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[0.7rem] font-semibold tabular-nums text-slate-500">
                      {section.count}
                    </span>
                  )}
                  <FiArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-slate-500" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Panel>

      {/* Footer note */}
      <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            {data.updatedAt
              ? <>Last saved <strong className="text-slate-600">{new Date(data.updatedAt).toLocaleString()}</strong></>
              : "No edits saved yet in this browser."}
          </p>
          <p className="text-xs text-slate-400">
            Edits live in this browser's storage. Export JSON from Settings to persist them.
          </p>
        </div>
      </div>
    </AdminPage>
  );
}
