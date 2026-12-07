import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  MapPin,
  Play,
} from "lucide-react";
import { CodeCopyBlock } from "~/components/site/CodeCopyBlock";
import { HeroProgramIcons } from "~/components/site/HeroProgramIcons";
import { HoneycombBackground } from "~/components/site/HoneycombBackground";
import { Quadrant2x2, Selector4x1, type QuadrantItem } from "~/components/site/QuadrantGrid";
import { SiteLayout } from "~/components/site/SiteLayout";
import { TeamMemberCard } from "~/components/site/TeamMemberCard";
import {
  COMMUNITY_LINKS,
  DANDELION_ENDPOINTS,
  PBL_PROJECTS,
  PPBL_INTENTIONS,
  PPBL_MONTHS,
  STARTER_KITS,
  TEAM_STEWARDS,
  WEEKLY_TOUCHPOINTS,
  WEEKLY_UPDATES,
  type WeeklyTouchpoint,
} from "~/data/site-content";
import {
  projects as yearbookProjects,
  projectScreenshotUrl,
} from "~/data/piece-of-pie-yearbook";

const TRACKED_SECTIONS = [
  "home",
  "about",
  "updates",
  "pbl",
  "plutus",
  "playground",
  "dandelion",
  "calendar",
  "participate",
  "consulting",
  "projects",
  "contact",
] as const;

const WHY_PBL_ITEMS: QuadrantItem[] = [
  {
    code: "01",
    title: "Intrinsically Motivating Tasks",
    description:
      "Education makes the greatest impact when learners solve real problems they care about rather than repeating artificial textbook exercises.",
    linkLabel: "Browse Cardano Starter Kits",
    href: "/pbl/csk",
  },
  {
    code: "02",
    title: "Supportive Builder Environment",
    description:
      "Weekly office hours, Thursday live coding, and Tuesday Playground keep learners unblocked and connected to experienced mentors.",
    linkLabel: "See Weekly Touchpoints",
    href: "/calendar",
  },
  {
    code: "03",
    title: "Full-Stack Integration",
    description:
      "Validators never live in a vacuum. Builders connect on-chain Plutus logic directly to TypeScript wallets, Dandelion APIs, and live UIs.",
    linkLabel: "Explore Plutus PBL",
    href: "/pbl/plutus",
  },
  {
    code: "04",
    title: "Reusable Ecosystem Patterns",
    description:
      "Every cohort produces documented templates and open-source blueprints that future teams and communities can fork and adapt.",
    linkLabel: "Read What Is Gimbalabs",
    href: "/blog/what-is-gimbalabs",
  },
];

const PPBL_DETAILS = [
  {
    label: "Get involved",
    text: "PPBL offers four-month fellowships to aspiring builders.",
    href: "/pbl/plutus/month-1",
    cta: "Start Month 1",
  },
  {
    label: "Join us",
    text: "Weekly office hours at 3:30pm UTC on Wednesdays, and live coding sessions at 2pm UTC on Thursdays.",
    href: "/calendar",
    cta: "Weekly Schedule",
  },
  {
    label: "Need developers?",
    text: "Do you need Plutus developers? Contact us to discuss what our PPBL team can contribute to your project.",
    href: "/contact",
    cta: "Contact Us",
  },
  {
    label: "Sponsor developers",
    text: "Gimbalabs works with other Cardano start-ups to sponsor additional PPBL devs. Contact us if you're interested.",
    href: "/consulting",
    cta: "Partnership Tracks",
  },
];

const PARTICIPATE_REASONS = [
  {
    num: "1",
    title: "Start with Cardano Starter Kits",
    description:
      "Follow self-paced tabs covering keys, UTxOs, native tokens, and Dandelion queries before writing full smart contracts.",
    href: "/pbl/csk",
    cta: "Open Starter Kits",
  },
  {
    num: "2",
    title: "Join Plutus PBL Fellowships",
    description:
      "Learn full-stack Plutus validator architecture alongside mentors and shipping builders across four structured months.",
    href: "/pbl/plutus",
    cta: "Explore PPBL",
  },
  {
    num: "3",
    title: "Demo at Gimbalabs Playground",
    description:
      "Share an early prototype or rough experiment every Tuesday at 16:00 UTC and trade direct peer feedback in the open.",
    href: "/pbl/playground",
    cta: "Visit Playground",
  },
  {
    num: "4",
    title: "Operate a Dandelion Node",
    description:
      "Deploy Dandelion Lite with Docker or Podman on Mainnet and Preprod to keep community APIs resilient and decentralized.",
    href: "/dandelion",
    cta: "View Dandelion",
  },
  {
    num: "5",
    title: "Build Sustainable Commons",
    description:
      "Contribute to the Season 7 Brand Kit, Bounties Platform, Piece of Pie Yearbook, or Sustainability Hackathon.",
    href: "/brand-kit",
    cta: "Explore Brand Kit",
  },
];

const CONSULTING_TRACKS = [
  {
    tag: "Fellowships",
    title: "Sponsor PPBL Developers",
    description:
      "Partner with Gimbalabs to sponsor additional Plutus Project-Based Learning fellows—connecting your engineering backlog with mentored builders.",
  },
  {
    tag: "Curriculum",
    title: "Custom PBL & Onboarding Courses",
    description:
      "Turn your protocol documentation into an interactive Project-Based Learning course on Andamio or custom Cardano Starter Kits.",
  },
  {
    tag: "Architecture",
    title: "Dandelion & Cardano Advisory",
    description:
      "Design resilient Cardano API infrastructure, UTxO state machines, and off-chain transaction pipelines with experienced operators.",
  },
];

const WEEKDAYS = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays"];

