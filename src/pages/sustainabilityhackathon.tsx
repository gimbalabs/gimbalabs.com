import Head from "next/head";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  hackathonSections,
  type ContentBlock,
  type HackathonSection,
} from "~/data/sustainability-hackathon";
import { sustainabilityHackathonLinks } from "~/lib/sustainability-hackathon";
import { useStudioHover } from "~/components/sustainability-hackathon/useStudioHover";
import styles from "~/styles/sustainabilityhackathon.module.css";

const studioScenes = [
  {
    name: "First spark",
    mobilePosition: "85%",
    image:
      "/images/sustainability-hackathon/studio-first-spark-mixed-media.webp",
    description:
      "A maker paints his first cobalt-and-orange print at the studio workbench.",
  },
  {
    name: "Gathering dust",
    mobilePosition: "100%",
    image:
      "/images/sustainability-hackathon/studio-gathering-dust-mixed-media.webp",
    description:
      "He rests his head on the workbench while his forgotten print gathers dust and cobwebs in the corner.",
  },
  {
    name: "Making a living",
    mobilePosition: "85%",
    image:
      "/images/sustainability-hackathon/studio-making-a-living-mixed-media.webp",
    description:
      "The same maker stands upright and works with purpose in a sunlit studio, preparing his print for customers.",
  },
];

const inlineLinks = new Map([
  ["Discord", "https://discord.gg/vaet8WG6Q6"],
  [
    "r/SustainabilityHacking",
    "https://www.reddit.com/r/SustainabilityHacking/",
  ],
  ["community FAQ", "#community-faq"],
  ["official GitHub repository", sustainabilityHackathonLinks.repository],
  ["blog link", "#monthly-example"],
]);

function richText(text: string): ReactNode {
  return text.split(/(\*\*.*?\*\*|\[[^\]]+\])/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    const label = part.slice(1, -1);
    const href = part.startsWith("[") && inlineLinks.get(label);
    if (href) {
      return (
        <a
          key={index}
          href={href}
          rel={label === "Discord" ? "nofollow" : undefined}
        >
          {label}
        </a>
      );
    }
    return part;
  });
}

function Destination({
  kind,
  children,
}: {
  kind: keyof typeof sustainabilityHackathonLinks;
  children: ReactNode;
}) {
  const url = sustainabilityHackathonLinks[kind];
  const unavailable = {
    registration: "The registration form is not available yet.",
    sponsorship: "Sponsorship contact details are not available yet.",
    repository: "The official repository link is not available yet.",
  };
  return url ? (
    <a className={styles.button} href={url}>
      {children}
    </a>
  ) : (
    <div className={styles.unavailable}>
      <span className={styles.unavailableLabel}>{children}</span>
      <p>{unavailable[kind]}</p>
    </div>
  );
}

function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>{richText(item)}</li>
              ))}
            </ul>
          );
        }
        const text = block.text.replace(/[→↗]/g, "").trim();
        if (
          text.includes("Read the official program rules on GitHub") ||
          text.includes("Explore the GitHub repository")
        ) {
          return (
            <Destination key={index} kind="repository">
              {richText(text)}
            </Destination>
          );
        }
        if (text === "Become a sponsor") {
          return (
            <Destination key={index} kind="sponsorship">
              {text}
            </Destination>
          );
        }
        if (text === "**Register to participate**") {
          return (
            <Destination key={index} kind="registration">
              Register to participate
            </Destination>
          );
        }
        if (block.type === "heading") {
          return block.level === 2 ? (
            <h3 key={index} className={styles.displayHeading}>
              {richText(text)}
            </h3>
          ) : (
            <h4 key={index} className={styles.subheading}>
              {richText(text)}
            </h4>
          );
        }
        return <p key={index}>{richText(text)}</p>;
      })}
    </>
  );
}

function section(id: string): HackathonSection {
  const result = hackathonSections.find((item) => item.id === id);
  if (!result) throw new Error(`Missing hackathon section: ${id}`);
  return result;
}

function grouped(blocks: ContentBlock[], level: number) {
  const lead: ContentBlock[] = [];
  const groups: { id?: string; title: string; blocks: ContentBlock[] }[] = [];
  for (const block of blocks) {
    if (block.type === "heading" && block.level === level) {
      groups.push({ id: block.id, title: block.text, blocks: [] });
    } else {
      const last = groups.at(-1);
      if (last) last.blocks.push(block);
      else lead.push(block);
    }
  }
  return { lead, groups };
}

