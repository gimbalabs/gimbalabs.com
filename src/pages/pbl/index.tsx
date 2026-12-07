import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { Quadrant2x2, type QuadrantItem } from "~/components/site/QuadrantGrid";
import { StorySection } from "~/components/site/StorySection";
import { TouchpointsTable } from "~/components/site/TouchpointsTable";
import {
  ContentCardSection,
  type ContentCardData,
} from "~/components/site/ContentCard";
import { COMMUNITY_LINKS, PBL_PROJECTS, STARTER_KITS } from "~/data/site-content";

const WHY_PBL_ITEMS: QuadrantItem[] = [
  {
    code: "01",
    title: "Intrinsically Motivating Tasks",
    description:
      "Education makes the greatest impact when learners solve real problems they care about rather than repeating artificial textbook exercises.",
    linkLabel: "Browse Cardano Starter Kits",
    href: "/pbl/csk",
  },
  {
    code: "02",
    title: "Supportive Builder Environment",
    description:
      "Weekly office hours, Thursday live coding, and Tuesday Playground keep learners unblocked and connected to experienced mentors.",
    linkLabel: "See Weekly Touchpoints",
    href: "/calendar",
  },
  {
    code: "03",
    title: "Full-Stack Integration",
    description:
      "Validators never live in a vacuum. Builders connect on-chain Plutus logic directly to TypeScript wallets, Dandelion APIs, and live UIs.",
    linkLabel: "Explore Plutus PBL",
    href: "/pbl/plutus",
  },
  {
    code: "04",
    title: "Reusable Ecosystem Patterns",
    description:
      "Every cohort produces documented templates and open-source blueprints that future teams and communities can fork and adapt.",
    linkLabel: "Read What Is Gimbalabs",
    href: "/blog/what-is-gimbalabs",
  },
];

const RECENT_HIGHLIGHTS: ContentCardData[] = STARTER_KITS.slice(0, 3).map((kit) => ({
  id: kit.id,
  title: kit.title,
  description: kit.summary,
  href: `/pbl/csk/${kit.id}`,
  badge: kit.code,
  meta: kit.estimatedTime,
  theme: "csk",
  preview: (kit.tabs[0]?.markdownSections.find((s) => s.code)?.code ?? "")
    .split("\n")[0]
    ?.replace(/\s*\\$/, ""),
}));

export default function PblIndexPage() {
  return (
    <SiteLayout
      title="Project-Based Learning — Gimbalabs"
      description="Gimbalabs creates spaces for people to learn by building together—explore Plutus PBL, Cardano Starter Kits, Playground, and Open Spaces."
      activeSection="pbl"
    >
      <PageHero
        sideImage="/images/site/pbl-sketch.jpg"
        sideImagePosition="object-[60%_center]"
        title="Project-Based Learning at Gimbalabs"
        subtitle="Gimbalabs creates spaces for people to learn by building together."
        description="We believe that education makes the greatest impact when intrinsically motivating tasks are combined with a supportive environment."
        badgeText="PBL · Starter Kits + PPBL + Playground"
        theme="teal"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "PBL" }]}
        actions={[
          { label: "Start Plutus PBL", href: "/pbl/plutus" },
          {
            label: "Cardano Starter Kits",
            href: "/pbl/csk",
            variant: "secondary",
          },
        ]}
      />

      <Quadrant2x2
        title="Why Project-Based Learning?"
        lead="We believe that education makes the greatest impact when intrinsically motivating tasks are combined with a supportive environment."
        centerLabel="Learn by Doing"
        items={WHY_PBL_ITEMS}
      />

      <section className="border-b border-[#001E64]/14 bg-[#F8F7F2]/88 py-10 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 sm:px-10">
          <p className="text-xs font-medium text-[#3E4C63]">
            Further reading &amp; companion learning platforms:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={COMMUNITY_LINKS.andamio}
              target="_blank"
              rel="noopener noreferrer"
              className="gl-btn-step inline-flex items-center gap-1.5 rounded-full border border-[#001E64]/20 bg-white px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>Andamio Open Courses</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={COMMUNITY_LINKS.plutusPbl}
              target="_blank"
              rel="noopener noreferrer"
              className="gl-btn-step inline-flex items-center gap-1.5 rounded-full border border-[#001E64]/20 bg-white px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>plutuspbl.io</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/pbl/csk"
              className="gl-btn-step inline-flex items-center gap-1.5 rounded-full bg-[#001E64] px-4 py-2 text-xs font-medium text-white hover:bg-[#032A79]"
            >
              <span>Cardano Starter Kits</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-transparent pt-16 sm:pt-20">
        <div className="mx-auto max-w-[1320px] px-6 pb-12 sm:px-10">
          <div className="max-w-3xl">
            <h2 className="gl-display-md text-[#001E64]">
              PBL Opportunities at Gimbalabs
            </h2>
            <p className="mt-3 text-base leading-7 text-[#3E4C63]">
              Scroll through our active learning tracks and collaborative working spaces.
              Each project links directly to its curriculum, schedule, and starter tasks.
            </p>
          </div>
        </div>

        <div>
          {PBL_PROJECTS.map((project, index) => (
            <StorySection
              key={project.slug}
              title={project.title}
              subtitle={project.subtitle}
              description={project.summary}
              highlights={project.highlights}
              ctaLabel={project.ctaLabel}
              ctaHref={project.href}
              scheduleLabel={project.scheduleLabel}
              theme={project.theme}
              imageSrc={project.imageSrc}
              reverse={index % 2 === 1}
              showVideoBadge={false}
            />
          ))}
        </div>
      </section>

      <TouchpointsTable />

      <ContentCardSection
        title="Recent Cardano Starter Kits"
        seeAllLabel="See All Starter Kits"
        seeAllHref="/pbl/csk"
        items={RECENT_HIGHLIGHTS}
      />
    </SiteLayout>
  );
}
