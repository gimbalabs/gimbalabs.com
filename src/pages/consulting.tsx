import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { LongTextBlock } from "~/components/site/LongTextBlock";

const ENGAGEMENTS = [
  {
    title: "Sponsor PPBL Developers",
    tag: "Fellowships",
    description:
      "Gimbalabs partners with Cardano startups to sponsor additional Plutus Project-Based Learning fellows—connecting your engineering backlog with mentored builders.",
    points: [
      "Direct alignment with real protocol milestones",
      "Weekly technical mentorship through PPBL Office Hours",
      "Transparent open-source deliverables",
    ],
  },
  {
    title: "Custom PBL & Onboarding Curriculum",
    tag: "Curriculum",
    description:
      "Turn your protocol documentation into an interactive Project-Based Learning course on Andamio or custom Starter Kits.",
    points: [
      "Task-based competency design instead of passive slides",
      "Repeatable onboarding for developer communities",
      "Integrates directly with Dandelion test environments",
    ],
  },
  {
    title: "Dandelion & Cardano Architecture Advisory",
    tag: "Infrastructure",
    description:
      "Design resilient Cardano API infrastructure, UTxO state machines, and transaction pipelines with experienced operators.",
    points: [
      "Dandelion Lite node topology & HAProxy scaling",
      "eUTxO validator audits for double-satisfaction & CIP compliance",
      "Pragmatic off-chain indexing via Koios, Ogmios, and DB-Sync",
    ],
  },
];

export default function ConsultingPage() {
  return (
    <SiteLayout
      title="Consulting & Developer Sponsorship — Gimbalabs"
      description="Partner with Gimbalabs to sponsor PPBL developers, design Project-Based Learning courses, or architect Cardano infrastructure."
      activeSection="consulting"
    >
      <PageHero
        sideImage="/images/site/hex-lightfield.jpg"
        sideImagePosition="object-[70%_center]"
        title="Consulting & Partnerships"
        subtitle="Need Plutus developers, custom onboarding curricula, or Cardano architecture guidance?"
        description="Gimbalabs collaborates with mission-driven teams across Cardano to bridge technical education and production delivery."
        badgeText="Partnerships & Fellowships"
        theme="plutus"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Consulting" }]}
        actions={[
          { label: "Contact Us", href: "/contact" },
          {
            label: "Explore Plutus PBL",
            href: "/pbl/plutus",
            variant: "secondary",
          },
        ]}
      />

      <LongTextBlock
        title="How We Work with Ecosystem Teams"
        width="two-thirds"
        paragraphs={[
          "Traditional consulting often creates dependency without leaving behind internal capability. At Gimbalabs, our engagements combine hands-on engineering with open-source scaffolding so your team and community grow stronger together.",
          "If you are launching a Cardano product and need Plutus developers, you can also work directly with our PPBL team or sponsor additional fellows.",
        ]}
      />

      <section className="bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">Engagement Tracks</h2>

          <div className="mt-10 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 lg:grid-cols-3">
            {ENGAGEMENTS.map((track) => (
              <article
                key={track.title}
                className="flex flex-col justify-between bg-white/92 p-8"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[#3E4C63]">
                    {track.tag}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-medium text-[#001E64]">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#3E4C63]">
                    {track.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#001E64]/14 pt-5">
                    {track.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="gl-btn-step inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-xs font-medium text-white hover:bg-[#032A79]"
                  >
                    <span>Discuss This Track</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