function Chapter({
  id,
  tone = "paper",
  className = "",
  children,
}: {
  id: string;
  tone?: "paper" | "dark" | "copper";
  className?: string;
  children?: ReactNode;
}) {
  const item = section(id);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${styles.chapter} ${styles[tone]} ${className}`}
    >
      <div
        className={styles.chapterInner}
        data-reading-surface
        data-hover-surface
      >
        <span className={styles.surfaceTint} aria-hidden="true" />
        <h2 className={styles.sectionLabel} id={`${id}-heading`}>
          {item.title}
        </h2>
        {children ?? (
          <div className={styles.prose}>
            <Blocks blocks={item.blocks} />
          </div>
        )}
      </div>
    </section>
  );
}

export default function SustainabilityHackathon() {
  const [scene, setScene] = useState(0);
  const [current, setCurrent] = useState("home");
  const [interactive, setInteractive] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeScene = studioScenes[scene] ?? studioScenes[0]!;
  useStudioHover(rootRef);

  useEffect(() => {
    setInteractive(true);
    const root = rootRef.current;
    if (!root) return;
    const chapters = Array.from(
      root.querySelectorAll<HTMLElement>("main > section[id]"),
    );
    const updateCurrent = () => {
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        setCurrent(chapters.at(-1)?.id ?? "home");
        return;
      }
      const currentChapter = chapters
        .filter((item) => item.getBoundingClientRect().top <= 150)
        .at(-1);
      setCurrent(currentChapter?.id ?? "home");
    };
    const observer = new IntersectionObserver(updateCurrent, {
      rootMargin: "-90px 0px -55% 0px",
      threshold: [0, 0.1, 1],
    });
    chapters.forEach((item) => observer.observe(item));
    updateCurrent();
    const closeMenu = () => {
      if (menuRef.current) menuRef.current.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuRef.current?.open) {
        closeMenu();
        menuRef.current?.querySelector("summary")?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !root.contains(target)) return;
      const menuWasOpen = menuRef.current?.open;
      if (target.closest('a[href^="#"]')) {
        closeMenu();
      } else if (menuRef.current && !menuRef.current.contains(target))
        closeMenu();

      if (
        menuWasOpen ||
        event.button !== 0 ||
        event.detail === 0 ||
        target.closest(
          "header, footer, a, button, summary, input, textarea, select, [data-reading-surface]",
        ) ||
        window.getSelection()?.isCollapsed === false
      )
        return;

      // Include the visible paper around the content in the protected area.
      // Its pseudo-element extends beyond the content box at each breakpoint.
      const insidePaper = Array.from(
        root.querySelectorAll<HTMLElement>("[data-hover-surface]"),
      ).some((surface) => {
        const bounds = surface.getBoundingClientRect();
        const paper = getComputedStyle(surface, "::before");
        const top = bounds.top + (parseFloat(paper.top) || 0);
        const left = bounds.left + (parseFloat(paper.left) || 0);
        const bottom = bounds.bottom - (parseFloat(paper.bottom) || 0);
        const right = bounds.right - (parseFloat(paper.right) || 0);
        return (
          event.clientX >= left &&
          event.clientX <= right &&
          event.clientY >= top &&
          event.clientY <= bottom
        );
      });
      if (!insidePaper)
        setScene((previous) => (previous + 1) % studioScenes.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", updateCurrent);
    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", updateCurrent);
    };
  }, []);

  const priorityLinks = ["overview", "timeline", "rules", "faq"];
  const needs = grouped(section("minimum-viable-sustainability").blocks, 3);
  const process = grouped(section("how-it-works").blocks, 3);
  const timeline = grouped(section("timeline").blocks, 3);
  const example = grouped(section("monthly-example").blocks, 2);
  const rules = grouped(section("rules").blocks, 2);
  const faqs = grouped(section("faq").blocks, 3);
  const registration = grouped(section("registration").blocks, 3);
  const ruleAction =
    rules.groups
      .at(-1)
      ?.blocks.filter(
        (block) =>
          block.type === "paragraph" &&
          block.text.includes("Read the official"),
      ) ?? [];

  return (
    <>
      <Head>
        <title>Sustainability Hackathon · An initiative by Gimbalabs</title>
        <meta
          name="description"
          content="What if your project can pay for itself? A six-month experiment in making your work financially sustainable. January–June. Up to 30 active teams."
        />
        <link
          rel="canonical"
          href="https://gimbalabs.com/sustainabilityhackathon"
        />
        <meta property="og:title" content="Sustainability Hackathon" />
        <meta
          property="og:description"
          content="A six-month experiment in making your work financially sustainable. An initiative by Gimbalabs."
        />
        <meta
          property="og:url"
          content="https://gimbalabs.com/sustainabilityhackathon"
        />
        <meta
          property="og:image"
          content={`https://gimbalabs.com${studioScenes[0]!.image}`}
        />
        <meta name="twitter:title" content="Sustainability Hackathon" />
        <meta
          name="twitter:description"
          content="What if your project can pay for itself? A six-month experiment in financial sustainability."
        />
        <meta
          name="twitter:image"
          content={`https://gimbalabs.com${studioScenes[0]!.image}`}
        />
        <link rel="preload" as="image" href={studioScenes[0]!.image} />
      </Head>
      <div
        ref={rootRef}
        className={styles.page}
        style={
          { "--studio-image": `url("${activeScene.image}")` } as CSSProperties
        }
      >
        <div
          className={styles.environment}
          data-scene={scene}
          aria-hidden="true"
        >
          {studioScenes.map((item, index) => (
            <div
              key={item.name}
              className={styles.sceneImage}
              data-active={scene === index}
              style={
                {
                  backgroundImage: `url("${item.image}")`,
                  "--mobile-studio-position": item.mobilePosition,
                } as CSSProperties
              }
            />
          ))}
          <div className={styles.grain} />
        </div>
        <a className={styles.skipLink} href="#overview">
          Skip to content
        </a>
        <header className={styles.header}>
          <a
            className={styles.wordmark}
            href="#home"
            aria-label="Sustainability Hackathon — Opening"
          >
            <span className={styles.wordmarkTitle}>
              Sustainability Hackathon
              <span className={styles.wordmarkDot}>.</span>
            </span>
            <span className={styles.wordmarkAttribution}>
              An initiative by Gimbalabs
            </span>
          </a>
          <nav className={styles.navigation} aria-label="Main sections">
            <div className={styles.priorityLinks}>
              {priorityLinks.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={current === id ? "location" : undefined}
                >
                  {id === "rules"
                    ? "Rules"
                    : id === "faq"
                      ? "FAQ"
                      : section(id).title}
                </a>
              ))}
            </div>
            <details className={styles.contents} ref={menuRef}>
              <summary>
                Contents{" "}
                <span aria-hidden="true" className={styles.menuGlyph}>
                  <i />
                  <i />
                </span>
              </summary>
              <nav className={styles.contentsPanel} aria-label="All sections">
                <p className={styles.contentsTitle}>Contents</p>
                {hackathonSections.map((item) => (
                  <a
                    href={`#${item.id}`}
                    key={item.id}
                    aria-current={current === item.id ? "location" : undefined}
                  >
                    <span>{item.id === "home" ? "Opening" : item.title}</span>
                    {current === item.id && (
                      <span className={styles.currentLocation}>
                        You are here
                      </span>
                    )}
                  </a>
                ))}
              </nav>
            </details>
            <a
              href="#registration"
              className={styles.headerRegister}
              aria-current={current === "registration" ? "location" : undefined}
            >
              Register
            </a>
          </nav>
        </header>
        <main id="main-content">
          <section
            id="home"
            aria-labelledby="hackathon-headline"
            className={styles.hero}
          >
            <div className={styles.heroContent} data-reading-surface>
              <h1 id="hackathon-headline">
                What if your project can <em>pay for itself?</em>
              </h1>
              <p className={styles.heroLead}>
                A six-month experiment in making your work financially
                sustainable.
              </p>
              <p className={styles.heroDescription}>
                Bring an existing activity. Explore ways to sustain it.
                Experiment, adapt, and learn alongside others.
              </p>
              <p className={styles.heroFacts}>
                January — June <span aria-hidden="true">·</span> Up to 30 active
                teams
              </p>
              <div className={styles.heroActions}>
                <a href="#registration" className={styles.button}>
                  Register to participate
                </a>
                <a className={styles.textLink} href="#overview">
                  Explore the hackathon
                </a>
              </div>
            </div>
            {interactive && (
              <button
                className={styles.sceneCue}
                type="button"
                onClick={() =>
                  setScene((previous) => (previous + 1) % studioScenes.length)
                }
                aria-label={`Change studio scene. ${activeScene.name}. ${activeScene.description}`}
              >
                <span className={styles.sceneCueName}>{activeScene.name}</span>
                <span>Click or tap the background to explore</span>
              </button>
            )}
            <span className={styles.srOnly} role="status">
              {activeScene.name}. {activeScene.description}
            </span>
          </section>

          <Chapter id="overview" tone="dark" className={styles.overview} />

          <Chapter id="minimum-viable-sustainability" className={styles.needs}>
            <div className={styles.chapterLead}>
              <Blocks blocks={needs.lead} />
            </div>
            <div className={styles.needsList}>
              {needs.groups.map((group) => (
                <div key={group.title}>
                  <h4>{group.title}</h4>
                  <Blocks blocks={group.blocks} />
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter
            id="who-is-it-for"
            tone="copper"
            className={styles.eligibility}
          />

          <Chapter id="how-it-works" tone="dark" className={styles.process}>
            <div className={styles.chapterLead}>
              <Blocks blocks={process.lead} />
            </div>
            <ol className={styles.processList}>
              {process.groups.map((group) => (
                <li key={group.title}>
                  <h4>{group.title}</h4>
                  <Blocks blocks={group.blocks} />
                </li>
              ))}
            </ol>
          </Chapter>

          <Chapter id="timeline" className={styles.timeline}>
            <div className={styles.chapterLead}>
              <Blocks blocks={timeline.lead} />
            </div>
            <div className={styles.timelineGroups}>
              {timeline.groups.map((group) => (
                <div key={group.title}>
                  <h4>{group.title}</h4>
                  <Blocks blocks={group.blocks} />
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter
            id="build-in-public"
            tone="dark"
            className={styles.buildPublic}
          />

          <Chapter id="monthly-example" className={styles.example}>
            <div className={styles.exampleLabel}>
              <Blocks blocks={example.lead} />
            </div>
            <div className={styles.exampleLayout}>
              <article
                className={styles.blogExample}
                aria-labelledby="example-blog-title"
              >
                <h3 className={styles.displayHeading} id="example-blog-title">
                  {example.groups[0]?.title}
                </h3>
                <Blocks blocks={example.groups[0]?.blocks ?? []} />
              </article>
              <aside
                className={styles.socialExample}
                aria-labelledby="example-social-title"
              >
                <span className={styles.socialMark} aria-hidden="true">
                  “
                </span>
                <h3 id="example-social-title">{example.groups[1]?.title}</h3>
                <Blocks blocks={example.groups[1]?.blocks ?? []} />
              </aside>
            </div>
          </Chapter>

          <Chapter id="rules" className={styles.rules}>
            <div className={styles.referenceLayout}>
              <div className={styles.referenceAside}>
                <p className={styles.referenceTitle}>
                  What participation involves
                </p>
                <Blocks blocks={ruleAction} />
              </div>
              <ol className={styles.rulesList}>
                {rules.groups.map((group) => (
                  <li key={group.title}>
                    <h3>{group.title}</h3>
                    <Blocks
                      blocks={group.blocks.filter(
                        (block) =>
                          !(
                            block.type === "paragraph" &&
                            block.text.includes("Read the official")
                          ),
                      )}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </Chapter>

          <Chapter id="rewards" tone="dark" className={styles.rewards} />

          <Chapter id="sponsors" tone="copper" className={styles.sponsors} />

          <Chapter id="faq" tone="dark" className={styles.faq}>
            <div className={styles.referenceLayout}>
              <div className={styles.referenceAside}>
                <p className={styles.referenceTitle}>About taking part</p>
              </div>
              <div className={styles.faqList}>
                {faqs.groups.map((group) => (
                  <details key={group.title} id={group.id}>
                    <summary>
                      <h3>{group.title}</h3>
                      <span
                        className={styles.disclosureIcon}
                        aria-hidden="true"
                      />
                    </summary>
                    <div>
                      <Blocks blocks={group.blocks} />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </Chapter>

          <Chapter
            id="registration"
            tone="dark"
            className={styles.registration}
          >
            <div className={styles.registrationLayout}>
              <div className={styles.chapterLead}>
                <Blocks blocks={registration.lead} />
                <Destination kind="registration">
                  Register to participate
                </Destination>
                <p className={styles.registrationLimit}>
                  Up to 30 active teams.
                </p>
              </div>
              <ol className={styles.registrationSteps}>
                {registration.groups.map((group) => (
                  <li key={group.title}>
                    <h4>{group.title}</h4>
                    <Blocks
                      blocks={group.blocks.filter(
                        (block) =>
                          !(
                            block.type === "paragraph" &&
                            (block.text.includes("Register to participate") ||
                              block.text === "Up to 30 active teams.")
                          ),
                      )}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </Chapter>

          <Chapter id="source-of-truth" tone="dark" className={styles.source} />
        </main>
        <footer className={styles.footer}>
          <div>
            <p>Sustainability Hackathon</p>
            <p>
              An initiative by <Link href="/">Gimbalabs</Link>
            </p>
          </div>
          <nav aria-label="Footer">
            <a href="#registration">Registration</a>
            <a href="#overview">Overview</a>
            <a href="#timeline">Timeline</a>
            <a href="#rules">Rules</a>
            <a href="#sponsors">Sponsors</a>
            <a href="#faq">FAQ</a>
            <a href={sustainabilityHackathonLinks.repository}>GitHub</a>
          </nav>
          <a className={styles.backToTop} href="#home">
            Back to opening
          </a>
        </footer>
      </div>
    </>
  );
}