const SHOWCASE_SLUGS = ["chaintask", "tracom-credentials", "book-worm-ai"];
const SHOWCASE = SHOWCASE_SLUGS.map((slug) =>
  yearbookProjects.find((p) => p.slug === slug),
).filter((p): p is NonNullable<typeof p> => Boolean(p));

const DANDELION_QUICK_DEPLOY = `# Clone and launch Dandelion Lite
git clone https://github.com/GameChangerFinance/dandelion-lite.git
cd dandelion-lite
./scripts/dandoman.sh --podman-install
docker compose up -d`;

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [selectedKitId, setSelectedKitId] = useState<string>(STARTER_KITS[0]?.id ?? "csk-001");
  const [selectedMonthSlug, setSelectedMonthSlug] = useState<string>(PPBL_MONTHS[0]?.slug ?? "month-1");
  const [selectedSession, setSelectedSession] = useState<WeeklyTouchpoint>(WEEKLY_TOUCHPOINTS[0]!);
  const [reasonStartIdx, setReasonStartIdx] = useState<number>(0);

  // Contact form state in closing #contact black band
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactTopic, setContactTopic] = useState("PPBL Developer Sponsorship");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactPrepared, setContactPrepared] = useState(false);

  const selectedKit = STARTER_KITS.find((k) => k.id === selectedKitId) ?? STARTER_KITS[0];
  const selectedMonth = PPBL_MONTHS.find((m) => m.slug === selectedMonthSlug) ?? PPBL_MONTHS[0];
  const latestUpdate = WEEKLY_UPDATES[0];

  // Scroll-spy keeping the bottom square dock synchronized with the viewport
  useEffect(() => {
    const updateActiveFromScroll = () => {
      const y = window.scrollY;
      if (y < 160) {
        setActiveSection("home");
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && y >= maxScroll - 140) {
        setActiveSection("contact");
        return;
      }

      const focusY = window.innerHeight * 0.38;
      let chosen = "home";
      let bestDist = Infinity;

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusY && rect.bottom >= focusY) {
          chosen = id;
          break;
        }
        const dist = Math.abs(rect.top - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          chosen = id;
        }
      }
      setActiveSection(chosen);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError("Please enter a valid email address.");
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError("Please write a short message (at least 10 characters).");
      return;
    }
    setContactError(null);
    setContactPrepared(true);
  };

  const visibleReasons = [0, 1, 2].map(
    (offset) => PARTICIPATE_REASONS[(reasonStartIdx + offset) % PARTICIPATE_REASONS.length]!,
  );

  return (
    <SiteLayout
      title="Gimbalabs — People Learning Together"
      description="Gimbalabs creates open, replicable spaces to learn Cardano by building together—Project-Based Learning, Plutus PBL, and Dandelion distributed infrastructure."
      isHome
      hideFooter
      activeSection={activeSection}
      onSelectSection={setActiveSection}
    >
      {/* 1. #HOME — Telemyr Gallery Hero over Visible Honeycomb Grid */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-112px)] flex-col items-center justify-between overflow-visible px-6 py-12 text-center sm:px-10 sm:py-16"
      >
        <div className="h-4" aria-hidden="true" />

        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center">
          {/* Official lowercase gimbalabs vector lockup */}
          <div className="gl-enter flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/gimbalabs-lockup-horizontal-teal-on-light.svg"
              alt="Gimbalabs"
              width={256}
              height={96}
              className="h-14 w-auto sm:h-16"
            />
            <h1 className="sr-only">Gimbalabs — People Learning Together</h1>
            <p className="mt-4 text-sm font-medium tracking-[-0.01em] text-[#0F172A] sm:text-base">
              People learning together · Open Cardano foundry
            </p>
          </div>

          {/* Iconsax hero strip with staggered birth, living idle motion & Telemyr grain burst */}
          <HeroProgramIcons onSelectSection={scrollTo} />
        </div>

        <div className="gl-enter gl-enter-3 mt-12 flex flex-col items-center gap-4">
          <p className="text-xs font-medium text-[#0F172A] sm:text-sm">
            Open-source Cardano tooling, Plutus cohorts, Cardano Starter Kits &amp; Dandelion APIs
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("pbl")}
              className="gl-btn-step inline-flex items-center gap-2 rounded-full bg-[#001E64] px-5 py-2 text-xs font-medium text-white hover:bg-[#032A79]"
            >
              <span>Start exploring</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <Link
              href="/pbl"
              className="gl-btn-step inline-flex items-center rounded-full border border-[#001E64]/20 bg-[#F8F7F2]/92 px-5 py-2 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              View full index
            </Link>
          </div>
        </div>
      </section>

      {/* 2. #ABOUT — From Learning to Sustainability + Team Stewards */}
      <section
        id="about"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono-tabular text-xs text-[#3E4C63]">01 // About Gimbalabs</p>
            <h2 className="gl-display-lg mt-4 text-[#001E64]">
              Open, replicable spaces to learn Cardano by building together.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#3E4C63] sm:text-lg">
              How do we help people move from{" "}
              <mark className="bg-[#99F6E4]/85 px-1.5 font-medium text-[#001E64]">
                learning
              </mark>
              , to{" "}
              <mark className="bg-[#BFDBFE]/85 px-1.5 font-medium text-[#001E64]">
                building something useful
              </mark>
              , to making that work{" "}
              <mark className="bg-[#A7F3D0]/85 px-1.5 font-medium text-[#001E64]">
                sustainable
              </mark>
              ?
            </p>
          </div>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div className="min-w-0 overflow-hidden border border-[#001E64]/14 bg-white/92 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/learning-becomes-meaningful.png"
                alt="Hand-drawn diagram showing learning from a book, building a wooden box, and achieving sustainability."
                loading="lazy"
                className="h-auto w-full"
              />
            </div>

            <div className="min-w-0">
              <ol className="divide-y divide-[#001E64]/14 border-y border-[#001E64]/14 bg-white/88 backdrop-blur-[2px]">
                {[
                  {
                    step: "01",
                    title: "Learn by Doing",
                    text: "Cardano Starter Kits introduce keys, UTxOs, tokens, and queries one focused tab at a time.",
                    href: "/pbl/csk",
                  },
                  {
                    step: "02",
                    title: "Build With Peers",
                    text: "Plutus PBL four-month fellowships and Tuesday Playground ship open-source dApps together.",
                    href: "/pbl/plutus",
                  },
                  {
                    step: "03",
                    title: "Sustain Infrastructure",
                    text: "Dandelion nodes, Season 7 sustainability work, and Open Spaces turn experiments into commons.",
                    href: "/dandelion",
                  },
                ].map((item) => (
                  <li key={item.step}>
                    <Link
                      href={item.href}
                      className="group grid grid-cols-[44px_1fr_auto] items-center gap-4 px-5 py-5 transition-colors hover:bg-[#EFECE3]/65"
                    >
                      <span className="font-mono-tabular text-xs font-medium text-[#008578]">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-medium text-[#001E64]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#3E4C63]">{item.text}</p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-[#008578] transition-transform group-hover:translate-x-1 group-hover:text-[#001E64]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="gl-btn-step inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-sm font-medium text-white hover:bg-[#032A79]"
                >
                  <span>Read About Gimbalabs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/what-is-gimbalabs"
                  className="gl-btn-step inline-flex min-h-[42px] items-center rounded-full border border-[#001E64]/20 bg-white px-5 text-sm font-medium text-[#001E64] hover:border-[#001E64]"
                >
                  What Is Gimbalabs?
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#001E64]/14 pb-5">
              <div>
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#001E64]">
                  Stewards &amp; Contributors
                </h3>
                <p className="mt-1 text-sm text-[#3E4C63]">
                  Educators, infrastructure operators, and Season 7 stewards maintaining Gimbalabs commons.
                </p>
              </div>
              <Link href="/about" className="text-xs font-medium text-[#001E64] hover:underline">
                Meet full community →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TEAM_STEWARDS.map((member) => (
                <TeamMemberCard key={member.name} {...member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. #UPDATES — Weekly Updates Archive */}
      <section
        id="updates"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs text-[#3E4C63]">02 // Weekly Updates</p>
              <h2 className="gl-display-lg mt-3 text-[#001E64]">
                Check out our latest weekly update
              </h2>
            </div>
            <Link
              href="/about/weeklyupdates"
              className="gl-btn-step inline-flex items-center gap-2 rounded-full border border-[#001E64]/20 bg-white px-5 py-2.5 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>All Weekly Updates</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {latestUpdate && (
            <div className="mt-10 grid border border-[#001E64]/14 bg-[#F8F7F2]/92 backdrop-blur-[2px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div className="relative flex min-h-[260px] min-w-0 flex-col justify-between overflow-hidden border-b border-[#69C6C7]/20 bg-[#070E2B] p-6 text-white sm:min-h-[280px] sm:p-8 lg:border-r lg:border-b-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/site/hex-lightfield.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-40"
                />
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="font-mono-tabular rounded-full bg-[#00DCC8]/18 px-3 py-1 text-xs text-[#00DCC8]">
                    Update #{latestUpdate.number} · {latestUpdate.date}
                  </span>
                  <a
                    href={latestUpdate.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Watch latest weekly update"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00DCC8] text-[#070E2B] transition-transform hover:scale-105"
                  >
                    <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
                <div className="relative z-10 mt-10">
                  <h3 className="font-display text-2xl font-medium text-white sm:text-3xl">
                    {latestUpdate.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-[#E2ECFF]">
                    {latestUpdate.summary}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between divide-y divide-[#001E64]/14 p-5 sm:p-8">
                {WEEKLY_UPDATES.slice(1, 4).map((item) => (
                  <a
                    key={item.number}
                    href={item.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div>
                      <span className="font-mono-tabular text-xs text-[#3E4C63]">
                        #{item.number} · {item.date}
                      </span>
                      <h4 className="font-display mt-1 text-base font-medium text-[#001E64] group-hover:underline">
                        {item.title}
                      </h4>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#008578] group-hover:text-[#001E64]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. #PBL — Project-Based Learning (Doc Comment [a] + Comment [b] Nested CSKs) */}
      <section id="pbl" className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#001E64]/14 bg-white">
              <svg viewBox="0 0 40 40" className="h-7 w-7" fill="#001E64" aria-hidden="true">
                <circle cx="20" cy="12" r="4" />
                <circle cx="12.5" cy="24" r="4.5" />
                <circle cx="27.5" cy="24" r="4.5" />
                <rect x="17.5" y="13.5" width="5" height="9" />
              </svg>
            </span>
            <p className="font-mono-tabular text-xs text-[#3E4C63]">
              03 // Project-Based Learning
            </p>
            <h2 className="gl-display-xl mt-3 text-[#001E64]">Project-Based Learning</h2>
            <p className="mt-6 text-xl leading-relaxed text-[#0F172A] sm:text-2xl">
              Gimbalabs emphasizes Project-Based Learning, because the best way to learn is{" "}
              <mark className="bg-[#99F6E4]/85 px-2 py-0.5 font-medium text-[#001E64]">
                by doing.
              </mark>
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#3E4C63]">
              We believe education makes the greatest impact when intrinsically motivating
              tasks meet a supportive community. Real codebooks, weekly rooms, and Cardano
              Starter Kits linked right here.
            </p>
          </div>
        </div>

        {/* Interactive 2x2 Quadrant + Rotating 01-04 Dial */}
        <Quadrant2x2
          title="Why Project-Based Learning?"
          lead="Four interlocking principles powering every Gimbalabs learning track."
          centerLabel="Learn by Doing"
          items={WHY_PBL_ITEMS}
        />

        {/* Nested Cardano Starter Kits Switcher (Google Doc comment [b]: inside PBL, never standalone dock box) */}
        <div className="mx-auto max-w-[1320px] px-6 pt-20 sm:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#001E64]/14 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#FDE68A]/90 px-3 py-0.5 text-xs font-medium text-[#001E64]">
                Inside PBL · Cardano Starter Kits (CSK)
              </span>
              <h3 className="gl-display-md mt-3 text-[#001E64]">
                Self-paced Cardano Starter Kits
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[#3E4C63] sm:text-base">
                Every Starter Kit features focused tabs pairing written guides, code snippets,
                and a walkthrough video.
              </p>
            </div>
            <Link
              href="/pbl/csk"
              className="gl-btn-step inline-flex shrink-0 items-center gap-2 rounded-full bg-[#001E64] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#032A79]"
            >
              <span>All 6 Starter Kits</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {STARTER_KITS.map((kit) => {
              const selected = kit.id === selectedKit?.id;
              return (
                <button
                  key={kit.id}
                  type="button"
                  onClick={() => setSelectedKitId(kit.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? "bg-[#001E64] text-white"
                      : "border border-[#001E64]/14 bg-[#F8F7F2]/92 text-[#0F172A] hover:border-[#001E64] hover:text-[#001E64]"
                  }`}
                >
                  <span className="font-mono-tabular mr-1.5">{kit.code}</span>
                  <span>{kit.title.split(" ").slice(0, 3).join(" ")}</span>
                </button>
              );
            })}
          </div>

          {selectedKit && (
            <div className="mt-6 grid grid-cols-1 gap-8 border border-[#001E64]/14 bg-white/92 p-5 backdrop-blur-[2px] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#3E4C63]">
                  <span className="rounded-full bg-[#FDE68A] px-2.5 py-0.5 font-medium text-[#001E64]">
                    {selectedKit.code}
                  </span>
                  <span>{selectedKit.level}</span>
                  <span>·</span>
                  <span>{selectedKit.estimatedTime}</span>
                  <span>·</span>
                  <span>{selectedKit.tabs.length} tabs</span>
                </div>
                <h4 className="font-display mt-4 text-2xl font-medium text-[#001E64]">
                  {selectedKit.title}
                </h4>
                <p className="mt-3 text-base leading-7 text-[#3E4C63]">
                  {selectedKit.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedKit.tabs.map((tab) => (
                    <span
                      key={tab.id}
                      className="rounded-md border border-[#001E64]/14 bg-[#EFECE3]/65 px-3 py-1 text-xs text-[#0F172A]"
                    >
                      {tab.label}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/pbl/csk/${selectedKit.id}`}
                    className="gl-btn-step inline-flex items-center gap-2 rounded-full bg-[#001E64] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#032A79]"
                  >
                    <span>Launch {selectedKit.code}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pbl"
                    className="gl-btn-step inline-flex items-center rounded-full border border-[#001E64]/20 bg-white px-5 py-2.5 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
                  >
                    Full PBL Hub
                  </Link>
                </div>
              </div>

              <div className="min-w-0">
                {(() => {
                  const sampleCode = selectedKit.tabs[0]?.markdownSections.find(
                    (s) => s.code,
                  )?.code;
                  return sampleCode ? (
                    <CodeCopyBlock
                      title={`${selectedKit.code} Quick Snippet`}
                      language="cardano"
                      code={sampleCode}
                    />
                  ) : null;
                })()}
              </div>
            </div>
          )}

          {/* Active PBL Tracks Row */}
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PBL_PROJECTS.slice(0, 3).map((proj) => (
              <Link
                key={proj.slug}
                href={proj.href}
                className="gl-card-link group flex min-w-0 flex-col justify-between border border-[#001E64]/14 bg-white/92 p-6 transition-colors hover:bg-[#EFECE3]/65 sm:p-7"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[#3E4C63]">
                    {proj.scheduleLabel}
                  </span>
                  <h4 className="font-display mt-3 text-xl font-medium text-[#001E64] group-hover:underline">
                    {proj.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-[#3E4C63]">{proj.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#001E64]">
                  <span>{proj.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. #PLUTUS — Plutus Project-Based Learning (Full Google Doc Spec) */}
      <section id="plutus" className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#001E64]/14 bg-white">
              <svg viewBox="0 0 40 40" className="h-7 w-7" aria-hidden="true">
                <circle cx="20" cy="20" r="10" fill="none" stroke="#001E64" strokeWidth="5.5" strokeDasharray="12.5 3.2" />
                <circle cx="20" cy="20" r="3" fill="#001E64" />
              </svg>
            </span>
            <p className="font-mono-tabular text-xs text-[#3E4C63]">04 // Plutus PBL (PPBL)</p>
            <h2 className="gl-display-xl mt-3 text-[#001E64]">Plutus PBL</h2>
            <p className="mt-6 text-xl leading-relaxed text-[#0F172A] sm:text-2xl">
              Providing scaffolding for builders to create{" "}
              <mark className="bg-[#BFDBFE]/90 px-2 py-0.5 font-medium text-[#001E64]">
                utility on Cardano.
              </mark>
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#3E4C63]">
              Plutus is the programming language of smart contracts on Cardano. Plutus
              Project-Based Learning picks up where Plutus Pioneers leaves off by supporting
              full integration of Plutus into the entire development stack.
            </p>
          </div>

          {/* How PPBL Works — Telemyr 4-column hairline bar */}
          <div className="mt-14 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 sm:grid-cols-2 lg:grid-cols-4">
            {PPBL_DETAILS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col justify-between bg-white/92 p-6 transition-colors hover:bg-[#EFECE3]/65"
              >
                <div>
                  <h3 className="font-display text-base font-medium text-[#001E64]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#3E4C63]">{item.text}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#001E64] group-hover:underline">
                  <span>{item.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive 4x1 PPBL Intentions */}
        <Selector4x1
          title="PPBL Intentions (A–D)"
          lead="Select an intention below to inspect how PPBL scaffolds real builder utility."
          intentions={PPBL_INTENTIONS}
        />

        {/* PPBL Outcomes by Month + 4-Image Collage */}
        <div className="mx-auto max-w-[1320px] px-6 pt-20 sm:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#001E64]/14 pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="gl-display-md text-[#001E64]">PPBL Outcomes by Month</h3>
              <p className="mt-2 text-sm text-[#3E4C63]">
                Select Month 1–4 to inspect cohort milestones and click any task specification.
              </p>
            </div>
            <Link
              href="/pbl/plutus"
              className="gl-btn-step inline-flex shrink-0 items-center gap-2 rounded-full bg-[#001E64] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#032A79]"
            >
              <span>Full Plutus PBL Curriculum</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {PPBL_MONTHS.map((m) => {
              const active = m.slug === selectedMonth?.slug;
              return (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => setSelectedMonthSlug(m.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#001E64] text-white"
                      : "border border-[#001E64]/14 bg-[#F8F7F2]/92 text-[#0F172A] hover:border-[#001E64] hover:text-[#001E64]"
                  }`}
                >
                  Month {m.number} · {m.focus}
                </button>
              );
            })}
          </div>

          {selectedMonth && (
            <div className="mt-6 border border-[#001E64]/14 bg-white/92 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#001E64]/14 pb-5 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono-tabular text-xs text-[#3E4C63]">
                    {selectedMonth.focus}
                  </span>
                  <h4 className="font-display mt-1 text-2xl font-medium text-[#001E64]">
                    {selectedMonth.title}
                  </h4>
                </div>
                <Link
                  href={`/pbl/plutus/${selectedMonth.slug}`}
                  className="text-xs font-medium text-[#001E64] underline-offset-4 hover:underline"
                >
                  Open Month {selectedMonth.number} Page →
                </Link>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {selectedMonth.tasks.map((task) => (
                  <Link
                    key={task.slug}
                    href={`/pbl/plutus/${selectedMonth.slug}/${task.slug}`}
                    className="gl-card-link group flex flex-col justify-between border border-[#001E64]/14 bg-[#EFECE3]/65 p-5 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#3E4C63]">
                        <span className="font-mono-tabular font-medium text-[#001E64]">
                          {task.code}
                        </span>
                        <span className="font-mono-tabular">{task.duration}</span>
                      </div>
                      <h5 className="font-display mt-3 text-base font-medium text-[#001E64] group-hover:underline">
                        {task.title}
                      </h5>
                      <p className="mt-2 text-xs leading-5 text-[#3E4C63]">
                        {task.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#001E64]">
                      <span>Open Task</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 4-image PPBL Builder Artifact Collage */}
          <div className="mt-10 grid grid-cols-1 gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                src: "/images/site/ppbl-scaffolding.jpg",
                label: "01 · Scaffolding",
                alt: "Architectural scaffolding",
              },
              {
                src: "/images/piece-of-pie-yearbook/projects/chaintask/screenshot-01.jpg",
                label: "02 · Escrow UI",
                alt: "ChainTask UI screenshot",
              },
              {
                src: "/images/piece-of-pie-yearbook/projects/tracom-credentials/screenshot-01.jpg",
                label: "03 · Credentials",
                alt: "TRACOM Credentials screenshot",
              },
              {
                src: "/images/site/pbl-sketch.jpg",
                label: "04 · Sketching",
                alt: "Hexagonal architecture sketch",
              },
            ].map((item) => (
              <div key={item.label} className="gl-photo-frame relative aspect-[4/3] bg-[#EFECE3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="font-mono-tabular absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-[#001E64]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. #PLAYGROUND — Weekly Live Builder Lab */}
      <section
        id="playground"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="gl-photo-frame min-w-0 overflow-hidden border border-[#001E64]/14 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/site/playground-zoom.jpg"
                alt="Builders collaborating on a live Gimbalabs Playground video session"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-[60%_center]"
              />
            </div>

            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[#FDE68A]/90 px-3.5 py-1 text-xs font-medium text-[#001E64]">
                Tuesdays · 16:00 UTC
              </span>
              <h2 className="gl-display-lg mt-4 text-[#001E64]">Gimbalabs Playground</h2>
              <blockquote className="mt-5 border-l-2 border-[#001E64] pl-5 text-lg leading-8 text-[#0F172A]">
                &ldquo;Bring a half-built repo, a tough architecture question, or pure
                curiosity—Playground is where rough prototypes become real collaborations.&rdquo;
              </blockquote>

              <div className="mt-8 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 sm:grid-cols-3">
                {[
                  { time: "10 min", title: "Check-Ins" },
                  { time: "30 min", title: "Live Demos" },
                  { time: "20 min", title: "Peer Pairing" },
                ].map((slot) => (
                  <div key={slot.title} className="bg-[#F8F7F2]/95 p-4">
                    <span className="font-mono-tabular text-xs text-[#3E4C63]">
                      {slot.time}
                    </span>
                    <p className="font-display mt-1 text-sm font-medium text-[#001E64]">
                      {slot.title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/pbl/playground"
                  className="gl-btn-step inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-sm font-medium text-white hover:bg-[#032A79]"
                >
                  <span>Visit Playground</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMMUNITY_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gl-btn-step inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#001E64]/20 bg-white px-5 text-sm font-medium text-[#001E64] hover:border-[#001E64]"
                >
                  <span>Discord Channel</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. #DANDELION — Distributed Infrastructure & All 12 Endpoints */}
      <section
        id="dandelion"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#001E64]/14 bg-white">
              <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" stroke="#001E64" strokeWidth="1.5" aria-hidden="true">
                <line x1="20" y1="6" x2="20" y2="34" />
                <line x1="6" y1="20" x2="34" y2="20" />
                <line x1="10" y1="10" x2="30" y2="30" />
                <line x1="30" y1="10" x2="10" y2="30" />
                <circle cx="20" cy="20" r="3.5" fill="#001E64" />
              </svg>
            </span>
            <p className="font-mono-tabular text-xs text-[#3E4C63]">
              05 // Dandelion Distributed Infrastructure
            </p>
            <h2 className="gl-display-xl mt-3 text-[#001E64]">Dandelion</h2>
            <p className="mt-6 text-xl leading-relaxed text-[#0F172A] sm:text-2xl">
              Every Cardano API available—{" "}
              <mark className="bg-[#A7F3D0]/85 px-2 py-0.5 font-medium text-[#001E64]">
                from bottom to top, from testnet to mainnet.
              </mark>
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#3E4C63]">
              Led by Gimbalabs and operated by La PEACEpool Cardano resistance. Query
              community APIs or spin up your own node stack with Dandelion Lite.
            </p>
          </div>

          {/* Telemyr-style 4x3 hairline endpoint lattice */}
          <div className="mt-14 grid grid-cols-1 gap-px border border-[#001E64]/14 bg-[#001E64]/14 sm:grid-cols-2 lg:grid-cols-4">
            {DANDELION_ENDPOINTS.map((endpoint) => (
              <Link
                key={endpoint.slug}
                href={`/dandelion/${endpoint.slug}`}
                className="group flex flex-col justify-between bg-white/92 p-6 transition-colors hover:bg-[#EFECE3]/65"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#3E4C63]">
                    <span>{endpoint.category}</span>
                    <span className="font-mono-tabular">:{endpoint.defaultPort}</span>
                  </div>
                  <h3 className="font-mono-tabular mt-4 text-sm font-semibold text-[#001E64] group-hover:underline">
                    {endpoint.name}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#3E4C63]">
                    {endpoint.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-medium text-[#3E4C63] group-hover:text-[#001E64]">
                  <span>Docs &amp; examples</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="min-w-0 border border-[#001E64]/14 bg-white/92 p-6 sm:p-7">
              <span className="inline-block rounded-full bg-[#A7F3D0]/85 px-3 py-0.5 text-xs font-medium text-[#001E64]">
                Operator Stack · Dandelion Lite
              </span>
              <h3 className="font-display mt-4 text-xl font-medium text-[#001E64]">
                Deploy Mainnet + Preprod with Docker or Podman
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]" aria-hidden="true" />
                  <span>Hardware: 128 GB ECC RAM · 2 TB M.2 NVMe · Dual Xeon CPU</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]" aria-hidden="true" />
                  <span>Host: Ubuntu Server 24.04 · Docker Compose · Podman</span>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/dandelion"
                  className="gl-btn-step inline-flex items-center gap-2 rounded-full bg-[#001E64] px-5 py-2 text-xs font-medium text-white hover:bg-[#032A79]"
                >
                  <span>Full Dandelion Directory</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={COMMUNITY_LINKS.dandelionCatalystProposal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gl-btn-step inline-flex items-center gap-1 rounded-full border border-[#001E64]/20 bg-white px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
                >
                  <span>Catalyst Fund13 Proposal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="min-w-0">
              <CodeCopyBlock
                title="dandelion-lite quick start"
                language="bash"
                code={DANDELION_QUICK_DEPLOY}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. #CALENDAR — Interactive Community Calendar Matrix */}
      <section
        id="calendar"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs text-[#3E4C63]">06 // Weekly Schedule</p>
              <h2 className="gl-display-lg mt-3 text-[#001E64]">Community Calendar</h2>
              <p className="mt-3 text-base text-[#3E4C63]">
                Select any recurring UTC session below to inspect room details, or open the
                live interactive Teamup calendar.
              </p>
            </div>
            <Link
              href="/calendar"
              className="gl-btn-step inline-flex shrink-0 items-center gap-2 rounded-full bg-[#001E64] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#032A79]"
            >
              <span>Open Teamup Calendar</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WEEKDAYS.map((day) => {
              const sessions = WEEKLY_TOUCHPOINTS.filter((s) => s.day === day);
              return (
                <div key={day} className="flex min-w-0 flex-col border border-[#001E64]/14 bg-white/92 p-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#001E64]/14 pb-2">
                    <span className="font-display truncate text-xs font-medium text-[#001E64]">{day}</span>
                    <span className="font-mono-tabular shrink-0 text-[11px] whitespace-nowrap text-[#008578]">
                      {sessions.length > 0 ? `${sessions.length} live` : "Open"}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-1 flex-col gap-2">
                    {sessions.length === 0 ? (
                      <div className="flex min-h-[78px] items-center justify-center rounded border border-dashed border-[#001E64]/14 bg-[#EFECE3]/65 px-2 text-center text-xs text-[#3E4C63]">
                        Async CSKs &amp; Discord
                      </div>
                    ) : (
                      sessions.map((session) => {
                        const isSelected = selectedSession.id === session.id;
                        return (
                          <button
                            key={session.id}
                            type="button"
                            onClick={() => setSelectedSession(session)}
                            aria-pressed={isSelected}
                            className={`flex min-h-[78px] flex-col justify-between rounded-md border p-3 text-left transition-colors ${
                              isSelected
                                ? "border-[#001E64] bg-[#001E64] text-white"
                                : "border-[#001E64]/14 bg-white text-[#001E64] hover:border-[#001E64]"
                            }`}
                          >
                            <span
                              className={`font-mono-tabular text-[11px] ${
                                isSelected ? "text-[#00DCC8]" : "text-[#3E4C63]"
                              }`}
                            >
                              {session.utcTime}
                            </span>
                            <span className="font-display mt-1.5 text-sm font-medium leading-snug">
                              {session.name}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 border border-[#001E64]/14 bg-[#F8F7F2]/95 p-5 sm:flex-row sm:items-center sm:px-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tabular rounded-full bg-[#070E2B] px-3 py-0.5 text-xs text-[#00DCC8]">
                  {selectedSession.day} · {selectedSession.utcTime}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#3E4C63]">
                  <MapPin className="h-3.5 w-3.5 text-[#008578]" aria-hidden="true" />
                  <span>{selectedSession.where}</span>
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-medium text-[#001E64]">
                {selectedSession.name}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-[#3E4C63]">
                {selectedSession.summary}
              </p>
            </div>
            <Link
              href={selectedSession.href}
              className="gl-btn-step inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-[#001E64]/20 bg-white px-4 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>Session Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. #PARTICIPATE — Telemyr Numbered Gallery Stepper */}
      <section
        id="participate"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="gl-display-lg text-[#001E64]">
              5 ways to participate with us
            </h2>
            <p className="mt-3 text-sm text-[#3E4C63]">
              No gatekeeper between learning and contributing.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous participation pathway"
                onClick={() =>
                  setReasonStartIdx(
                    (prev) => (prev - 1 + PARTICIPATE_REASONS.length) % PARTICIPATE_REASONS.length,
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#001E64]/20 bg-white text-[#001E64] transition-colors hover:border-[#001E64]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next participation pathway"
                onClick={() =>
                  setReasonStartIdx((prev) => (prev + 1) % PARTICIPATE_REASONS.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#001E64]/20 bg-white text-[#001E64] transition-colors hover:border-[#001E64]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-3">
            {visibleReasons.map((item) => (
              <Link
                key={item.num}
                href={item.href}
                className="group flex flex-col justify-between bg-white/92 p-8 transition-colors hover:bg-[#EFECE3]/65 sm:p-10"
              >
                <div>
                  <span className="font-display text-4xl font-normal tracking-tight text-[#001E64]">
                    {item.num}
                  </span>
                  <h3 className="font-display mt-8 text-xl font-medium text-[#001E64] group-hover:underline">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#3E4C63]">
                    {item.description}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-medium text-[#001E64]">
                  <span>{item.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. #CONSULTING — Telemyr Callout Rule + Engagement Tracks */}
      <section
        id="consulting"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-t border-[#001E64]/14 pt-8 md:flex-row md:items-center">
            <h2 className="font-display max-w-md text-2xl font-medium tracking-[-0.02em] text-[#001E64] sm:text-3xl">
              Start with one service. Build lasting Cardano capability.
            </h2>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="text-sm text-[#3E4C63]">
                Need Plutus devs or Dandelion architecture guidance?
              </p>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="gl-btn-step inline-flex items-center gap-2 rounded-full bg-[#001E64] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#032A79]"
              >
                <span>Talk to us</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-14 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-3">
            {CONSULTING_TRACKS.map((track) => (
              <Link
                key={track.title}
                href="/consulting"
                className="group flex flex-col justify-between bg-white/92 p-7 transition-colors hover:bg-[#EFECE3]/65"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[#3E4C63]">
                    {track.tag}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-medium text-[#001E64] group-hover:underline">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#3E4C63]">
                    {track.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#001E64]">
                  <span>Explore Consulting</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. #PROJECTS — Shipped by Builders + Season 7 Commons */}
      <section
        id="projects"
        className="scroll-mt-8 border-t border-[#001E64]/14 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tabular text-xs text-[#3E4C63]">
                11 // Piece of Pie &amp; Season 7
              </p>
              <h2 className="gl-display-lg mt-2 text-[#001E64]">
                Shipped by Gimbalabs builders
              </h2>
            </div>
            <Link
              href="/piece-of-pie-yearbook/projects"
              className="gl-btn-step inline-flex items-center gap-2 rounded-full border border-[#001E64]/20 bg-white px-5 py-2.5 text-xs font-medium text-[#001E64] hover:border-[#001E64]"
            >
              <span>See all projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-3">
            {SHOWCASE.map((project) => (
              <Link
                key={project.slug}
                href={`/piece-of-pie-yearbook/projects/${project.slug}`}
                className="group flex flex-col justify-between bg-white/92 p-6 transition-colors hover:bg-[#EFECE3]/65"
              >
                <div>
                  <div className="gl-photo-frame aspect-[16/10] border border-[#001E64]/14 bg-[#EFECE3]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={projectScreenshotUrl(project.slug)}
                      alt={`${project.name} product screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-medium text-[#001E64] group-hover:underline">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#3E4C63]">{project.summary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#001E64]">
                  <span>Inspect case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#001E64]/14 pt-6 text-xs font-medium text-[#0F172A]">
            <span className="font-mono-tabular text-[#3E4C63]">SEASON 7 COMMONS:</span>
            <Link href="/brand-kit" className="rounded-full border border-[#001E64]/14 bg-white px-4 py-1.5 hover:border-[#001E64]">
              Brand Kit
            </Link>
            <Link
              href="/sustainability-hackathon-interest"
              className="rounded-full border border-[#001E64]/14 bg-white px-4 py-1.5 hover:border-[#001E64]"
            >
              Sustainability Hackathon
            </Link>
            <Link href="/blog" className="rounded-full border border-[#001E64]/14 bg-white px-4 py-1.5 hover:border-[#001E64]">
              Gimbalabs Blog
            </Link>
            <Link href="/bounties-platform" className="rounded-full border border-[#001E64]/14 bg-white px-4 py-1.5 hover:border-[#001E64]">
              Bounties Platform
            </Link>
          </div>
        </div>
      </section>

      {/* 12. #CONTACT — Telemyr Pure #000000 Closing Band + Bottom-Bordered Form + Oversized Wordmark */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#070E2B] text-white"
      >
        <HoneycombBackground
          variant="dark"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-24 pb-16 sm:px-10 sm:pt-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="flex min-w-0 flex-col justify-between gap-10">
              <div className="grid grid-cols-2 gap-8">
                <ul className="space-y-3 text-base text-white">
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
                    <Link href="/dandelion" className="hover:text-[#00DCC8]">
                      Dandelion APIs
                    </Link>
                  </li>
                  <li>
                    <Link href="/calendar" className="hover:text-[#00DCC8]">
                      Community Calendar
                    </Link>
                  </li>
                </ul>

                <ul className="space-y-3 text-base text-[#B8C7E6]">
                  <li>
                    <Link href="/about" className="hover:text-[#00DCC8]">
                      About Gimbalabs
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
                  <li>
                    <Link href="/contact" className="hover:text-[#00DCC8]">
                      Full Contact Page
                    </Link>
                  </li>
                  <li>
                    <Link href="/brand-kit" className="hover:text-[#00DCC8]">
                      Brand Kit
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="max-w-md border-t border-[#69C6C7]/20 pt-8">
                <p className="text-sm leading-7 text-[#B8C7E6]">
                  Gimbalabs Public Benefit — advancing Cardano education, open-source tooling,
                  and community sustainability through open, replicable learning programs.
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
            </div>

            {/* Minimalist bottom-bordered Telemyr inquiry form */}
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-medium text-white sm:text-3xl">
                Let&apos;s build together
              </h2>
              <p className="mt-2 text-sm text-[#69C6C7]">
                Sponsor PPBL fellows, deploy Dandelion, or collaborate on Cardano tooling.
              </p>

              {contactPrepared ? (
                <div
                  role="status"
                  className="mt-8 rounded-lg border border-[#00DCC8]/40 bg-[#0C1742]/80 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00DCC8]" aria-hidden="true" />
                    <div>
                      <p className="text-base font-medium text-white">
                        Ready for Discord handoff, {contactName}.
                      </p>
                      <p className="mt-2 text-sm text-[#B8C7E6]">
                        Topic: {contactTopic}. Open our community Discord to coordinate with
                        stewards directly.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={COMMUNITY_LINKS.discord}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#00DCC8] px-5 py-2 text-xs font-medium text-[#070E2B]"
                        >
                          <span>Open Discord</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setContactPrepared(false)}
                          className="rounded-full border border-[#69C6C7]/30 px-4 py-2 text-xs text-white"
                        >
                          Edit note
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="home-contact-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full border-b border-[#69C6C7]/30 bg-transparent py-3 text-sm text-white placeholder:text-[#8DA2CB] focus:border-[#00DCC8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="home-contact-email" className="sr-only">
                        Email
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full border-b border-[#69C6C7]/30 bg-transparent py-3 text-sm text-white placeholder:text-[#8DA2CB] focus:border-[#00DCC8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="home-contact-topic" className="sr-only">
                      Topic
                    </label>
                    <select
                      id="home-contact-topic"
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full border-b border-[#69C6C7]/30 bg-[#070E2B] py-3 text-sm text-white focus:border-[#00DCC8] focus:outline-none"
                    >
                      <option>PPBL Developer Sponsorship</option>
                      <option>Hire or Collaborate with PPBL Builders</option>
                      <option>Dandelion Node Operator &amp; API Support</option>
                      <option>Consulting &amp; Custom PBL Curriculum</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-contact-msg" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="home-contact-msg"
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Message"
                      className="w-full border-b border-[#69C6C7]/30 bg-transparent py-3 text-sm text-white placeholder:text-[#8DA2CB] focus:border-[#00DCC8] focus:outline-none"
                    />
                  </div>

                  {contactError && (
                    <p className="text-xs text-[#FBBF24]">{contactError}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="gl-btn-step inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#00DCC8] px-6 text-xs font-medium text-[#070E2B] hover:bg-[#55F0DE]"
                    >
                      <span>Send</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <div className="flex flex-wrap gap-5 text-xs text-[#69C6C7]">
                      <a
                        href={COMMUNITY_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00DCC8]"
                      >
                        Discord
                      </a>
                      <a
                        href={COMMUNITY_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00DCC8]"
                      >
                        GitHub
                      </a>
                      <a
                        href={COMMUNITY_LINKS.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00DCC8]"
                      >
                        YouTube
                      </a>
                      <a
                        href={COMMUNITY_LINKS.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00DCC8]"
                      >
                        X / Twitter
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Oversized wordmark footer signature */}
          <div className="mt-20 border-t border-[#69C6C7]/20 pt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/gimbalabs-lockup-horizontal-teal-on-dark.svg"
              alt="Gimbalabs"
              width={420}
              height={156}
              className="h-16 w-auto sm:h-24"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
