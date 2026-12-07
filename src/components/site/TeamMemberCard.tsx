import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "~/data/site-content";

export function TeamMemberCard({
  name,
  handle,
  role,
  bio,
  initials,
  links,
}: TeamMember) {
  return (
    <article className="flex h-full flex-col justify-between border border-[#001E64]/14 bg-white/90 p-6 backdrop-blur-[2px]">
      <div>
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#070E2B] text-sm font-medium text-[#00DCC8]"
          >
            {initials}
          </div>
          <div>
            <h3 className="font-display text-lg font-medium text-[#001E64]">{name}</h3>
            <p className="font-mono-tabular text-xs text-[#008578]">{handle}</p>
          </div>
        </div>

        <p className="mt-4 text-xs font-medium tracking-wide text-[#001E64]">{role}</p>
        <p className="mt-2 text-sm leading-6 text-[#3E4C63]">{bio}</p>
      </div>

      {links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#001E64]/14 pt-4">
          {links.map((item) => {
            const isExternal = item.href.startsWith("http");
            if (isExternal) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#001E64]/18 bg-white px-3 text-xs font-medium text-[#001E64] hover:border-[#008578]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#001E64]/18 bg-white px-3 text-xs font-medium text-[#001E64] hover:border-[#008578]"
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </article>
  );
}
