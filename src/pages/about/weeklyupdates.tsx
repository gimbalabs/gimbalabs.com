import { ArrowUpRight, Play, Calendar } from "lucide-react";
import Link from "next/link";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { WEEKLY_UPDATES, COMMUNITY_LINKS } from "~/data/site-content";

export default function WeeklyUpdatesPage() {
  const featured = WEEKLY_UPDATES[0];
  const archive = WEEKLY_UPDATES.slice(1);

  return (
    <SiteLayout
      title="Weekly Updates — Gimbalabs"
      description="Watch the latest Gimbalabs Weekly Update and catch up on Season 7 working groups, PBL cohorts, and Dandelion milestones."
      activeSection="updates"
    >
      <PageHero
        sideImage="/images/site/hex-lightfield.jpg"
        sideImagePosition="object-[70%_center]"
        title="Weekly Updates"
        subtitle="Check out our latest weekly update from the Gimbalabs builder community."
        description="Regular video recaps covering Season 7 initiatives, Plutus PBL cohorts, Dandelion node operators, and Open Spaces highlights."
        badgeText="Video Archive · Season 7"
        theme="teal"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Weekly Updates" },
        ]}
        actions={[
          {
            label: "Open YouTube Channel",
            href: COMMUNITY_LINKS.youtube,
            external: true,
          },
          { label: "Join Live on Calendar", href: "/calendar", variant: "secondary" },
        ]}
      />

      {featured && (
        <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
            <div className="overflow-hidden border border-[#69C6C7]/20 bg-[#070E2B] text-white">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                <div className="relative flex min-h-[260px] w-full min-w-0 flex-col items-center justify-center border-b border-[#69C6C7]/20 bg-[#0C1742] p-6 text-center sm:min-h-[320px] sm:p-8 lg:border-r lg:border-b-0">
                  {featured.youtubeEmbedId ? (
                    <div className="aspect-video w-full">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${featured.youtubeEmbedId}`}
                        title={featured.title}
                        className="h-full w-full"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <>
                      <span className="font-mono-tabular mb-4 rounded-full bg-[#00DCC8]/15 px-3 py-1 text-xs text-[#00DCC8]">
                        Weekly Update #{featured.number}
                      </span>
                      <a
                        href={featured.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gl-btn-step inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#00DCC8] text-[#070E2B] hover:bg-[#55F0DE]"
                        aria-label={`Watch Weekly Update #${featured.number} on YouTube`}
                      >
                        <Play className="ml-1 h-7 w-7" aria-hidden="true" />
                      </a>
                      <p className="mt-5 max-w-md text-sm text-[#B8C7E6]">
                        Stream the latest Weekly Update playlist and recorded Open Spaces
                        sessions on the official Gimbalabs YouTube channel.
                      </p>
                      <a
                        href={featured.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#00DCC8] hover:underline"
                      >
                        <span>Watch on YouTube</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>

                <div className="flex min-w-0 flex-col justify-between p-6 sm:p-10">
                  <div>
                    <p className="font-mono-tabular text-xs text-[#69C6C7]">
                      {featured.date}
                    </p>
                    <h2 className="font-display mt-3 text-2xl font-medium text-white sm:text-3xl">
                      Update #{featured.number}: {featured.title}
                    </h2>
                    <p className="mt-4 text-base leading-7 text-[#B8C7E6]">
                      {featured.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {featured.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-[#69C6C7]/25 px-3 py-1 text-xs text-[#E2ECFF]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#69C6C7]/20 pt-5">
                    <Link
                      href="/calendar"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#00DCC8] hover:underline"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>Attend the next live weekly session</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">Recent Archive</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {archive.map((item) => (
              <article
                key={item.number}
                className="flex min-w-0 flex-col justify-between border border-[#001E64]/14 bg-white/92 p-6 sm:p-7"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[#3E4C63]">
                    Update #{item.number} · {item.date}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-medium text-[#001E64]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#3E4C63]">{item.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#001E64]/14 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#001E64]/14 bg-[#EFECE3]/65 px-2.5 py-0.5 text-xs text-[#0F172A]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#001E64] hover:underline"
                  >
                    <span>Watch</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
