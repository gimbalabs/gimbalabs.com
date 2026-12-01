import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { WEEKLY_TOUCHPOINTS } from "~/data/site-content";

interface TouchpointsTableProps {
  title?: string;
  lead?: string;
  surface?: "paper" | "white";
  compact?: boolean;
}

export function TouchpointsTable({
  title = "Five Regular Weekly Touchpoints",
  lead = "Every week, Gimbalabs hosts five recurring open learning and coordination sessions. Drop into whichever fits your questions and timezone.",
  compact = false,
}: TouchpointsTableProps) {
  return (
    <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="gl-display-md text-[#001E64]">{title}</h2>
            {!compact && (
              <p className="mt-3 text-base leading-7 text-[#3E4C63]">{lead}</p>
            )}
          </div>
          <Link
            href="/calendar"
            className="gl-btn-step inline-flex items-center gap-2 rounded-full border border-[#001E64]/20 bg-white/90 px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#008578]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#008578]" aria-hidden="true" />
            <span>Open Community Calendar</span>
          </Link>
        </div>

        <div className="mt-8 divide-y divide-[#001E64]/14 border-y border-[#001E64]/14 bg-white/90 backdrop-blur-[2px]">
          {WEEKLY_TOUCHPOINTS.map((session) => (
            <div
              key={session.id}
              className="grid items-center gap-4 px-4 py-5 transition-colors hover:bg-[#EFECE3]/55 sm:px-6 lg:grid-cols-[190px_minmax(0,1fr)_220px_auto]"
            >
              <div>
                <p className="font-display text-sm font-medium text-[#001E64]">{session.day}</p>
                <p className="font-mono-tabular mt-0.5 text-xs text-[#008578]">
                  {session.utcTime}
                </p>
              </div>

              <div>
                <h3 className="font-display text-lg font-medium text-[#001E64]">
                  {session.name}
                </h3>
                {!compact && (
                  <p className="mt-1 text-sm leading-6 text-[#3E4C63]">
                    {session.summary}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#3E4C63]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#008578]" aria-hidden="true" />
                <span>{session.where}</span>
              </div>

              <div>
                <Link
                  href={session.href}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#001E64]/18 bg-white px-4 text-xs font-medium text-[#001E64] hover:border-[#008578]"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
