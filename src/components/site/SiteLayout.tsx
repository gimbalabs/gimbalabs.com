import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BottomSquareDock } from "~/components/site/BottomSquareDock";
import { HoneycombBackground } from "~/components/site/HoneycombBackground";
import { COMMUNITY_LINKS } from "~/data/site-content";

interface SiteLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
  isHome?: boolean;
  activeSection?: string;
  hideFooter?: boolean;
  onSelectSection?: (id: string) => void;
}

function resolveDockIdFromPath(pathname: string): string {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/pbl/plutus")) return "plutus";
  if (pathname === "/pbl/playground") return "playground";
  if (pathname.startsWith("/pbl")) return "pbl";
  if (pathname.startsWith("/dandelion")) return "dandelion";
  if (pathname.startsWith("/calendar")) return "calendar";
  if (pathname.startsWith("/about/weeklyupdates")) return "updates";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/participate")) return "participate";
  if (pathname.startsWith("/consulting")) return "consulting";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/piece-of-pie")) return "projects";
  return "home";
}

export function SiteLayout({
  title,
  description = "Open, replicable spaces to learn, build Cardano infrastructure, and collaborate together.",
  children,
  isHome = false,
  activeSection,
  hideFooter = false,
  onSelectSection,
}: SiteLayoutProps) {
  const router = useRouter();
  const resolvedActive = activeSection ?? resolveDockIdFromPath(router.pathname);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="icon" href="/brand/gimbalabs-mark-teal.svg" type="image/svg+xml" />
      </Head>

      <div className="relative flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-[#F8F7F2] pb-[102px] text-[#0F172A] sm:pb-[112px]">
        <a href="#main-content" className="gl-skip-link">
          Skip to main content
        </a>

        {/* Persistent subtly visible geometric honeycomb grid */}
        <HoneycombBackground variant="light" />

        {/* Telemyr-authentic chrome-free top on `/`; quiet minimal strip on inner routes */}
        {!isHome && (
          <header className="sticky top-0 z-40 border-b border-[#001E64]/14 bg-[#F8F7F2]/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-6 sm:px-10">
              <div className="flex items-center gap-5">
                <Link
                  href="/"
                  className="inline-flex shrink-0 items-center py-1"
                  aria-label="Gimbalabs Home"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/gimbalabs-lockup-horizontal-teal-on-light.svg"
                    alt="Gimbalabs"
                    width={148}
                    height={55}
                    className="h-7 w-auto"
                  />
                </Link>
                <Link
                  href="/"
                  className="hidden items-center gap-1.5 border-l border-[#001E64]/14 pl-5 text-xs font-medium text-[#3E4C63] transition-colors hover:text-[#001E64] sm:inline-flex"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Overview</span>
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/calendar"
                  className="hidden rounded-full border border-[#001E64]/20 bg-white/90 px-4 py-1.5 text-xs font-medium text-[#001E64] transition-colors hover:border-[#008578] sm:inline-flex"
                >
                  Calendar
                </Link>
                <Link
                  href="/contact"
                  className="gl-btn-step inline-flex rounded-full bg-[#001E64] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#032A79]"
                >
                  Let&apos;s talk
                </Link>
              </div>
            </div>
          </header>
        )}

        <main id="main-content" className="relative z-10 w-full min-w-0 flex-1">
          {children}
        </main>

        {!hideFooter && (
          <footer className="relative z-10 overflow-hidden bg-[#070E2B] text-white">
            <HoneycombBackground
              variant="dark"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
            />
            <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-20 pb-14 sm:px-10">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
                <div>
                  <p className="text-sm leading-7 text-[#B8C7E6]">
                    Gimbalabs LLC promotes public benefit by advancing education,
                    open-source Cardano infrastructure, and community sustainability
                    through open, replicable learning spaces.
                  </p>
                  <div className="mt-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/brand/gimbalabs-endorsement-badge-dark.svg"
                      alt="Endorsed by Gimbalabs"
                      width={176}
                      height={38}
                      className="h-8 w-auto"
                    />
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-medium tracking-wide text-[#69C6C7]">
                    Learning &amp; Infrastructure
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#B8C7E6]">
                    <li>
                      <Link href="/pbl" className="hover:text-[#00DCC8]">
                        Project-Based Learning
                      </Link>
                    </li>
                    <li>
                      <Link href="/pbl/plutus" className="hover:text-[#00DCC8]">
                        Plutus PBL
                      </Link>
                    </li>
                    <li>
                      <Link href="/pbl/csk" className="hover:text-[#00DCC8]">
                        Cardano Starter Kits
                      </Link>
                    </li>
                    <li>
                      <Link href="/pbl/playground" className="hover:text-[#00DCC8]">
                        Gimbalabs Playground
                      </Link>
                    </li>
                    <li>
                      <Link href="/dandelion" className="hover:text-[#00DCC8]">
                        Dandelion APIs
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xs font-medium tracking-wide text-[#69C6C7]">
                    Community &amp; Season 7
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#B8C7E6]">
                    <li>
                      <Link href="/about" className="hover:text-[#00DCC8]">
                        About Gimbalabs
                      </Link>
                    </li>
                    <li>
                      <Link href="/about/weeklyupdates" className="hover:text-[#00DCC8]">
                        Weekly Updates
                      </Link>
                    </li>
                    <li>
                      <Link href="/calendar" className="hover:text-[#00DCC8]">
                        Community Calendar
                      </Link>
                    </li>
                    <li>
                      <Link href="/participate" className="hover:text-[#00DCC8]">
                        Participate
                      </Link>
                    </li>
                    <li>
                      <Link href="/consulting" className="hover:text-[#00DCC8]">
                        Consulting
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xs font-medium tracking-wide text-[#69C6C7]">
                    Commons &amp; Links
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#B8C7E6]">
                    <li>
                      <Link href="/brand-kit" className="hover:text-[#00DCC8]">
                        Brand Kit
                      </Link>
                    </li>
                    <li>
                      <Link href="/piece-of-pie-yearbook" className="hover:text-[#00DCC8]">
                        Piece of Pie Yearbook
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sustainability-hackathon-interest"
                        className="hover:text-[#00DCC8]"
                      >
                        Sustainability Hackathon
                      </Link>
                    </li>
                    <li>
                      <a
                        href={COMMUNITY_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#00DCC8]"
                      >
                        <span>Discord</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={COMMUNITY_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#00DCC8]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-16 flex flex-col items-start justify-between gap-8 border-t border-[#69C6C7]/20 pt-10 sm:flex-row sm:items-end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/gimbalabs-lockup-horizontal-teal-on-dark.svg"
                  alt="Gimbalabs"
                  width={260}
                  height={96}
                  className="h-14 w-auto sm:h-16"
                />
                <p className="text-xs text-[#B8C7E6]">
                  <Link href="/contact" className="text-[#00DCC8] underline-offset-4 hover:underline">
                    Contact
                  </Link>
                  {" · "}
                  <a
                    href={COMMUNITY_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    YouTube
                  </a>
                  {" · "}
                  <a
                    href={COMMUNITY_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    X / Twitter
                  </a>
                </p>
              </div>
            </div>
          </footer>
        )}

        <BottomSquareDock
          activeSection={resolvedActive}
          isHome={isHome}
          onSelectSection={onSelectSection}
        />
      </div>
    </>
  );
}
