import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { PPBL_MONTHS, type PpblMonth } from "~/data/site-content";

interface Props {
  month: PpblMonth;
}

export default function PpblMonthPage({ month }: Props) {
  const prevMonth = PPBL_MONTHS.find((m) => m.number === month.number - 1);
  const nextMonth = PPBL_MONTHS.find((m) => m.number === month.number + 1);

  return (
    <SiteLayout
      title={`${month.title} — PPBL · Gimbalabs`}
      description={month.summary}
      activeSection="plutus"
    >
      <PageHero
        title={month.title}
        subtitle={month.focus}
        description={month.summary}
        badgeText={`Plutus PBL · Month ${month.number} of 4`}
        theme="plutus"
        variant="photo"
        backgroundImage="/images/site/ppbl-scaffolding.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: "Plutus PBL", href: "/pbl/plutus" },
          { label: `Month ${month.number}` },
        ]}
      />

      <section className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">Tasks &amp; Deliverables</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {month.tasks.map((task) => (
              <Link
                key={task.slug}
                href={`/pbl/plutus/${month.slug}/${task.slug}`}
                className="gl-card-link group flex flex-col justify-between border border-[#001E64]/14 bg-white/92 p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#3E4C63]">
                    <span className="font-mono-tabular rounded-full bg-[#BFDBFE] px-2.5 py-0.5 font-medium text-[#001E64]">
                      {task.code}
                    </span>
                    <span className="font-mono-tabular">{task.duration}</span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-medium text-[#001E64] group-hover:underline">
                    {task.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#3E4C63]">{task.summary}</p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#001E64]">
                  <span>View Task Spec</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#001E64]/14 pt-8">
            {prevMonth ? (
              <Link
                href={`/pbl/plutus/${prevMonth.slug}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#0F172A] hover:text-[#001E64]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous: Month {prevMonth.number}</span>
              </Link>
            ) : (
              <Link
                href="/pbl/plutus"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#0F172A] hover:text-[#001E64]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Plutus PBL Overview</span>
              </Link>
            )}

            {nextMonth && (
              <Link
                href={`/pbl/plutus/${nextMonth.slug}`}
                className="gl-btn-step inline-flex items-center gap-2 rounded-full bg-[#001E64] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#032A79]"
              >
                <span>Next: Month {nextMonth.number}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: PPBL_MONTHS.map((m) => ({ params: { month: m.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = typeof params?.month === "string" ? params.month : "";
  const month = PPBL_MONTHS.find((m) => m.slug === slug);
  if (!month) return { notFound: true };
  return { props: { month } };
};
