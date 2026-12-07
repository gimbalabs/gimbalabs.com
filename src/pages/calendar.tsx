import { ArrowUpRight } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { TouchpointsTable } from "~/components/site/TouchpointsTable";
import { COMMUNITY_LINKS } from "~/data/site-content";

export default function CalendarPage() {
  return (
    <SiteLayout
      title="Community Calendar — Gimbalabs"
      description="The Gimbalabs Calendar of weekly events — Open Spaces, Playground, PPBL Office Hours, Live Coding, and Dandelion Sync."
      activeSection="calendar"
    >
      <PageHero
        sideImage="/images/site/open-spaces-call.jpg"
        sideImagePosition="object-[70%_center]"
        title="Community Calendar"
        subtitle="Whether you're a seasoned developer or a community member with big ideas, we've got weekly events for you."
        description="Join live sessions across timezones. All times are shown in UTC and published on our shared Teamup schedule."
        badgeText="Weekly Builder Calls"
        theme="csk"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Calendar" }]}
        actions={[
          {
            label: "Open Standalone Teamup",
            href: COMMUNITY_LINKS.teamupCalendarPublic,
            external: true,
          },
          {
            label: "Join Discord",
            href: COMMUNITY_LINKS.discord,
            variant: "secondary",
            external: true,
          },
        ]}
      />

      <TouchpointsTable />

      <section className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="gl-display-md text-[#001E64]">Live Weekly Schedule</h2>
              <p className="mt-2 text-base text-[#3E4C63]">
                Interactive Teamup calendar showing upcoming sessions and room links.
              </p>
            </div>
            <a
              href={COMMUNITY_LINKS.teamupCalendarPublic}
              target="_blank"
              rel="noopener noreferrer"
              className="gl-btn-step inline-flex items-center gap-1.5 rounded-full border border-[#001E64]/20 bg-white px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>Open in New Tab</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden border border-[#001E64]/14 bg-white">
            <iframe
              src={COMMUNITY_LINKS.teamupCalendarIframe}
              title="Gimbalabs Community Calendar"
              className="h-[72vh] min-h-[540px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
