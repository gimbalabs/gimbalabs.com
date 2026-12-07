import type { GetStaticPaths, GetStaticProps } from "next";
import { DandelionEndpointShell } from "~/components/site/DandelionEndpointShell";
import { CodeCopyBlock } from "~/components/site/CodeCopyBlock";
import { DANDELION_ENDPOINTS, type DandelionEndpoint } from "~/data/site-content";

interface Props {
  endpoint: DandelionEndpoint;
}

export default function DandelionEndpointExamplesPage({ endpoint }: Props) {
  return (
    <DandelionEndpointShell endpoint={endpoint} activeTab="examples">
      <div className="min-w-0 space-y-8">
        <div className="border border-[#001E64]/14 bg-white/92 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#001E64]">
            Runnable Examples for {endpoint.name}
          </h2>
          <p className="mt-2 text-base text-[#3E4C63]">
            Copy and adapt these snippets for Preproduction Testnet or your local
            Dandelion Lite deployment.
          </p>

          <div className="mt-8 space-y-8">
            {endpoint.examples.map((ex) => (
              <div key={ex.title} className="min-w-0">
                <h3 className="font-display text-lg font-medium text-[#001E64]">
                  {ex.title}
                </h3>
                <p className="mt-1 mb-3 text-sm text-[#3E4C63]">{ex.description}</p>
                <CodeCopyBlock
                  title={ex.title}
                  language={ex.language}
                  code={ex.code}
                />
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
