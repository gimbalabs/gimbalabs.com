import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { LongTextBlock } from "~/components/site/LongTextBlock";
import { PBL_PROJECTS, type PblProjectItem } from "~/data/site-content";

interface Props {
  project: PblProjectItem;
}

const DYNAMIC_SLUGS = ["andamio", "open-spaces", "sustainability"];

export default function PblProjectDetailPage({ project }: Props) {
  return (
    <SiteLayout
      title={`${project.title} — PBL · Gimbalabs`}
      description={project.summary}
      activeSection="pbl"
    >
      <PageHero
        sideImage={project.imageSrc}
        sideImagePosition="object-[65%_center]"
        title={project.title}
        subtitle={project.subtitle}
        description={project.summary}
        badgeText={project.scheduleLabel}
        theme={project.theme}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: project.title },
        ]}
        actions={[
          { label: "Explore All PBL Tracks", href: "/pbl" },
          { label: "View Calendar", href: "/calendar", variant: "secondary" },
        ]}
      />

      <LongTextBlock title="Initiative Overview" width="two-thirds" paragraphs={project.overviewParagraphs} />

      <section className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="min-w-0 border border-[#001E64]/14 bg-white/92 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-[#001E64]">
                Key Outcomes &amp; Focus Areas
              </h2>
              <ul className="mt-6 space-y-3.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#0F172A]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#008578]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-col justify-between bg-[#070E2B] p-6 text-white sm:p-8">
              <div>
                <h2 className="font-display text-2xl font-medium text-white">
                  Get Involved
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#B8C7E6]">
                  Connect with stewards and active contributors during our weekly sessions
                  or explore related Season 7 initiatives.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/participate"
                  className="gl-btn-step inline-flex min-h-[42px] items-center justify-between rounded-full bg-[#00DCC8] px-5 text-xs font-medium text-[#070E2B] hover:bg-[#55F0DE]"
                >
                  <span>Contribution Pathways</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {project.slug === "sustainability" && (
                  <Link
                    href="/sustainability-hackathon-interest"
                    className="gl-btn-step inline-flex min-h-[42px] items-center justify-between rounded-full border border-[#69C6C7]/30 px-5 text-xs font-medium text-white hover:border-[#00DCC8]"
                  >
                    <span>Sustainability Hackathon Form</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: DYNAMIC_SLUGS.map((project) => ({ params: { project } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = typeof params?.project === "string" ? params.project : "";
  const project = PBL_PROJECTS.find(
    (p) => p.slug === slug && DYNAMIC_SLUGS.includes(p.slug),
  );
  if (!project) return { notFound: true };
  return { props: { project } };
};
