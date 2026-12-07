import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { CodeCopyBlock } from "~/components/site/CodeCopyBlock";
import {
  PPBL_MONTHS,
  type PpblMonth,
  type PpblTask,
} from "~/data/site-content";

interface Props {
  month: PpblMonth;
  task: PpblTask;
}

export default function PpblTaskDetailPage({ month, task }: Props) {
  return (
    <SiteLayout
      title={`${task.code}: ${task.title} — PPBL · Gimbalabs`}
      description={task.summary}
      activeSection="plutus"
    >
      <PageHero
        title={task.title}
        subtitle={task.summary}
        badgeText={`${task.code} · Month ${month.number} · ${task.duration}`}
        theme="plutus"
        variant="photo"
        backgroundImage="/images/site/ppbl-scaffolding.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: "Plutus PBL", href: "/pbl/plutus" },
          { label: `Month ${month.number}`, href: `/pbl/plutus/${month.slug}` },
          { label: task.code },
        ]}
      />

      <section className="bg-transparent py-12 sm:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-6 sm:gap-10 sm:px-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0 space-y-8">
            <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-[#001E64]">
                Learning Objectives
              </h2>
              <ul className="mt-5 space-y-3">
                {task.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-base text-[#0F172A]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#008578]"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display mb-3 text-xl font-medium text-[#001E64]">
                Starter Reference Snippet
              </h2>
              <CodeCopyBlock
                title={`${task.code} Reference`}
                language="cardano"
                code={task.codeExample}
              />
            </div>

            <div className="pt-2">
              <Link
                href={`/pbl/plutus/${month.slug}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#0F172A] hover:text-[#001E64]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to {month.title}</span>
              </Link>
            </div>
          </div>

          <aside className="min-w-0 space-y-6">
            <div className="border border-[#001E64]/14 bg-white/92 p-6 sm:p-7">
              <h2 className="font-display text-lg font-medium text-[#001E64]">
                Expected Deliverables
              </h2>
              <ul className="mt-4 space-y-2.5">
                {task.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-[#3E4C63]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]"
                      aria-hidden="true"
                    />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#070E2B] p-7 text-white">
              <h2 className="font-display text-lg font-medium">Need Help on This Task?</h2>
              <p className="mt-2 text-sm leading-6 text-[#B8C7E6]">
                Bring questions to PPBL Office Hours on Wednesdays at 15:30 UTC or
                Thursday Live Coding at 14:00 UTC.
              </p>
              <Link
                href="/calendar"
                className="gl-btn-step mt-5 inline-flex min-h-[38px] items-center rounded-full bg-[#00DCC8] px-4 text-xs font-medium text-[#070E2B]"
              >
                Check Weekly Schedule
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: PPBL_MONTHS.flatMap((m) =>
    m.tasks.map((t) => ({ params: { month: m.slug, task: t.slug } })),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const monthSlug = typeof params?.month === "string" ? params.month : "";
  const taskSlug = typeof params?.task === "string" ? params.task : "";
  const month = PPBL_MONTHS.find((m) => m.slug === monthSlug);
  const task = month?.tasks.find((t) => t.slug === taskSlug);
  if (!month || !task) return { notFound: true };
  return { props: { month, task } };
};
