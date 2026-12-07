import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DandelionEndpointShell } from "~/components/site/DandelionEndpointShell";
import { CodeCopyBlock } from "~/components/site/CodeCopyBlock";
import { DANDELION_ENDPOINTS, type DandelionEndpoint } from "~/data/site-content";

interface Props {
  endpoint: DandelionEndpoint;
}

export default function DandelionEndpointOverviewPage({ endpoint }: Props) {
  const firstExample = endpoint.examples[0];

  return (
    <DandelionEndpointShell endpoint={endpoint} activeTab="overview">
      <div className="min-w-0 space-y-8">
        <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#001E64]">
            Architecture Role
          </h2>
          <p className="mt-3 text-base leading-7 text-[#3E4C63]">
            {endpoint.architectureRole}
          </p>

          <div className="mt-6 grid gap-4 border-t border-[#001E64]/14 pt-6 sm:grid-cols-3">
            <div className="min-w-0">
              <p className="text-xs text-[#3E4C63]">Category</p>
              <p className="font-display mt-1 text-base font-medium text-[#001E64]">
                {endpoint.category}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#3E4C63]">Protocol</p>
              <p className="font-mono-tabular mt-1 text-sm font-medium text-[#001E64]">
                {endpoint.protocol}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#3E4C63]">Default Port</p>
              <p className="font-mono-tabular mt-1 text-sm font-medium text-[#008578]">
                {endpoint.defaultPort}
              </p>
            </div>
          </div>
        </div>

        <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#001E64]">
            Deployment &amp; Operator Notes
          </h2>
          <ul className="mt-4 space-y-3">
            {endpoint.configNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {firstExample && (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-xl font-medium text-[#001E64]">
                Quick Sample: {firstExample.title}
              </h2>
              <Link
                href={`/dandelion/${endpoint.slug}/examples`}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#001E64] hover:underline"
              >
                <span>All Examples</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <CodeCopyBlock
              title={firstExample.title}
              language={firstExample.language}
              code={firstExample.code}
            />
          </div>
        )}
      </div>
    </DandelionEndpointShell>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: DANDELION_ENDPOINTS.map((e) => ({ params: { endpoint: e.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = typeof params?.endpoint === "string" ? params.endpoint : "";
  const endpoint = DANDELION_ENDPOINTS.find((e) => e.slug === slug);
  if (!endpoint) return { notFound: true };
  return { props: { endpoint } };
};
