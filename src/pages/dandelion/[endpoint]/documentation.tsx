import type { GetStaticPaths, GetStaticProps } from "next";
import { DandelionEndpointShell } from "~/components/site/DandelionEndpointShell";
import { DANDELION_ENDPOINTS, type DandelionEndpoint } from "~/data/site-content";

interface Props {
  endpoint: DandelionEndpoint;
}

export default function DandelionEndpointDocsPage({ endpoint }: Props) {
  return (
    <DandelionEndpointShell endpoint={endpoint} activeTab="documentation">
      <div className="min-w-0 space-y-8">
        <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#001E64]">
            Interface Documentation
          </h2>
          <p className="mt-3 text-base leading-7 text-[#3E4C63]">
            {endpoint.docsOverview}
          </p>
        </div>

        <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#001E64]">
            Key Parameters &amp; Configuration Fields
          </h2>
          <div className="mt-6 divide-y divide-[#001E64]/14 border border-[#001E64]/14">
            {endpoint.parameters.map((param) => (
              <div
                key={param.name}
                className="grid gap-2 bg-white p-4 sm:grid-cols-[minmax(0,180px)_auto_minmax(0,1fr)] sm:items-center sm:gap-4"
              >
                <span className="font-mono-tabular break-words text-sm font-medium text-[#001E64]">
                  {param.name}
                </span>
                <span className="font-mono-tabular w-fit rounded-full bg-[#A7F3D0]/85 px-2.5 py-0.5 text-xs text-[#001E64]">
                  {param.type}
                </span>
                <p className="text-sm text-[#3E4C63]">{param.description}</p>
              </div>
            ))}
          </div>
        </div>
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
