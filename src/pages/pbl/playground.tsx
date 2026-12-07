import Link from "next/link";
import { ArrowRight, Calendar, MessageCircle, Sparkles } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { LongTextBlock } from "~/components/site/LongTextBlock";
import { COMMUNITY_LINKS } from "~/data/site-content";

const SESSION_FLOW = [
  {
    time: "First 10 min",
    title: "Check-Ins & Open Agenda",
    detail: "Welcome new faces and capture topics, demos, or blockers for the hour.",
  },
  {
    time: "30 min",
    title: "Live Builder Demos",
    detail: "Walk through working prototypes, smart contracts, or governance experiments.",
  },
  {
    time: "20 min",
    title: "Collaborative Problem Solving",
    detail: "Form next steps, pair up contributors, and connect projects to Dandelion or PPBL.",
  },
];

export default function PlaygroundPage() {
  return (
    <SiteLayout
      title="Gimbalabs Playground — Weekly Open Builder Session"
      description="Join Gimbalabs Playground every Tuesday at 4:00 PM UTC to demo prototypes, trade feedback, and collaborate with Cardano builders."
      activeSection="playground"
    >
      <PageHero
        sideImage="/images/site/playground-zoom.jpg"
        sideImagePosition="object-[60%_center]"
        title="Gimbalabs Playground"
        subtitle="Join us every Tuesday at 4:00 PM UTC to share what you're building and learn in public."
        description="A welcoming weekly lab where developers, educators, and proposers test early ideas and receive direct community feedback."
        badgeText="Tuesdays · 16:00 UTC"
        theme="csk"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "PBL", href: "/pbl" },
          { label: "Playground" },
        ]}
        actions={[
          { label: "View Community Calendar", href: "/calendar" },
          {
            label: "Join Discord",
            href: COMMUNITY_LINKS.discord,
            variant: "secondary",
            external: true,
          },
        ]}
      />

      <LongTextBlock
        title="Where Prototypes Become Shared Knowledge"
        width="half-split"
        paragraphs={[
          "You do not need a polished product launch to present at Playground. In fact, the best sessions happen when someone brings an unfinished validator, a tough UX trade-off, or an architectural question.",
          "By demonstrating works in progress every Tuesday at 16:00 UTC, builders discover unexpected collaborators and save weeks of isolated trial and error.",
        ]}
        aside={
          <blockquote className="border border-[#69C6C7]/20 bg-[#070E2B] p-8 text-white">
            <MessageCircle className="h-6 w-6 text-[#00DCC8]" aria-hidden="true" />
            <p className="font-display mt-4 text-xl leading-relaxed font-normal text-white">
              &ldquo;Playground is the place where a rough Tuesday afternoon prototype turns
              into a real collaboration by Friday.&rdquo;
            </p>
            <footer className="font-mono-tabular mt-5 border-t border-[#69C6C7]/20 pt-4 text-xs text-[#69C6C7]">
              Gimbalabs Community Contributor · Tuesdays 16:00 UTC
            </footer>
          </blockquote>
        }
      />

      <section className="bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">How a Playground Hour Runs</h2>

          <div className="mt-10 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-3">
            {SESSION_FLOW.map((step) => (
              <article key={step.title} className="bg-white/92 p-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE68A]/90 px-3 py-1 text-xs font-medium text-[#001E64]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{step.time}</span>
                </span>
                <h3 className="font-display mt-4 text-xl font-medium text-[#001E64]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#3E4C63]">{step.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#001E64]/14 bg-white/92 p-6">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-[#008578]" aria-hidden="true" />
              <p className="text-sm font-medium text-[#001E64]">
                Want to reserve a 10-minute demo slot or check timezone conversions?
              </p>
            </div>
            <Link
              href="/calendar"
              className="gl-btn-step inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-xs font-medium text-white hover:bg-[#032A79]"
            >
              <span>Open Community Calendar</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
