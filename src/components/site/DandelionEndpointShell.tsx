import Link from "next/link";
import { ArrowLeft, BookOpen, Code, Layers } from "lucide-react";
import type { ReactNode } from "react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { DANDELION_ENDPOINTS, type DandelionEndpoint } from "~/data/site-content";

interface DandelionEndpointShellProps {
  endpoint: DandelionEndpoint;
  activeTab: "overview" | "documentation" | "examples";
  children: ReactNode;
}

export function DandelionEndpointShell({
  endpoint,
  activeTab,
  children,
}: DandelionEndpointShellProps) {
  const tabs = [
    {
      id: "overview" as const,
      label: "Overview",
      href: `/dandelion/${endpoint.slug}`,
      icon: Layers,
    },
    {
      id: "documentation" as const,
      label: "Documentation",
      href: `/dandelion/${endpoint.slug}/documentation`,
      icon: BookOpen,
    },
    {
      id: "examples" as const,
      label: "Examples",
      href: `/dandelion/${endpoint.slug}/examples`,
      icon: Code,
    },
  ];

  return (
    <SiteLayout
      title={`${endpoint.name} — Dandelion APIs · Gimbalabs`}
      description={endpoint.summary}
      activeSection="dandelion"
    >
      <PageHero
        title={endpoint.name}
        subtitle={endpoint.summary}
        badgeText={`${endpoint.category} · ${endpoint.protocol} · Port ${endpoint.defaultPort}`}
        theme="dandelion"
        variant="photo"
        backgroundImage="/images/site/dandelion-bg.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dandelion", href: "/dandelion" },
          { label: endpoint.name },
        ]}
      />

      {/* Sub-route Navigation Tabs */}
      <div className="border-b border-[#001E64]/14 bg-[#F8F7F2]/92 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-4 sm:gap-4 sm:px-10">
          <nav
            aria-label="Endpoint sections"
            className="no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto sm:gap-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={isSelected ? "page" : undefined}
                  className={`inline-flex min-h-[48px] shrink-0 items-center gap-1.5 border-b-2 px-2.5 text-xs font-medium whitespace-nowrap transition-colors sm:min-h-[52px] sm:gap-2 sm:px-4 sm:text-sm ${
                    isSelected
                      ? "border-[#001E64] text-[#001E64]"
                      : "border-transparent text-[#3E4C63] hover:text-[#001E64]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#008578] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          <Link
            href="/dandelion"
            className="inline-flex shrink-0 items-center gap-1.5 py-2 text-xs font-medium text-[#3E4C63] hover:text-[#001E64]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All 12 Dandelion Services</span>
          </Link>
        </div>
      </div>

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-6 sm:gap-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">{children}</div>

          <aside className="min-w-0 space-y-6">
            <div className="border border-[#001E64]/14 bg-white/92 p-6 backdrop-blur-[2px]">
              <h2 className="font-display text-sm font-medium text-[#001E64]">
                Switch Endpoint
              </h2>
              <ul className="mt-4 space-y-1">
                {DANDELION_ENDPOINTS.map((item) => {
                  const isCurrent = item.slug === endpoint.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={
                          activeTab === "overview"
                            ? `/dandelion/${item.slug}`
                            : `/dandelion/${item.slug}/${activeTab}`
                        }
                        className={`font-mono-tabular block rounded-md px-3 py-2 text-xs transition-colors ${
                          isCurrent
                            ? "bg-[#070E2B] font-medium text-[#00DCC8]"
                            : "text-[#3E4C63] hover:bg-[#EFECE3]/70 hover:text-[#001E64]"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
