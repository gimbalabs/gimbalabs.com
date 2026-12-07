import Link from "next/link";
import { ArrowRight, Code2, Compass, Layers, Server, Users } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { TouchpointsTable } from "~/components/site/TouchpointsTable";

const PATHWAYS = [
  {
    title: "Start with Cardano Starter Kits",
    description:
      "New to Cardano development? Follow self-paced tabs covering keys, UTxOs, native tokens, and Dandelion queries.",
    href: "/pbl/csk",
    cta: "Open Starter Kits",
    icon: Compass,
  },
  {
    title: "Join Plutus PBL",
    description:
      "Enroll in our four-month fellowship track to build full-stack validators, minting policies, and treasury utilities.",
    href: "/pbl/plutus",
    cta: "Explore PPBL",
    icon: Code2,
  },
  {
    title: "Demo at Gimbalabs Playground",
    description:
      "Show early prototypes every Tuesday at 16:00 UTC and gather peer feedback in an open builder circle.",
    href: "/pbl/playground",
    cta: "Visit Playground",
    icon: Users,
  },
  {
    title: "Become a Dandelion Node Operator",
    description:
      "Run Dandelion Lite infrastructure on Mainnet or Preprod to help decentralize Cardano APIs for learners.",
    href: "/dandelion",
    cta: "View Dandelion Setup",
    icon: Server,
  },
  {
    title: "Contribute to Brand & Commons",
    description:
      "Collaborate on the Season 7 Brand Kit, Bounties Platform, Piece of Pie Yearbook, or Sustainability Hackathon.",
    href: "/brand-kit",
    cta: "Open Brand Kit",
    icon: Layers,
  },
];

export default function ParticipatePage() {
  return (
    <SiteLayout
      title="Participate — Gimbalabs"
      description="Five clear entry points to learn, build, operate Dandelion nodes, and contribute to Gimbalabs."
      activeSection="participate"
    >
      <PageHero
        sideImage="/images/site/playground-zoom.jpg"
        sideImagePosition="object-[60%_center]"
        title="Participate in Gimbalabs"
        subtitle="There is no gatekeeper between learning and contributing."
        description="Choose a pathway below—start with Starter Kits, demo in Playground, join Plutus PBL, or operate Dandelion infrastructure."
        badgeText="5 Contribution Pathways"
        theme="teal"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Participate" }]}
        actions={[
          { label: "See Weekly Calendar", href: "/calendar" },
          { label: "Contact Stewards", href: "/contact", variant: "secondary" },
        ]}
      />

      <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">Contribution Pathways</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PATHWAYS.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <Link
                  key={pathway.title}
                  href={pathway.href}
                  className="gl-card-link group flex min-w-0 flex-col justify-between border border-[#001E64]/14 bg-white/92 p-6 transition-colors hover:bg-[#EFECE3]/65 sm:p-7"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#001E64]/14 bg-white text-[#001E64]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display mt-5 text-xl font-medium text-[#001E64] group-hover:underline">
                      {pathway.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#3E4C63]">
                      {pathway.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#001E64]">
                    <span>{pathway.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <TouchpointsTable />
    </SiteLayout>
  );
}
