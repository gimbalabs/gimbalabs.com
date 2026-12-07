import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, HardDrive, Server } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { CodeCopyBlock } from "~/components/site/CodeCopyBlock";
import { COMMUNITY_LINKS, DANDELION_ENDPOINTS } from "~/data/site-content";

const QUICK_DEPLOY_SCRIPT = `# Clone and setup Dandelion Lite
git clone https://github.com/GameChangerFinance/dandelion-lite.git
cd dandelion-lite
./scripts/dandoman.sh --podman-install

# Configure and run services
./scripts/dandoman.sh
docker compose up -d`;

export default function DandelionIndexPage() {
  return (
    <SiteLayout
      title="Dandelion Distributed Infrastructure — Gimbalabs"
      description="Community-supported Cardano APIs and Dandelion Lite node infrastructure from bottom to top, testnet to mainnet."
      activeSection="dandelion"
    >
      <PageHero
        title="Dandelion distributed infrastructure"
        subtitle="Every Cardano API available—from bottom to top, from testnet to mainnet."
        description="Dandelion is a community-supported project led by Gimbalabs and operated by La PEACEpool Cardano resistance. Run your own node stack with Dandelion Lite or query public community endpoints."
        badgeText="12 Core Services · Dandelion Lite"
        theme="dandelion"
        variant="photo"
        backgroundImage="/images/site/dandelion-bg.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dandelion" }]}
        actions={[
          { label: "Dandelion.Link", href: COMMUNITY_LINKS.dandelionLink, external: true },
          {
            label: "Dandelion Lite on GitHub",
            href: COMMUNITY_LINKS.dandelionLiteRepo,
            variant: "secondary",
            external: true,
          },
        ]}
      />

      <section className="border-b border-[#001E64]/14 bg-transparent py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="bg-[#070E2B] p-6 text-white sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div className="min-w-0">
                <pre className="font-mono-tabular max-w-full overflow-x-auto text-xs leading-snug text-[#00DCC8] sm:text-sm">
                  {`___  ____ __ _ ___  ____ _    _ ____ __ _
|__> |--| | \\| |__> |=== |___ | [__] | \\|
                                   lite`}
                </pre>
                <h2 className="font-display mt-6 text-3xl font-medium text-white sm:text-4xl">
                  Join the Dandelion Network
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#B8C7E6]">
                  Become a Dandelion Node Operator (DNO) to help students and developers
                  build with ease while decentralizing Cardano dApps and APIs further.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="border border-[#69C6C7]/20 bg-[#0C1742]/80 p-5">
                  <h3 className="font-display text-base font-medium text-white">
                    What is Dandelion Lite?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#B8C7E6]">
                    A reproducible way to deploy your own local Cardano node and full suite
                    of APIs using Docker Compose, Podman, and automated setup scripts.
                  </p>
                </div>
                <div className="border border-[#69C6C7]/20 bg-[#0C1742]/80 p-5">
                  <h3 className="font-display text-base font-medium text-[#00DCC8]">
                    Incentivizing Node Operators
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#B8C7E6]">
                    We are actively building modular, client-side revenue channels and
                    sustainable compensation pathways for community DNOs.
                  </p>
                  <a
                    href={COMMUNITY_LINKS.dandelionCatalystProposal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-white hover:underline"
                  >
                    <span>Read Catalyst Fund13 Proposal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="max-w-3xl">
            <h2 className="gl-display-md text-[#001E64]">
              Endpoints &amp; Service Components
            </h2>
            <p className="mt-3 text-base leading-7 text-[#3E4C63]">
              Select any service below to inspect its architecture role, configuration
              documentation, and runnable query examples.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 sm:grid-cols-2 lg:grid-cols-4">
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
                  <h3 className="font-mono-tabular mt-4 text-base font-semibold text-[#001E64] group-hover:underline">
                    {endpoint.name}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#3E4C63]">
                    {endpoint.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#001E64]/14 pt-4 text-xs font-medium text-[#3E4C63] group-hover:text-[#001E64]">
                  <span>Docs &amp; Examples</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <h2 className="gl-display-md text-[#001E64]">
            Operator Requirements &amp; Quick Deploy
          </h2>

          <div className="mt-10 grid gap-px border border-[#001E64]/14 bg-[#001E64]/14 md:grid-cols-2">
            <article className="bg-white/92 p-8">
              <div className="flex items-center gap-3">
                <HardDrive className="h-5 w-5 text-[#008578]" aria-hidden="true" />
                <h3 className="font-display text-xl font-medium text-[#001E64]">
                  Hardware Requirements
                </h3>
              </div>
              <p className="mt-2 text-sm text-[#3E4C63]">
                Recommended for concurrent Mainnet + Preproduction Testnet:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#0F172A]">
                <li>128 GB DDR4 ECC RAM</li>
                <li>2 TB M.2 NVMe storage</li>
                <li>Dual Intel Xeon E5 2680 v4 (or equivalent multi-core CPU)</li>
              </ul>
              <p className="font-mono-tabular mt-5 border-t border-[#001E64]/14 pt-4 text-xs text-[#3E4C63]">
                Volume sizes (10/10/2024): Mainnet ~724 GB · Preprod ~29 GB
              </p>
            </article>

            <article className="bg-white/92 p-8">
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-[#008578]" aria-hidden="true" />
                <h3 className="font-display text-xl font-medium text-[#001E64]">
                  Software Requirements
                </h3>
              </div>
              <p className="mt-2 text-sm text-[#3E4C63]">
                Tested base host stack for Dandelion Lite orchestration:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#0F172A]">
                <li>Ubuntu Server 24.04 (standard install)</li>
                <li>Docker Compose</li>
                <li>Podman</li>
                <li>OpenSSH server</li>
              </ul>
              <p className="font-mono-tabular mt-5 border-t border-[#001E64]/14 pt-4 text-xs text-[#3E4C63]">
                Compressed backups: Mainnet ~250 GB · Preprod ~9.3 GB
              </p>
            </article>
          </div>

          <div className="mt-8 min-w-0">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#001E64]">
              <Server className="h-4 w-4 text-[#008578]" aria-hidden="true" />
              <span>Quick Deploy via Dandelion Lite</span>
            </div>
            <CodeCopyBlock
              title="dandelion-lite setup"
              language="bash"
              code={QUICK_DEPLOY_SCRIPT}
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
