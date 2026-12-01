import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { LongTextBlock } from "~/components/site/LongTextBlock";
import {
  Quadrant2x2,
  Selector4x1,
  type QuadrantItem,
} from "~/components/site/QuadrantGrid";
import {
  ContentCardSection,
  type ContentCardData,
} from "~/components/site/ContentCard";
import {
  COMMUNITY_LINKS,
  PPBL_INTENTIONS,
  PPBL_MONTHS,
} from "~/data/site-content";

const PPBL_DETAILS: QuadrantItem[] = [
  {
    code: "01",
    title: "Get involved",
    description: "PPBL offers four-month fellowships to aspiring builders.",
    linkLabel: "Explore Month 1",
    href: "/pbl/plutus/month-1",
  },
  {
    code: "02",
    title: "Join us",
    description:
      "Weekly office hours at 3:30pm UTC on Wednesdays, and live coding sessions at 2pm UTC on Thursdays.",
    linkLabel: "View Calendar",
    href: "/calendar",
  },
  {
    code: "03",
    title: "Need developers?",
    description:
      "Do you need Plutus developers? Contact us to discuss what our PPBL team can contribute to your project.",
    linkLabel: "Contact Us",
    href: "/contact",
  },
  {
    code: "04",
    title: "Sponsor developers",
    description:
      "Gimbalabs works with other Cardano start-ups to sponsor additional PPBL devs. Contact us if you're interested.",
    linkLabel: "Partnership Tracks",
    href: "/consulting",
  },
];

const HIGHLIGHTED_PPBL_TASKS: ContentCardData[] = PPBL_MONTHS.flatMap((month) =>
  month.tasks
    .filter((t) => t.highlighted)
    .map((task) => ({
      id: `${month.slug}-${task.slug}`,
      title: task.title,
      description: task.summary,
      href: `/pbl/plutus/${month.slug}/${task.slug}`,
      badge: task.code,
      meta: task.duration,
      theme: "plutus" as const,
      preview: task.codeExample.split("\n")[0]?.replace(/\s*\\$/, ""),
    })),
).slice(0, 3);

