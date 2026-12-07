import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { LongTextBlock } from "~/components/site/LongTextBlock";
import { STARTER_KITS } from "~/data/site-content";

export default function CskIndexPage() {
  return (
    <SiteLayout
      title="Cardano Starter Kits — Gimbalabs"
      description="Your entry point to building on Cardano—modular starter kits with focused video walkthroughs, text guides, and CLI snippets."
      activeSection="pbl"
    >
      <PageHero
        sideImage="/images/site/pbl-sketch.jpg"
        sideImagePosition="object-[60%_center]"
        title="Cardano Starter Kits"
        subtitle="Your entry point to building on Cardano."
        description="Self-paced, hands-on starter modules designed to take you from your first Preprod query to minting tokens and writing validators."
        badgeText="CSK · Nested Inside PBL"
        theme="csk"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: "Cardano Starter Kits" },
        ]}
        actions={[
          { label: "Start CSK-001", href: "/pbl/csk/csk-001" },
          {
            label: "Advance to Plutus PBL",
            href: "/pbl/plutus",
            variant: "secondary",
          },
        ]}
      />

      <LongTextBlock
        title="Learn One Focused Concept at a Time"
        width="two-thirds"
        paragraphs={[
          "Each Cardano Starter Kit is organized into focused tabs. Every tab pairs concise markdown documentation, runnable CLI or TypeScript snippets, and at most one dedicated video walkthrough—so you can learn by doing without information overload.",
          "When you complete a starter kit or run into a question, bring it to Tuesday Gimbalabs Playground at 16:00 UTC.",
        ]}
      />

      <section className="bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">All Starter Kits</h2>

          <div className="mt-10 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-2 lg:grid-cols-3">
            {STARTER_KITS.map((kit) => (
              <Link
                key={kit.id}
                href={`/pbl/csk/${kit.id}`}
                className="group flex flex-col justify-between bg-white/92 p-7 transition-colors hover:bg-[#EFECE3]/65"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#3E4C63]">
                    <span className="font-mono-tabular rounded-full bg-[#FDE68A] px-2.5 py-0.5 font-medium text-[#001E64]">
                      {kit.code}
                    </span>
                    <span className="font-mono-tabular">
                      {kit.level} · {kit.estimatedTime}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-medium text-[#001E64] group-hover:underline">
                    {kit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#3E4C63]">{kit.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#001E64]/14 pt-4 text-xs font-medium text-[#3E4C63] group-hover:text-[#001E64]">
                  <span>{kit.tabs.length} Interactive Tabs</span>
                  <span className="inline-flex items-center gap-1">
                    <span>Open Kit</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
