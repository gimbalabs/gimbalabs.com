import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Play, Check } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { CodeCopyBlock } from "~/components/site/CodeCopyBlock";
import { STARTER_KITS, type StarterKit } from "~/data/site-content";

interface Props {
  kit: StarterKit;
}

export default function CskDetailPage({ kit }: Props) {
  const [activeTabId, setActiveTabId] = useState(kit.tabs[0]?.id ?? "");
  const activeTab =
    kit.tabs.find((tab) => tab.id === activeTabId) ?? kit.tabs[0];

  return (
    <SiteLayout
      title={`${kit.code}: ${kit.title} — Cardano Starter Kits · Gimbalabs`}
      description={kit.summary}
      activeSection="pbl"
    >
      <PageHero
        title={kit.title}
        subtitle={kit.summary}
        badgeText={`${kit.code} · ${kit.level} · ${kit.estimatedTime}`}
        theme="csk"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: "Cardano Starter Kits", href: "/pbl/csk" },
          { label: kit.code },
        ]}
      />

      {/* Interactive Tabs (max 1 video per tab + text + markdown sections) */}
      <div className="border-b border-[#001E64]/14 bg-[#F8F7F2]/92 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-4 sm:gap-4 sm:px-10">
          <div
            role="tablist"
            aria-label={`${kit.code} modules`}
            className="no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto sm:gap-1"
          >
            {kit.tabs.map((tab) => {
              const selected = tab.id === activeTab?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-[48px] shrink-0 border-b-2 px-2.5 text-xs font-medium whitespace-nowrap transition-colors sm:min-h-[52px] sm:px-4 sm:text-sm ${
                    selected
                      ? "border-[#001E64] text-[#001E64]"
                      : "border-transparent text-[#3E4C63] hover:text-[#001E64]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/pbl/csk"
            className="inline-flex shrink-0 items-center gap-1.5 py-2 text-xs font-medium text-[#3E4C63] hover:text-[#001E64]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Starter Kits</span>
          </Link>
        </div>
      </div>

      {activeTab && (
        <section role="tabpanel" className="bg-transparent py-12 sm:py-16">
          <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
              <div className="min-w-0 space-y-8">
                <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-10">
                  <h2 className="font-display text-2xl font-medium text-[#001E64] sm:text-3xl">
                    {activeTab.title}
                  </h2>

                  {activeTab.videoTitle && activeTab.videoUrl && (
                    <div className="mt-6 flex flex-col justify-between gap-4 bg-[#070E2B] p-5 text-white sm:flex-row sm:items-center sm:p-6">
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00DCC8] text-[#070E2B]">
                          <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono-tabular text-xs text-[#00DCC8]">
                            Session Video · {activeTab.videoDuration ?? "Walkthrough"}
                          </p>
                          <h3 className="font-display text-base font-medium text-white">
                            {activeTab.videoTitle}
                          </h3>
                        </div>
                      </div>
                      <a
                        href={activeTab.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gl-btn-step inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#00DCC8] px-4 text-xs font-medium text-[#070E2B] hover:bg-[#55F0DE]"
                      >
                        <span>Watch Video</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  <div className="mt-8 space-y-8">
                    {activeTab.markdownSections.map((section) => (
                      <div key={section.heading} className="space-y-4">
                        <h3 className="font-display text-xl font-medium text-[#001E64]">
                          {section.heading}
                        </h3>
                        {section.paragraphs.map((p, idx) => (
                          <p
                            key={idx}
                            className="max-w-[68ch] text-base leading-7 text-[#3E4C63]"
                          >
                            {p}
                          </p>
                        ))}
                        {section.bullets && (
                          <ul className="space-y-2 pt-1">
                            {section.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {section.code && (
                          <div className="pt-2">
                            <CodeCopyBlock
                              title={section.heading}
                              language="cardano"
                              code={section.code}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="min-w-0 space-y-6">
                <div className="border border-[#001E64]/14 bg-white/92 p-6">
                  <h3 className="font-display text-sm font-medium text-[#001E64]">
                    Switch Starter Kit
                  </h3>
                  <ul className="mt-4 space-y-1">
                    {STARTER_KITS.map((item) => {
                      const isCurrent = item.id === kit.id;
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/pbl/csk/${item.id}`}
                            className={`block rounded-md px-3 py-2 text-xs transition-colors ${
                              isCurrent
                                ? "bg-[#070E2B] font-medium text-[#00DCC8]"
                                : "text-[#3E4C63] hover:bg-[#EFECE3] hover:text-[#001E64]"
                            }`}
                          >
                            <span className="font-mono-tabular mr-2">{item.code}</span>
                            <span>{item.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: STARTER_KITS.map((k) => ({ params: { id: k.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const id = typeof params?.id === "string" ? params.id : "";
  const kit = STARTER_KITS.find((k) => k.id === id);
  if (!kit) return { notFound: true };
  return { props: { kit } };
};
