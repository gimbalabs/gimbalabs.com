import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  Briefcase,
  Calendar,
  CloudConnection,
  CodeCircle,
  Home2,
  InfoCircle,
  Layer,
  Messages2,
  NotificationStatus,
  People,
  Shapes,
  Teacher,
  type Icon,
} from "iconsax-reactjs";
import { NavWaveCanvas } from "~/components/site/NavWaveCanvas";

export interface DockItem {
  id: string;
  label: string;
  href: string;
  accentRgb: string;
  icon: "home" | "contact" | "about" | "updates" | "pbl" | "plutus" | "playground" | "dandelion" | "calendar" | "participate" | "consulting" | "projects";
}

export const DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "Home", href: "/#home", accentRgb: "0, 220, 200", icon: "home" },
  { id: "about", label: "About", href: "/#about", accentRgb: "105, 198, 199", icon: "about" },
  { id: "updates", label: "Updates", href: "/#updates", accentRgb: "37, 99, 235", icon: "updates" },
  { id: "pbl", label: "PBL", href: "/#pbl", accentRgb: "0, 220, 200", icon: "pbl" },
  { id: "plutus", label: "Plutus PBL", href: "/#plutus", accentRgb: "0, 30, 100", icon: "plutus" },
  { id: "playground", label: "Playground", href: "/#playground", accentRgb: "0, 195, 180", icon: "playground" },
  { id: "dandelion", label: "Dandelion", href: "/#dandelion", accentRgb: "105, 198, 199", icon: "dandelion" },
  { id: "calendar", label: "Calendar", href: "/#calendar", accentRgb: "37, 99, 235", icon: "calendar" },
  { id: "participate", label: "Participate", href: "/#participate", accentRgb: "0, 220, 200", icon: "participate" },
  { id: "consulting", label: "Consulting", href: "/#consulting", accentRgb: "0, 30, 100", icon: "consulting" },
  { id: "projects", label: "Projects", href: "/#projects", accentRgb: "0, 195, 180", icon: "projects" },
  { id: "contact", label: "Let’s talk", href: "/#contact", accentRgb: "0, 195, 180", icon: "contact" },
];

const DOCK_ICONS: Record<DockItem["icon"], Icon> = {
  home: Home2,
  contact: Messages2,
  about: InfoCircle,
  updates: NotificationStatus,
  pbl: Teacher,
  plutus: CodeCircle,
  playground: Shapes,
  dandelion: CloudConnection,
  calendar: Calendar,
  participate: People,
  consulting: Briefcase,
  projects: Layer,
};

function DockIcon({
  kind,
  isActive,
}: {
  kind: DockItem["icon"];
  isActive: boolean;
}) {
  const IconComponent = DOCK_ICONS[kind];
  return (
    <IconComponent
      size={26}
      color="#001E64"
      variant={isActive ? "Bulk" : "TwoTone"}
    />
  );
}

interface BottomSquareDockProps {
  activeSection?: string;
  isHome?: boolean;
  onSelectSection?: (id: string) => void;
}

export function BottomSquareDock({
  activeSection = "home",
  isHome = false,
  onSelectSection,
}: BottomSquareDockProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const activeEl = itemRefs.current[activeSection];
    const rowEl = rowRef.current;
    if (!activeEl || !rowEl) return;

    const targetLeft =
      activeEl.offsetLeft - rowEl.clientWidth / 2 + activeEl.clientWidth / 2;
    rowEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeSection]);

  return (
    <nav
      aria-label="Section and page square navigation dock"
      className="fixed inset-x-0 bottom-0 z-50 h-[102px] border-t border-[#001E64]/15 bg-[#F8F7F2]/95 backdrop-blur-md sm:h-[112px]"
    >
      <div
        ref={rowRef}
        className="no-scrollbar flex h-full w-full items-stretch justify-start overflow-x-auto divide-x divide-[#001E64]/12 xl:justify-center"
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <Link
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              href={isHome ? `#${item.id}` : item.href}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  onSelectSection?.(item.id);
                  const target = document.getElementById(item.id);
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }
              }}
              aria-current={isActive ? "page" : undefined}
              className={`group relative flex h-full w-[88px] shrink-0 flex-col items-center justify-center gap-2 overflow-hidden px-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#001E64] sm:w-[104px] xl:w-auto xl:min-w-0 xl:max-w-[124px] xl:flex-1 ${
                isActive ? "bg-white text-[#001E64]" : "bg-transparent text-[#001E64] hover:bg-[#EFECE3]/75"
              }`}
            >
              {isActive && <NavWaveCanvas accentRgb={item.accentRgb} />}
              <span
                aria-hidden="true"
                className="relative z-10 flex h-9 w-9 items-center justify-center transition-transform group-hover:scale-105"
              >
                <DockIcon kind={item.icon} isActive={isActive} />
              </span>
              <span
                className={`relative z-10 text-[11px] leading-tight tracking-[-0.01em] ${
                  isActive ? "font-semibold text-[#001E64]" : "font-normal text-[#3E4C63]"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