export default function PlutusPblPage() {
  return (
    <SiteLayout
      title="Plutus Project-Based Learning (PPBL) — Gimbalabs"
      description="Providing scaffolding for builders to create utility on Cardano by integrating Plutus into the full development stack."
      activeSection="plutus"
    >
      <PageHero
        title="Plutus Project-Based Learning"
        subtitle="Providing scaffolding for builders to create utility on Cardano"
        description="Supporting developers to move beyond foundational syntax and integrate Plutus validators into complete decentralized applications."
        badgeText="PPBL · 4-Month Builder Track"
        theme="plutus"
        variant="photo"
        backgroundImage="/images/site/ppbl-scaffolding.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: "Plutus PBL" },
        ]}
        actions={[
          { label: "Start Month 1", href: "/pbl/plutus/month-1" },
          {
            label: "plutuspbl.io",
            href: COMMUNITY_LINKS.plutusPbl,
            variant: "secondary",
            external: true,
          },
        ]}
      />

      <LongTextBlock
        title="Building Utility Across the Full Cardano Stack"
        width="two-thirds"
        paragraphs={[
          "Plutus is the programming language of smart contracts on Cardano.",
          "Plutus Project-Based Learning (PPBL) picks up where Plutus Pioneers leaves off by supporting developers to create real utility and use cases with Plutus, by emphasizing the full integration of Plutus into the development stack. Plutus makes it possible to build decentralized applications on Cardano.",
        ]}
      />

      <Quadrant2x2
        title="How PPBL Works"
        lead="Four ways aspiring developers and Cardano teams participate in Plutus Project-Based Learning."
        centerLabel="PPBL Stack"
        items={PPBL_DETAILS}
      />

      <Selector4x1
        title="PPBL Intentions"
        lead="Select an intention (A–D) to inspect how PPBL scaffolds real builder utility."
        intentions={PPBL_INTENTIONS}
      />

      <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="max-w-3xl">
            <h2 className="gl-display-md text-[#001E64]">PPBL Outcomes by Month</h2>
            <p className="mt-3 text-base leading-7 text-[#3E4C63]">
              Every month focuses on concrete deliverables—click any month or individual
              task to inspect objectives, code examples, and outputs.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {PPBL_MONTHS.map((month) => (
              <div
                key={month.slug}
                className="overflow-hidden border border-[#001E64]/14 bg-white/92 backdrop-blur-[2px]"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#001E64]/14 bg-[#EFECE3]/80 p-6 sm:flex-row sm:items-center sm:px-8">
                  <div>
                    <span className="font-mono-tabular text-xs font-medium text-[#3E4C63]">
                      {month.focus}
                    </span>
                    <h3 className="font-display mt-1 text-xl font-medium text-[#001E64] sm:text-2xl">
                      {month.title}
                    </h3>
                  </div>
                  <Link
                    href={`/pbl/plutus/${month.slug}`}
                    className="gl-btn-step inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#001E64] px-4 text-xs font-medium text-white hover:bg-[#032A79]"
                  >
                    <span>Open Month {month.number}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid gap-4 p-6 sm:p-8 md:grid-cols-3">
                  {month.tasks.map((task) => (
                    <Link
                      key={task.slug}
                      href={`/pbl/plutus/${month.slug}/${task.slug}`}
                      className="gl-card-link group flex flex-col justify-between border border-[#001E64]/14 bg-white p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#3E4C63]">
                          <span className="font-mono-tabular font-medium text-[#001E64]">
                            {task.code}
                          </span>
                          <span className="font-mono-tabular">{task.duration}</span>
                        </div>
                        <h4 className="font-display mt-3 text-base font-medium text-[#001E64] group-hover:underline">
                          {task.title}
                        </h4>
                        <p className="mt-2 text-xs leading-5 text-[#3E4C63]">
                          {task.summary}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#001E64]">
                        <span>Open Task</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#69C6C7]/20 bg-[#070E2B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <h2 className="gl-display-md text-white">
              From On-Chain Validators to Live Interfaces
            </h2>
            <p className="mt-3 text-base leading-7 text-[#B8C7E6]">
              Four layers of every PPBL production build—validator scaffolding, full-stack
              escrow &amp; credential apps, and public architecture sessions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-[#69C6C7]/20 bg-[#00DCC8]/18 md:grid-cols-2">
            {[
              {
                src: "/images/site/ppbl-scaffolding.jpg",
                alt: "Structural scaffolding representing full-stack Cardano builder support",
                label: "01 · On-chain scaffolding",
                pos: "object-center",
              },
              {
                src: "/images/piece-of-pie-yearbook/projects/chaintask/screenshot-01.jpg",
                alt: "ChainTask Cardano escrow smart contract interface",
                label: "02 · Off-chain escrow UI",
                pos: "object-left-top",
              },
              {
                src: "/images/piece-of-pie-yearbook/projects/tracom-credentials/screenshot-01.jpg",
                alt: "TRACOM Credentials on-chain verification portal",
                label: "03 · Verifiable credentials",
                pos: "object-left-top",
              },
              {
                src: "/images/site/pbl-sketch.jpg",
                alt: "Hand-drawn hexagonal eUTxO architecture diagram",
                label: "04 · Playground architecture",
                pos: "object-center",
              },
            ].map((frame) => (
              <div key={frame.label} className="gl-photo-frame relative aspect-[16/10] bg-[#0C1742]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${frame.pos}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070E2B]/80 via-transparent to-transparent"
                />
                <span className="font-mono-tabular absolute bottom-4 left-4 rounded-full bg-[#00DCC8] px-3 py-1 text-xs font-medium text-[#070E2B]">
                  {frame.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContentCardSection
        title="Highlighted PPBL Tasks"
        seeAllLabel="See Month 1 Curriculum"
        seeAllHref="/pbl/plutus/month-1"
        items={HIGHLIGHTED_PPBL_TASKS}
      />
    </SiteLayout>
  );
}
