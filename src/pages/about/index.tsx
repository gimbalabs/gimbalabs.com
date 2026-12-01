import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { LongTextBlock } from "~/components/site/LongTextBlock";
import { TeamMemberCard } from "~/components/site/TeamMemberCard";
import { TouchpointsTable } from "~/components/site/TouchpointsTable";
import { TEAM_STEWARDS } from "~/data/site-content";

export default function AboutPage() {
  return (
    <SiteLayout
      title="About Gimbalabs — People Learning Together"
      description="Learn how Gimbalabs turns learning into useful Cardano infrastructure, open-source tooling, and sustainable community ecosystems."
      activeSection="about"
    >
      <PageHero
        sideImage="/images/site/open-spaces-call.jpg"
        sideImagePosition="object-[70%_center]"
        title="People Learning Together"
        subtitle="Open, replicable spaces to learn, experiment, and build sustainable public infrastructure."
        description="Gimbalabs started as a place to learn Cardano by building. Today we connect Project-Based Learning, distributed Dandelion APIs, and participatory Open Spaces into one builder commons."
        badgeText="About & Stewards"
        theme="teal"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        actions={[
          { label: "Watch Weekly Updates", href: "/about/weeklyupdates" },
          { label: "Explore Brand Kit", href: "/brand-kit", variant: "secondary" },
        ]}
      />

      <LongTextBlock
        title="From Learning to Sustainability"
        width="two-thirds"
        paragraphs={[
          "Gimbalabs began as a Cardano education initiative built around learning through participation. Instead of only teaching concepts in isolation, builders work on real projects, explore open tools, and solve problems alongside peers.",
          "Years later, our central question connects three stages: how do we help people move from learning, to building something useful, to making that work sustainable?",
          "When we discover approaches that work—whether Plutus Project-Based Learning, Cardano Starter Kits, Dandelion Lite node deployments, or Open Spaces governance—we document and share them so other communities and ecosystems can reuse them freely.",
        ]}
      />

      <TouchpointsTable />

      <section className="bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="gl-display-md text-[#001E64]">Stewards &amp; Contributors</h2>
              <p className="mt-3 text-base leading-7 text-[#3E4C63]">
                Founders, educators, infrastructure operators, and Season 7 stewards
                maintaining Gimbalabs commons.
              </p>
            </div>
            <Link
              href="/participate"
              className="gl-btn-step inline-flex items-center gap-2 rounded-full border border-[#001E64]/20 bg-white px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>Join as a Contributor</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_STEWARDS.map((member) => (
              <TeamMemberCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
