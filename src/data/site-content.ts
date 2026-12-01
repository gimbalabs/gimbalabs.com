export type SubProgramTheme = "teal" | "dandelion" | "plutus" | "csk";

export const COMMUNITY_LINKS = {
  discord: "https://discord.gg/BvwrpTCcre",
  brandKitDiscord: "https://discord.gg/cnWjbz3u2r",
  github: "https://github.com/gimbalabs",
  youtube: "https://www.youtube.com/c/gimbalabs",
  x: "https://x.com/gimbalabs",
  notion: "https://gimbalabs.notion.site/ff0d7c3cd1634a42bf554693c7da408c",
  plutusPbl: "https://plutuspbl.io/",
  andamio: "https://app.andamio.io/course",
  dandelionLink: "https://dandelion.link/",
  dandelionLiteRepo: "https://github.com/GameChangerFinance/dandelion-lite",
  dandelionCatalystProposal:
    "https://github.com/GameChangerFinance/gamechanger.wallet/blob/main/catalyst/FUND13.md",
  teamupCalendarIframe:
    "https://teamup.com/ksby8g73om81ffxs8s?view=w&disableSidepanel=1&showHeader=0&showProfileAndInfo=0",
  teamupCalendarPublic: "https://teamup.com/ksby8g73om81ffxs8s",
} as const;

export interface WeeklyTouchpoint {
  id: string;
  name: string;
  day: string;
  utcTime: string;
  cadence: string;
  where: string;
  summary: string;
  href: string;
  theme: SubProgramTheme;
}

export const WEEKLY_TOUCHPOINTS: WeeklyTouchpoint[] = [
  {
    id: "playground",
    name: "Gimbalabs Playground",
    day: "Tuesdays",
    utcTime: "16:00 UTC",
    cadence: "Weekly",
    where: "Gimbalabs Zoom & Discord",
    summary:
      "Show what you are building, gather community feedback, and explore early prototypes in an open builder forum.",
    href: "/pbl/playground",
    theme: "teal",
  },
  {
    id: "open-spaces",
    name: "Gimbalabs Open Spaces",
    day: "Wednesdays",
    utcTime: "14:30 UTC",
    cadence: "Weekly",
    where: "Open Spaces Commons",
    summary:
      "Participatory governance and collaborative sense-making where contributors set the agenda together.",
    href: "/pbl/open-spaces",
    theme: "teal",
  },
  {
    id: "ppbl-office-hours",
    name: "PPBL Office Hours",
    day: "Wednesdays",
    utcTime: "15:30 UTC",
    cadence: "Weekly",
    where: "Plutus PBL Discord Stage",
    summary:
      "Direct troubleshooting for Plutus validators, local environment setup, and fellowship project questions.",
    href: "/pbl/plutus",
    theme: "plutus",
  },
  {
    id: "ppbl-live-coding",
    name: "Live Coding Sessions",
    day: "Thursdays",
    utcTime: "14:00 UTC",
    cadence: "Weekly",
    where: "Gimbalabs Live Coding",
    summary:
      "Hands-on Cardano transaction building, validator debugging, and full-stack dApp integration in public.",
    href: "/pbl/plutus",
    theme: "plutus",
  },
  {
    id: "dandelion-sync",
    name: "Dandelion Infrastructure Sync",
    day: "Fridays",
    utcTime: "15:00 UTC",
    cadence: "Weekly",
    where: "Dandelion Node Operators Channel",
    summary:
      "Operator coordination for Dandelion Lite deployments, Cardano API endpoints, and decentralized node resilience.",
    href: "/dandelion",
    theme: "dandelion",
  },
];

export interface DandelionEndpoint {
  slug: string;
  name: string;
  category: "Node & Bridge" | "Indexed APIs" | "Transaction & Meta" | "Routing & Registry";
  protocol: string;
  defaultPort: string;
  summary: string;
  architectureRole: string;
  docsOverview: string;
  configNotes: string[];
  parameters: { name: string; type: string; description: string }[];
  examples: {
    title: string;
    language: "bash" | "graphql" | "typescript";
    description: string;
    code: string;
  }[];
}

export const DANDELION_ENDPOINTS: DandelionEndpoint[] = [
  {
    slug: "cardano-node-ogmios",
    name: "cardano-node-ogmios",
    category: "Node & Bridge",
    protocol: "WebSocket / JSON-RPC",
    defaultPort: "1337",
    summary: "Cardano node paired with the Ogmios WebSocket bridge for chain sync and state queries.",
    architectureRole:
      "Exposes low-latency WebSocket JSON-RPC access to the local Cardano node without forcing every app to parse Ouroboros mini-protocols directly.",
    docsOverview:
      "Connect over WebSocket to stream new blocks, query current protocol parameters, evaluate script execution budgets, and submit serialized transactions.",
    configNotes: [
      "Runs alongside cardano-node via IPC socket (/ipc/node.socket).",
      "Supports Mainnet and Preproduction Testnet networks inside Dandelion Lite.",
      "Health endpoint exposed at /health for HAProxy load balancing.",
    ],
    parameters: [
      { name: "jsonrpc", type: "string", description: "Must be set to '2.0' for Ogmios v6 requests." },
      { name: "method", type: "string", description: "RPC method such as queryLedgerState/protocolParameters or submitTransaction." },
      { name: "params", type: "object", description: "Optional method-specific payload (for example CBOR transaction bytes)." },
    ],
    examples: [
      {
        title: "Check Ogmios Node Health",
        language: "bash",
        description: "Verify synchronization percentage and network tip from your Dandelion Lite host.",
        code: `curl -s https://ogmios.preprod.dandelion.link/health | jq '{networkSynchronization, lastKnownTip}'`,
      },
      {
        title: "Query Current Protocol Parameters",
        language: "bash",
        description: "Send a JSON-RPC query over HTTP/WebSocket to fetch active fee and execution limits.",
        code: `curl -s -X POST https://ogmios.preprod.dandelion.link \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","method":"queryLedgerState/protocolParameters","id":"params-1"}'`,
      },
    ],
  },
  {
    slug: "cardano-db-sync",
    name: "cardano-db-sync",
    category: "Node & Bridge",
    protocol: "PostgreSQL Indexer",
    defaultPort: "5432 (internal)",
    summary: "Follows the Cardano chain and indexes blocks, transactions, UTxOs, and metadata into PostgreSQL.",
    architectureRole:
      "Forms the relational backbone for Koios, PostgREST, GraphQL, and custom SQL analytics queries across historical chain state.",
    docsOverview:
      "Reads directly from the local cardano-node socket and writes normalized schema tables covering epochs, blocks, tx_out, ma_tx_mint, and datum.",
    configNotes: [
      "Requires ~724 GB Mainnet or ~29 GB Preprod NVMe storage (10/2024 baseline).",
      "Automatically recovers from snapshots managed by Dandelion Lite scripts.",
    ],
    parameters: [
      { name: "PG_PASS", type: "secret", description: "PostgreSQL password shared with downstream query services." },
      { name: "NETWORK", type: "enum", description: "Target Cardano network (mainnet | preprod | preview)." },
    ],
    examples: [
      {
        title: "Inspect Latest Synced Block via SQL",
        language: "bash",
        description: "Query the synced chain tip directly inside the Dandelion PostgreSQL container.",
        code: `docker compose exec postgres psql -U cexplorer -c "SELECT epoch_no, block_no, time FROM block ORDER BY id DESC LIMIT 3;"`,
      },
    ],
  },
  {
    slug: "koios",
    name: "koios",
    category: "Indexed APIs",
    protocol: "HTTP REST / OpenAPI",
    defaultPort: "8053",
    summary: "Community-driven elastic RESTful API layer for querying Cardano addresses, assets, pools, and scripts.",
    architectureRole:
      "Provides standardized, cache-friendly REST endpoints backed by PostgREST and cardano-db-sync for decentralized dApp frontends.",
    docsOverview:
      "Use GET endpoints for chain tip and epoch summaries, or POST endpoints with batched address/asset arrays to minimize round trips.",
    configNotes: [
      "Served behind HAProxy with automatic rate-limit protection.",
      "Ideal drop-in query layer for PPBL student projects and wallets.",
    ],
    parameters: [
      { name: "_addresses", type: "string[]", description: "Array of Bech32 Cardano addresses in POST /address_utxos." },
      { name: "_extended", type: "boolean", description: "Include inline datum and reference script metadata when true." },
    ],
    examples: [
      {
        title: "Fetch Current Chain Tip",
        language: "bash",
        description: "Retrieve the latest epoch, slot, and block height from Koios.",
        code: `curl -s https://preprod.koios.rest/api/v1/tip | jq '.[0]'`,
      },
      {
        title: "Query Address UTxOs",
        language: "bash",
        description: "Inspect unspent transaction outputs and native tokens for a Preprod address.",
        code: `curl -s -X POST https://preprod.koios.rest/api/v1/address_utxos \\
  -H "Content-Type: application/json" \\
  -d '{"_addresses":["addr_test1..."],"_extended":true}'`,
      },
    ],
  },
  {
    slug: "blockfrost",
    name: "blockfrost",
    category: "Indexed APIs",
    protocol: "HTTP REST",
    defaultPort: "3000",
    summary: "Self-hosted Blockfrost-compatible REST API powered by RYO containers and Dandelion DB-Sync.",
    architectureRole:
      "Lets builders run existing Lucid, Mesh, or Blockfrost SDK integrations against their own community-operated infrastructure without vendor lock-in.",
    docsOverview:
      "Exposes /api/v0/* routes compatible with standard Cardano client libraries when pointed at your Dandelion gateway URL.",
    configNotes: [
      "Uses RYO (Run Your Own) open-source backend images.",
      "Works seamlessly as a custom provider in MeshJS and Lucid Evolution.",
    ],
    parameters: [
      { name: "project_id", type: "header", description: "Optional gateway token when operator rate-limiting is enabled." },
      { name: "address", type: "path", description: "Bech32 address to inspect UTxOs or transaction history." },
    ],
    examples: [
      {
        title: "Configure Lucid with Self-Hosted Blockfrost",
        language: "typescript",
        description: "Point a TypeScript dApp client directly to a Dandelion Blockfrost endpoint.",
        code: `import { Blockfrost, Lucid } from "@lucid-evolution/lucid";

const lucid = await Lucid(
  new Blockfrost("https://blockfrost.preprod.dandelion.link/api/v0", "local-dandelion"),
  "Preprod"
);`,
      },
    ],
  },
  {
    slug: "cardano-graphql",
    name: "cardano-graphql",
    category: "Indexed APIs",
    protocol: "GraphQL / HTTP",
    defaultPort: "3100",
    summary: "Typed GraphQL query interface over Cardano blocks, transactions, stakes, and native tokens.",
    architectureRole:
      "Allows frontend and analytics consumers to request exact nested fields in one HTTP POST without over-fetching.",
    docsOverview:
      "Send GraphQL queries to /graphql or explore the schema interactively when GraphiQL is enabled in development.",
    configNotes: [
      "Powered by Hasura + cardano-db-sync.",
      "Supports filtering by address, policyId, block height, and metadata key.",
    ],
    parameters: [
      { name: "query", type: "string", description: "GraphQL query document selecting blocks, transactions, or utxos." },
      { name: "variables", type: "object", description: "Optional parameterized query inputs." },
    ],
    examples: [
      {
        title: "Query Recent Transactions with Metadata",
        language: "graphql",
        description: "Fetch the latest 5 transactions with fee and inclusion time.",
        code: `query RecentTransactions {
  transactions(limit: 5, order_by: { includedAt: desc }) {
    hash
    fee
    includedAt
  }
}`,
      },
    ],
  },
  {
    slug: "dandelion-postgrest",
    name: "dandelion-postgrest",
    category: "Indexed APIs",
    protocol: "HTTP REST (PostgREST)",
    defaultPort: "3001",
    summary: "Zero-boilerplate REST API automatically generated from PostgreSQL views on top of DB-Sync.",
    architectureRole:
      "Delivers ultra-fast read queries using native PostgreSQL indexing and horizontal filtering operators.",
    docsOverview:
      "Filter, paginate, and project columns directly in query strings using PostgREST operators like eq, gte, order, and limit.",
    configNotes: [
      "Read-only database role prevents arbitrary mutations.",
      "Custom SQL views can be added by Dandelion Node Operators.",
    ],
    parameters: [
      { name: "select", type: "query", description: "Comma-separated list of columns to return." },
      { name: "order", type: "query", description: "Sort order, e.g. id.desc." },
    ],
    examples: [
      {
        title: "Query Latest Epochs via PostgREST",
        language: "bash",
        description: "Retrieve epoch summary rows sorted descending.",
        code: `curl -s "https://postgrest.preprod.dandelion.link/epoch?select=no,tx_count,fees&order=no.desc&limit=5"`,
      },
    ],
  },
  {
    slug: "cardano-sql",
    name: "cardano-sql",
    category: "Indexed APIs",
    protocol: "PostgreSQL-over-HTTP",
    defaultPort: "8080",
    summary: "PostgreSQL-over-HTTP gateway enabling lightweight read queries for scripts and dashboards.",
    architectureRole:
      "Bridges serverless environments and browser tools that cannot hold persistent TCP PostgreSQL connections.",
    docsOverview:
      "Submit parameterized read-only SQL statements or predefined views over HTTPS.",
    configNotes: [
      "Runs against a read-only replica role.",
      "Pairs with Dandelion HAProxy edge routing.",
    ],
    parameters: [
      { name: "sql", type: "string", description: "Read-only SELECT query executed against DB-Sync tables." },
    ],
    examples: [
      {
        title: "Query Asset Mint Counts",
        language: "bash",
        description: "Check recent native asset minting activity over HTTP.",
        code: `curl -s -X POST https://sql.preprod.dandelion.link/query \\
  -H "Content-Type: application/json" \\
  -d '{"sql":"SELECT COUNT(*) AS total_assets FROM multi_asset;"}'`,
      },
    ],
  },
  {
    slug: "cardano-submit-api",
    name: "cardano-submit-api",
    category: "Transaction & Meta",
    protocol: "HTTP POST (CBOR)",
    defaultPort: "8090",
    summary: "Lightweight HTTP endpoint for broadcasting signed Cardano transactions directly to the network.",
    architectureRole:
      "Decouples transaction signing (in browser wallets or CLI) from transaction propagation across resilient community nodes.",
    docsOverview:
      "POST raw signed transaction CBOR bytes with Content-Type: application/cbor to /api/submit/tx.",
    configNotes: [
      "Accepts raw binary CBOR payloads.",
      "Returns the 64-character Blake2b-256 transaction hash on acceptance.",
    ],
    parameters: [
      { name: "body", type: "application/cbor", description: "Signed Cardano transaction bytes." },
    ],
    examples: [
      {
        title: "Broadcast a Signed Transaction",
        language: "bash",
        description: "Submit a signed CBOR file produced by cardano-cli or a hardware wallet.",
        code: `curl -X POST https://submit.preprod.dandelion.link/api/submit/tx \\
  -H "Content-Type: application/cbor" \\
  --data-binary @tx.signed`,
      },
    ],
  },
  {
    slug: "cardano-token-registry",
    name: "cardano-token-registry",
    category: "Transaction & Meta",
    protocol: "HTTP REST",
    defaultPort: "8085",
    summary: "Self-hosted mirror of the Cardano Token Registry for human-readable asset names, decimals, and icons.",
    architectureRole:
      "Eliminates third-party metadata outages when wallets and explorers resolve native token subjects.",
    docsOverview:
      "Query GET /metadata/{subject} where subject is the concatenated policyId and hex-encoded assetName.",
    configNotes: [
      "Periodically syncs from the official Cardano Foundation registry repository.",
      "Supports batch POST /metadata/query lookups.",
    ],
    parameters: [
      { name: "subject", type: "path", description: "Hex concatenation of 56-char policyId + assetNameHex." },
    ],
    examples: [
      {
        title: "Resolve Token Metadata by Subject",
        language: "bash",
        description: "Fetch ticker, decimals, and description for a native Cardano asset.",
        code: `curl -s https://tokens.dandelion.link/metadata/279c909f348e533da5808898f87f9a14bb2c3dfbbacccd631d927a3f534e454b | jq '{name, ticker, decimals}'`,
      },
    ],
  },
  {
    slug: "postgres",
    name: "postgres",
    category: "Node & Bridge",
    protocol: "PostgreSQL 16",
    defaultPort: "5432",
    summary: "Tuned relational database engine hosting cardano-db-sync state and operator indexes.",
    architectureRole:
      "Provides ACID-compliant persistence and fast B-tree/GIN indexing for all Dandelion SQL-backed services.",
    docsOverview:
      "Configured by Dandelion Lite for high-memory NVMe systems (128GB ECC RAM recommended for concurrent Mainnet + Preprod).",
    configNotes: [
      "Shared buffers and work_mem tuned for Cardano chain growth.",
      "Compressed backups (~250 GB Mainnet, ~9.3 GB Preprod).",
    ],
    parameters: [
      { name: "POSTGRES_DB", type: "env", description: "Database name (default: cexplorer)." },
      { name: "POSTGRES_USER", type: "env", description: "Primary database role for db-sync." },
    ],
    examples: [
      {
        title: "Verify Active Database Connections",
        language: "bash",
        description: "Inspect active Dandelion service pools connected to PostgreSQL.",
        code: `docker compose exec postgres psql -U cexplorer -c "SELECT usename, count(*) FROM pg_stat_activity GROUP BY usename;"`,
      },
    ],
  },
  {
    slug: "haproxy",
    name: "haproxy",
    category: "Routing & Registry",
    protocol: "HTTP/HTTPS Reverse Proxy",
    defaultPort: "80 / 443",
    summary: "High-performance reverse proxy routing traffic, TLS termination, and health checks across Dandelion services.",
    architectureRole:
      "Acts as the single resilient front door for a Dandelion Node Operator cluster, isolating internal containers.",
    docsOverview:
      "Monitors backend service readiness and routes subdomains (ogmios.*, koios.*, submit.*) cleanly to healthy containers.",
    configNotes: [
      "Configured via ./scripts/dandoman.sh inside Dandelion Lite.",
      "Supports Let's Encrypt TLS certificates and custom rate rules.",
    ],
    parameters: [
      { name: "DOMAIN", type: "env", description: "Operator wildcard or apex domain routed by HAProxy." },
    ],
    examples: [
      {
        title: "Validate HAProxy Routing Configuration",
        language: "bash",
        description: "Run a syntax check inside the HAProxy container before reloading.",
        code: `docker compose exec haproxy haproxy -c -f /usr/local/etc/haproxy/haproxy.cfg`,
      },
    ],
  },
  {
    slug: "manifest",
    name: "manifest",
    category: "Routing & Registry",
    protocol: "JSON / HTTP",
    defaultPort: "80",
    summary: "Machine-readable JSON manifest announcing a Dandelion Node Operator's live endpoints and network status.",
    architectureRole:
      "Allows decentralized discovery directories like dandelion.link to verify which operators serve which networks and services.",
    docsOverview:
      "Served as static/dynamic JSON detailing operator identity, active networks, and public API base URLs.",
    configNotes: [
      "Generated automatically during Dandelion Lite setup.",
      "Enables client-side failover across multiple community nodes.",
    ],
    parameters: [
      { name: "network", type: "field", description: "Supported Cardano network identifier in the manifest JSON." },
    ],
    examples: [
      {
        title: "Inspect Node Manifest JSON",
        language: "bash",
        description: "Read the service discovery manifest from a Dandelion endpoint.",
        code: `curl -s https://dandelion.link/manifest.json | jq '.'`,
      },
    ],
  },
];

export interface PblProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  theme: SubProgramTheme;
  ctaLabel: string;
  href: string;
  highlights: string[];
  summary: string;
  overviewParagraphs: string[];
  scheduleLabel: string;
  imageSrc?: string;
}

export const PBL_PROJECTS: PblProjectItem[] = [
  {
    slug: "plutus",
    title: "Plutus Project-Based Learning",
    subtitle: "Providing scaffolding for builders to create utility on Cardano.",
    theme: "plutus",
    ctaLabel: "Explore Plutus PBL",
    href: "/pbl/plutus",
    highlights: [
      "Four-month structured builder cohorts",
      "Full-stack smart contract + transaction integration",
      "Weekly office hours & Thursday live coding",
    ],
    summary:
      "Plutus Project-Based Learning picks up where theoretical introductions leave off—supporting developers to build real smart contract utility and integrate validators into complete web applications.",
    overviewParagraphs: [
      "PPBL emphasizes the full integration of on-chain validators into the modern Cardano development stack.",
      "Builders progress month by month from local environment mastery to production treasury and token-gated utilities.",
    ],
    scheduleLabel: "Wednesdays 15:30 UTC · Thursdays 14:00 UTC",
    imageSrc: "/images/site/ppbl-scaffolding.jpg",
  },
  {
    slug: "csk",
    title: "Cardano Starter Kits",
    subtitle: "Your entry point to building on Cardano.",
    theme: "csk",
    ctaLabel: "Browse Starter Kits",
    href: "/pbl/csk",
    highlights: [
      "Self-paced modular tabs with text, code, and video",
      "Covers CLI basics, native tokens, metadata, and APIs",
      "Designed for first-time Cardano developers",
    ],
    summary:
      "Cardano Starter Kits break complex blockchain workflows into focused, hands-on starter modules—each pairing concise documentation, runnable snippets, and a single focused walkthrough video per tab.",
    overviewParagraphs: [
      "Start with local node queries, mint native assets, attach structured transaction metadata, and connect to Dandelion APIs.",
    ],
    scheduleLabel: "Self-paced · Supported in Tuesday Playground",
    imageSrc: "/images/site/pbl-sketch.jpg",
  },
  {
    slug: "playground",
    title: "Gimbalabs Playground",
    subtitle: "A weekly open lab to test ideas, share demos, and learn in public.",
    theme: "teal",
    ctaLabel: "Join Playground",
    href: "/pbl/playground",
    highlights: [
      "Live builder demos every Tuesday at 16:00 UTC",
      "Peer feedback on early prototypes and architecture",
      "Open floor for developers, educators, and proposers",
    ],
    summary:
      "Join us for Gimbalabs Playground every Tuesday at 4:00 PM UTC. Bring a half-built repo, an experimental governance idea, or a curiosity—and collaborate live with fellow Cardano builders.",
    overviewParagraphs: [
      "Playground lowers the barrier between learning privately and shipping in community.",
    ],
    scheduleLabel: "Tuesdays 16:00 UTC",
    imageSrc: "/images/site/playground-zoom.jpg",
  },
  {
    slug: "andamio",
    title: "Andamio & Open PBL",
    subtitle: "Reusable project-based learning infrastructure born inside Gimbalabs.",
    theme: "teal",
    ctaLabel: "View Andamio Overview",
    href: "/pbl/andamio",
    highlights: [
      "On-chain credentialing and contributor onboarding",
      "Modular courses authored by ecosystem teams",
      "Bridges learning directly into funded project contributions",
    ],
    summary:
      "What started as Gimbalabs PBL experiments evolved into Andamio—open infrastructure helping organizations onboard contributors through verifiable project-based learning.",
    overviewParagraphs: [
      "Instead of gatekeeping contributors behind resumes, teams publish structured learning modules linked directly to real repository tasks and treasury payouts.",
      "Gimbalabs continues to steward open courses on Andamio while mentoring new communities adopting the PBL model.",
    ],
    scheduleLabel: "Continuous · app.andamio.io",
    imageSrc: "/images/site/hex-lightfield.jpg",
  },
  {
    slug: "open-spaces",
    title: "Gimbalabs Open Spaces",
    subtitle: "Participatory governance and collaborative sense-making without rigid hierarchy.",
    theme: "teal",
    ctaLabel: "Explore Open Spaces",
    href: "/pbl/open-spaces",
    highlights: [
      "Participant-driven weekly agendas",
      "Cross-pollination across Catalyst & ecosystem teams",
      "Replicable facilitation format for any community",
    ],
    summary:
      "Every Wednesday at 14:30 UTC, contributors propose topics in real time, break into working rooms, and turn shared questions into actionable experiments.",
    overviewParagraphs: [
      "Open Spaces follows the Law of Two Feet: go where you are learning or contributing most.",
      "Notes and outcomes feed back into weekly updates, Playground demos, and Season 7 working groups.",
    ],
    scheduleLabel: "Wednesdays 14:30 UTC",
    imageSrc: "/images/site/open-spaces-call.jpg",
  },
  {
    slug: "sustainability",
    title: "Sustainability & Public Goods",
    subtitle: "Turning open learning and community experiments into durable, self-sustaining work.",
    theme: "dandelion",
    ctaLabel: "Explore Sustainability Track",
    href: "/pbl/sustainability",
    highlights: [
      "From learning to building utility to sustaining the commons",
      "Connected to Season 7 Enough Sustainability Hackathon",
      "Shared tooling, bounties, and open-source documentation",
    ],
    summary:
      "Learning becomes meaningful when it creates real utility—and sustainable when communities build durable support around that work.",
    overviewParagraphs: [
      "Gimbalabs Season 7 focuses on closing the loop between technical education, useful open-source tooling, and long-term sustainability beyond one-off grants.",
      "Explore our Sustainability Hackathon interest flow and Season 7 Brand Kit initiatives to get involved.",
    ],
    scheduleLabel: "Season 7 Initiative",
    imageSrc: "/images/site/dandelion-bg.jpg",
  },
];

export interface PpblTask {
  slug: string;
  code: string;
  title: string;
  summary: string;
  duration: string;
  objectives: string[];
  deliverables: string[];
  codeExample: string;
  highlighted?: boolean;
}

export interface PpblMonth {
  slug: string;
  number: number;
  title: string;
  focus: string;
  summary: string;
  tasks: PpblTask[];
}

export const PPBL_MONTHS: PpblMonth[] = [
  {
    slug: "month-1",
    number: 1,
    title: "Month 1 · Local Stack & UTxO Mental Models",
    focus: "Environment, Cardano CLI, and eUTxO Foundations",
    summary:
      "Establish a reproducible local development environment, understand extended UTxO state transitions, and execute Preprod transactions cleanly.",
    tasks: [
      {
        slug: "local-dev-environment",
        code: "PPBL-101",
        title: "Configure Local Plutus & Nix/CLI Toolchain",
        summary: "Verify cardano-cli, wallet keys, and Preprod testnet connectivity using Dandelion or local nodes.",
        duration: "Week 1",
        objectives: [
          "Generate Preprod payment and stake verification/signing keys safely.",
          "Query protocol parameters and inspect your first funded testnet UTxO.",
          "Connect your workspace to a Dandelion Preprod endpoint.",
        ],
        deliverables: [
          "Funded Preprod address verified on explorer",
          "Reproducible shell script for UTxO queries",
        ],
        codeExample: `cardano-cli conway query utxo \\
  --address $(cat payment.addr) \\
  --testnet-magic 1`,
        highlighted: true,
      },
      {
        slug: "eutxo-anatomy",
        code: "PPBL-102",
        title: "Inspect Datums, Redeemers & Script Context",
        summary: "Trace how data flows into a validator without global mutable state.",
        duration: "Week 2",
        objectives: [
          "Differentiate inline datums from datum hashes.",
          "Construct typed JSON/CBOR redeemers for spending paths.",
        ],
        deliverables: [
          "Annotated UTxO diagram for a multi-input transaction",
          "Submitted transaction with inline JSON datum",
        ],
        codeExample: `{
  "constructor": 0,
  "fields": [
    { "bytes": "67696d62616c616273" },
    { "int": 42 }
  ]
}`,
      },
      {
        slug: "first-always-succeeds",
        code: "PPBL-103",
        title: "Lock & Unlock ADA at a Validator Address",
        summary: "Compile a minimal validator script, compute its script address, and spend locked funds with collateral.",
        duration: "Weeks 3–4",
        objectives: [
          "Derive a Bech32 script address from compiled Plutus CBOR.",
          "Supply valid collateral UTxOs and execution units when unlocking.",
        ],
        deliverables: [
          "Lock transaction hash on Preprod",
          "Unlock transaction hash consuming the script UTxO",
        ],
        codeExample: `cardano-cli conway address build \\
  --payment-script-file always-succeeds.plutus \\
  --testnet-magic 1 \\
  --out-file script.addr`,
      },
    ],
  },
  {
    slug: "month-2",
    number: 2,
    title: "Month 2 · Validators & Native Minting Policies",
    focus: "Access Control, Time Locks & Minting",
    summary:
      "Write parameterized spending validators and custom minting policies that enforce real business logic on-chain.",
    tasks: [
      {
        slug: "parameterized-faucet-validator",
        code: "PPBL-201",
        title: "Build a Parameterized Token Faucet Validator",
        summary: "Use compile-time parameters and access-token checks so only authorized contributors can claim rewards.",
        duration: "Week 5",
        objectives: [
          "Validate signer pubKeyHash or contributor access token presence.",
          "Verify continuing output remains locked with remaining balance.",
        ],
        deliverables: [
          "Parameterized validator source & compiled blueprint",
          "Successful claim transaction on Preprod",
        ],
        codeExample: `validator faucet(admin_pkh: ByteArray) {
  spend(datum: Option<FaucetDatum>, redeemer: Action, _own_ref: OutputReference, self: Transaction) {
    list.has(self.extra_signatories, admin_pkh)
  }
}`,
        highlighted: true,
      },
      {
        slug: "minting-contributor-tokens",
        code: "PPBL-202",
        title: "Mint One-Shot & Policy-Gated Contributor Tokens",
        summary: "Implement minting policies tied to UTxO consumption to guarantee unique supply invariants.",
        duration: "Weeks 6–7",
        objectives: [
          "Consume a specific OutputReference inside the minting policy.",
          "Attach CIP-25 or CIP-68 metadata cleanly.",
        ],
        deliverables: [
          "Unique Policy ID minted on Preprod",
          "Verified asset entry queried via Koios or Token Registry",
        ],
        codeExample: `cardano-cli conway transaction build \\
  --tx-in $SEED_UTXO \\
  --mint "1 $POLICY_ID.$ASSET_HEX" \\
  --mint-script-file one-shot.plutus \\
  --change-address $MY_ADDR`,
      },
      {
        slug: "time-window-constraints",
        code: "PPBL-203",
        title: "Enforce Validity Intervals & Deadlines",
        summary: "Use POSIX validity ranges so contracts behave deterministically before and after milestone deadlines.",
        duration: "Week 8",
        objectives: [
          "Convert UTC timestamps to Preprod slot numbers accurately.",
          "Test both valid and invalid-hereafter boundary failures.",
        ],
        deliverables: [
          "Time-locked escrow validator tests",
          "Refund path verification after expiry slot",
        ],
        codeExample: `interval.is_entirely_after(self.validity_range, deadline_posix)`,
      },
    ],
  },
  {
    slug: "month-3",
    number: 3,
    title: "Month 3 · Full-Stack dApp Integration",
    focus: "Wallet Connectors, Mesh/Lucid & Dandelion Queries",
    summary:
      "Bridge on-chain Plutus validators with Next.js frontends, CIP-30 browser wallets, and Dandelion query endpoints.",
    tasks: [
      {
        slug: "cip30-transaction-builder",
        code: "PPBL-301",
        title: "Connect CIP-30 Wallets to Script Transactions",
        summary: "Build, balance, sign, and submit Plutus script interactions directly from a React/Next.js frontend.",
        duration: "Weeks 9–10",
        objectives: [
          "Read browser wallet UTxOs and collateral via CIP-30.",
          "Construct datum objects and attach reference scripts in TypeScript.",
        ],
        deliverables: [
          "Working Next.js dApp component interacting with Preprod",
          "Clean error handling for missing collateral or failed evaluation",
        ],
        codeExample: `const tx = await lucid
  .newTx()
  .collectFrom([scriptUtxo], Data.to(redeemer))
  .attach.SpendingValidator(validator)
  .complete();`,
        highlighted: true,
      },
      {
        slug: "dandelion-frontend-queries",
        code: "PPBL-302",
        title: "Index Contract State via Koios & GraphQL",
        summary: "Fetch active script UTxOs and decode inline datums in real time using Dandelion endpoints.",
        duration: "Week 11",
        objectives: [
          "Query address_utxos with _extended=true from Koios.",
          "Decode Plutus datum JSON into typed UI state.",
        ],
        deliverables: [
          "Live contract dashboard reading Preprod UTxOs",
          "Fallback handling across multiple Dandelion operators",
        ],
        codeExample: `const res = await fetch("https://preprod.koios.rest/api/v1/address_utxos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ _addresses: [scriptAddress], _extended: true }),
});`,
      },
      {
        slug: "reference-inputs-and-scripts",
        code: "PPBL-303",
        title: "Optimize Fees with Reference Scripts (CIP-33)",
        summary: "Deploy validator scripts once on-chain and reference them across hundreds of subsequent transactions.",
        duration: "Week 12",
        objectives: [
          "Publish a script UTxO to a dedicated reference address.",
          "Spend script UTxOs using --spending-tx-in-reference without re-uploading bytes.",
        ],
        deliverables: [
          "Fee comparison benchmark before and after CIP-33",
          "Deployed reference script UTxO on Preprod",
        ],
        codeExample: `cardano-cli conway transaction build \\
  --tx-in $SCRIPT_UTXO \\
  --spending-tx-in-reference $REF_UTXO \\
  --spending-plutus-script-v3`,
      },
    ],
  },
  {
    slug: "month-4",
    number: 4,
    title: "Month 4 · Production Utility & Treasury Stewardship",
    focus: "Auditable Patterns, Open Bounties & Mainnet Readiness",
    summary:
      "Ship a real utility module with peers, test adversarial double-satisfaction edge cases, and present at Gimbalabs Playground.",
    tasks: [
      {
        slug: "double-satisfaction-audit",
        code: "PPBL-401",
        title: "Prevent Double-Satisfaction & Datum Hijacking",
        summary: "Audit multi-UTxO spending transactions and enforce unique output tagging in validator logic.",
        duration: "Weeks 13–14",
        objectives: [
          "Write property/unit tests reproducing double-satisfaction attacks.",
          "Bind each consumed script input to a tagged output reference.",
        ],
        deliverables: [
          "Security test suite passing in CI",
          "Peer code review notes shared in Thursday Live Coding",
        ],
        codeExample: `expect Some(output) = list.find(self.outputs, fn(o) {
  o.datum == InlineDatum(own_ref)
})`,
      },
      {
        slug: "treasury-bounty-module",
        code: "PPBL-402",
        title: "Contribute to an Open Treasury / Bounty Contract",
        summary: "Collaborate with an active Gimbalabs or ecosystem partner team on an open-source bounty flow.",
        duration: "Week 15",
        objectives: [
          "Submit a PR integrating escrow locking, commit, and distribution paths.",
          "Document deployment steps for other community forks.",
        ],
        deliverables: [
          "Merged PR or documented module repository",
          "End-to-end Preprod walkthrough",
        ],
        codeExample: `# Run full integration suite against local Preprod node
npm run test:contracts && npm run typecheck`,
      },
      {
        slug: "playground-capstone-demo",
        code: "PPBL-403",
        title: "Present Your Utility at Gimbalabs Playground",
        summary: "Demo working software to the community, gather live feedback, and publish reusable documentation.",
        duration: "Week 16",
        objectives: [
          "Deliver a 10-minute working demo at Tuesday Playground (16:00 UTC).",
          "Publish a concise Starter Kit or README so others can reproduce your work.",
        ],
        deliverables: [
          "Recorded Playground demo session",
          "Public repository with MIT/Apache-2.0 license",
        ],
        codeExample: `git tag v1.0.0-ppbl-capstone && git push origin --tags`,
      },
    ],
  },
];

export interface PpblIntention {
  key: "A" | "B" | "C" | "D";
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  outcomeLinkLabel: string;
  outcomeHref: string;
}

export const PPBL_INTENTIONS: PpblIntention[] = [
  {
    key: "A",
    label: "Scaffold Real Utility",
    headline: "Move beyond toy examples to working Cardano utility.",
    summary:
      "PPBL picks up where introductory courses stop—giving builders structured scaffolding to design validators that solve real coordination, treasury, and verification problems.",
    bullets: [
      "Grounded in real eUTxO state transitions and CIP standards",
      "Built around reusable open-source blueprints",
      "Reviewed alongside experienced Cardano engineers",
    ],
    outcomeLinkLabel: "View Month 1 Foundations",
    outcomeHref: "/pbl/plutus/month-1",
  },
  {
    key: "B",
    label: "Integrate Full Stack",
    headline: "Connect Plutus validators to wallets, APIs, and interfaces.",
    summary:
      "Smart contracts only create value when users can interact with them cleanly. PPBL treats off-chain transaction building, Dandelion queries, and frontend UX as first-class skills.",
    bullets: [
      "CIP-30 browser wallet signing with Lucid and Mesh",
      "Decentralized chain queries via Dandelion Koios and GraphQL",
      "Reference scripts and datum decoding in TypeScript",
    ],
    outcomeLinkLabel: "Explore Full-Stack Month 3",
    outcomeHref: "/pbl/plutus/month-3",
  },
  {
    key: "C",
    label: "Build in Public Together",
    headline: "Learn faster through weekly office hours and live coding.",
    summary:
      "Nobody ships alone. Regular Wednesday office hours and Thursday live coding sessions turn individual blockers into shared breakthroughs.",
    bullets: [
      "Wednesdays 15:30 UTC: PPBL Office Hours",
      "Thursdays 14:00 UTC: Live Coding Sessions",
      "Tuesdays 16:00 UTC: Gimbalabs Playground demos",
    ],
    outcomeLinkLabel: "See Community Calendar",
    outcomeHref: "/calendar",
  },
  {
    key: "D",
    label: "Connect Builders & Startups",
    headline: "Bridge trained Plutus developers directly into ecosystem teams.",
    summary:
      "Cardano startups sponsor PPBL developers and collaborate on open bounties—creating a transparent pathway from fellowship learning to paid production work.",
    bullets: [
      "Four-month fellowships for aspiring builders",
      "Startup-sponsored contributor tracks",
      "Direct consulting and talent matching via Gimbalabs",
    ],
    outcomeLinkLabel: "Sponsor or Hire Builders",
    outcomeHref: "/consulting",
  },
];

export interface StarterKitTab {
  id: string;
  label: string;
  title: string;
  videoTitle?: string;
  videoUrl?: string;
  videoDuration?: string;
  markdownSections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    code?: string;
  }[];
}

export interface StarterKit {
  id: string;
  code: string;
  title: string;
  level: "Entry" | "Intermediate";
  summary: string;
  estimatedTime: string;
  tabs: StarterKitTab[];
}

export const STARTER_KITS: StarterKit[] = [
  {
    id: "csk-001",
    code: "CSK-001",
    title: "Cardano Node, Keys & First Preprod Transaction",
    level: "Entry",
    summary:
      "Your first hands-on entry point: generate testnet keys, request tADA, query UTxOs, and build a balanced transaction from scratch.",
    estimatedTime: "45 min",
    tabs: [
      {
        id: "overview",
        label: "1. Setup & Keys",
        title: "Generate Payment Keys & Build Your Preprod Address",
        videoTitle: "CSK-001 Walkthrough: Keys, Addresses & Testnet Faucet",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "11:20",
        markdownSections: [
          {
            heading: "Why start with raw keys and UTxOs?",
            paragraphs: [
              "Before touching smart contracts, understanding how Cardano addresses map to verification keys and UTxO inputs demystifies everything that wallets do behind the scenes.",
            ],
            bullets: [
              "Keep signing keys (.skey) strictly offline or in gitignored local folders.",
              "Verify Preprod magic (--testnet-magic 1) on every CLI command.",
            ],
            code: `cardano-cli address key-gen \\
  --verification-key-file payment.vkey \\
  --signing-key-file payment.skey

cardano-cli address build \\
  --payment-verification-key-file payment.vkey \\
  --testnet-magic 1 \\
  --out-file payment.addr`,
          },
        ],
      },
      {
        id: "query-utxos",
        label: "2. Query UTxOs",
        title: "Inspect Unspent Outputs on Preprod",
        videoTitle: "Understanding UTxO Balances & Lovelace",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "08:45",
        markdownSections: [
          {
            heading: "Reading the UTxO table",
            paragraphs: [
              "Every Cardano balance is simply the sum of unspent transaction outputs controlled by your address. Each output has a unique TxHash#TxIx identifier.",
            ],
            code: `cardano-cli conway query utxo \\
  --address $(cat payment.addr) \\
  --testnet-magic 1`,
          },
        ],
      },
      {
        id: "send-tx",
        label: "3. Build & Submit",
        title: "Build, Sign, and Submit Your First Transaction",
        markdownSections: [
          {
            heading: "Transaction lifecycle",
            paragraphs: [
              "With Conway era transaction build, the CLI automatically calculates exact fees and returns remaining Lovelace to your change address.",
            ],
            code: `cardano-cli conway transaction build \\
  --tx-in $TX_IN \\
  --tx-out "$RECIPIENT+5000000" \\
  --change-address $(cat payment.addr) \\
  --testnet-magic 1 \\
  --out-file tx.raw

cardano-cli conway transaction sign \\
  --tx-body-file tx.raw \\
  --signing-key-file payment.skey \\
  --testnet-magic 1 \\
  --out-file tx.signed`,
          },
        ],
      },
    ],
  },
  {
    id: "csk-002",
    code: "CSK-002",
    title: "Minting Native Tokens on Cardano",
    level: "Entry",
    summary:
      "Create native multi-assets directly on the ledger—no ERC-20 smart contract wrapper required.",
    estimatedTime: "50 min",
    tabs: [
      {
        id: "policy",
        label: "1. Minting Policy",
        title: "Define a Native Script Minting Policy",
        videoTitle: "CSK-002: Native Assets vs Smart Contract Tokens",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "14:10",
        markdownSections: [
          {
            heading: "Native asset architecture",
            paragraphs: [
              "Cardano treats user-defined tokens natively alongside ADA. A minting policy script defines who can mint or burn tokens under a unique Policy ID.",
            ],
            code: `{
  "type": "all",
  "scripts": [
    { "type": "sig", "keyHash": "<YOUR_KEY_HASH>" },
    { "type": "before", "slot": 95000000 }
  ]
}`,
          },
        ],
      },
      {
        id: "mint-tx",
        label: "2. Mint & Metadata",
        title: "Mint Supply and Attach CIP-25 Metadata",
        markdownSections: [
          {
            heading: "Hex-encoding asset names",
            paragraphs: [
              "Always hex-encode asset names in modern Cardano CLI versions and attach min-ADA alongside newly minted tokens.",
            ],
            code: `ASSET_HEX=$(echo -n "GimbalBuilderToken" | xxd -p -c 256)
cardano-cli conway transaction build \\
  --tx-in $TX_IN \\
  --tx-out "$(cat payment.addr)+1500000+1000 $POLICY_ID.$ASSET_HEX" \\
  --mint "1000 $POLICY_ID.$ASSET_HEX" \\
  --mint-script-file policy.script \\
  --change-address $(cat payment.addr) \\
  --testnet-magic 1 \\
  --out-file mint.raw`,
          },
        ],
      },
    ],
  },
  {
    id: "csk-003",
    code: "CSK-003",
    title: "Transaction Metadata & Verifiable Records",
    level: "Entry",
    summary:
      "Attach structured JSON metadata to Cardano transactions for lightweight attestations, receipts, and community logs.",
    estimatedTime: "35 min",
    tabs: [
      {
        id: "schema",
        label: "1. Metadata Labels",
        title: "Structure CIP-20 / Custom Metadata JSON",
        videoTitle: "CSK-003: Using Transaction Metadata for Community Proofs",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "09:50",
        markdownSections: [
          {
            heading: "Choosing a numeric metadata label",
            paragraphs: [
              "Transaction metadata uses top-level integer keys (for example 674 for CIP-20 messages or custom project keys) with 64-byte string chunks.",
            ],
            code: `{
  "674": {
    "msg": ["Gimbalabs Starter Kit verification", "Season 7"]
  }
}`,
          },
        ],
      },
      {
        id: "query",
        label: "2. Query via Koios",
        title: "Read Metadata Back via Dandelion APIs",
        markdownSections: [
          {
            heading: "Verifying published records",
            paragraphs: [
              "Once confirmed on-chain, any application can read your transaction metadata without running a local node.",
            ],
            code: `curl -s -X POST https://preprod.koios.rest/api/v1/tx_metadata \\
  -H "Content-Type: application/json" \\
  -d '{"_tx_hashes":["<YOUR_TX_HASH>"]}'`,
          },
        ],
      },
    ],
  },
  {
    id: "csk-004",
    code: "CSK-004",
    title: "Building Transactions in TypeScript (Lucid & Mesh)",
    level: "Intermediate",
    summary:
      "Move from shell commands to browser-ready TypeScript transaction builders paired with CIP-30 wallets.",
    estimatedTime: "60 min",
    tabs: [
      {
        id: "wallet",
        label: "1. Connect Wallet",
        title: "Connect a CIP-30 Browser Wallet",
        videoTitle: "CSK-004: Browser Wallet Integration & Transaction Flows",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "16:30",
        markdownSections: [
          {
            heading: "Browser provider setup",
            paragraphs: [
              "Use standard CIP-30 wallet APIs (Eternl, Lace, Vespr) paired with a Dandelion Blockfrost or Koios provider.",
            ],
            code: `const api = await window.cardano.eternl.enable();
lucid.selectWallet.fromAPI(api);`,
          },
        ],
      },
      {
        id: "submit",
        label: "2. Sign & Submit",
        title: "Assemble, Sign & Confirm",
        markdownSections: [
          {
            heading: "Handling user signatures cleanly",
            paragraphs: [
              "Always surface transaction fee previews before prompting the wallet signature popup and handle user-cancelled states gracefully.",
            ],
            code: `const tx = await lucid.newTx()
  .pay.ToAddress(recipient, { lovelace: 5_000_000n })
  .complete();
const signed = await tx.sign.withWallet().complete();
const txHash = await signed.submit();`,
          },
        ],
      },
    ],
  },
  {
    id: "csk-005",
    code: "CSK-005",
    title: "Querying Cardano with Dandelion APIs",
    level: "Entry",
    summary:
      "Replace brittle manual scraping with Koios REST, GraphQL, PostgREST, and Ogmios WebSocket queries.",
    estimatedTime: "40 min",
    tabs: [
      {
        id: "compare",
        label: "1. Choose an API",
        title: "Match Your Query Pattern to the Right Dandelion Service",
        videoTitle: "CSK-005: Navigating Dandelion Distributed Endpoints",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "12:05",
        markdownSections: [
          {
            heading: "Choosing the right layer",
            paragraphs: [
              "Use Ogmios for live node state and script evaluation, Koios or Blockfrost for address/asset endpoints, and GraphQL or PostgREST for relational analytics.",
            ],
            bullets: [
              "Ogmios: real-time chain sync and protocol parameters",
              "Koios: standardized REST views with OpenAPI schema",
              "GraphQL: flexible nested fields in a single request",
            ],
          },
        ],
      },
      {
        id: "run",
        label: "2. Live Queries",
        title: "Run Your First Queries Against Preprod",
        markdownSections: [
          {
            heading: "Testing endpoint availability",
            paragraphs: [
              "Run health and tip checks before wiring an endpoint into your application environment variables.",
            ],
            code: `curl -s https://preprod.koios.rest/api/v1/tip | jq '.[0].block_no'`,
          },
        ],
      },
    ],
  },
  {
    id: "csk-006",
    code: "CSK-006",
    title: "Your First Plutus / Aiken Validator",
    level: "Intermediate",
    summary:
      "Bridge Starter Kits into Plutus PBL by writing, compiling, and testing a simple datum-matching validator.",
    estimatedTime: "75 min",
    tabs: [
      {
        id: "logic",
        label: "1. Validator Logic",
        title: "Write a Hash-Locked Secret Validator",
        videoTitle: "CSK-006: From Starter Kits into Plutus PBL",
        videoUrl: "https://www.youtube.com/c/gimbalabs",
        videoDuration: "18:40",
        markdownSections: [
          {
            heading: "Thinking in validation predicates",
            paragraphs: [
              "Validators do not transfer funds themselves; they return true or false to approve whether an existing UTxO may be spent in the proposed transaction.",
            ],
            code: `validator secret_lock {
  spend(datum: Option<ByteArray>, redeemer: ByteArray, _ref: OutputReference, _tx: Transaction) {
    when datum is {
      Some(expected_hash) -> blake2b_256(redeemer) == expected_hash
      None -> False
    }
  }
}`,
          },
        ],
      },
      {
        id: "next",
        label: "2. Next Steps (PPBL)",
        title: "Continue into Plutus Project-Based Learning",
        markdownSections: [
          {
            heading: "Graduate from Starter Kits to PPBL",
            paragraphs: [
              "Once you lock and spend from your first validator, join Wednesday PPBL Office Hours or dive into Month 1 of Plutus Project-Based Learning.",
            ],
          },
        ],
      },
    ],
  },
];

export interface WeeklyUpdateItem {
  number: number;
  title: string;
  date: string;
  youtubeEmbedId: string;
  watchUrl: string;
  summary: string;
  topics: string[];
}

export const WEEKLY_UPDATES: WeeklyUpdateItem[] = [
  {
    number: 142,
    title: "Season 7 Architecture, Brand Kit & Dandelion Lite Coordination",
    date: "Season 7 · Latest Update",
    youtubeEmbedId: "",
    watchUrl: "https://www.youtube.com/c/gimbalabs",
    summary:
      "Recap of Season 7 working groups: unifying the Gimbalabs Brand Kit & Design System, preparing the Enough Sustainability Hackathon interest flow, and expanding Dandelion Lite operator docs.",
    topics: ["Season 7 Roadmap", "Brand Kit", "Dandelion Lite", "Open Spaces"],
  },
  {
    number: 141,
    title: "Piece of Pie Yearbook & Open Source Bounty Workflows",
    date: "Season 7 · Archive",
    youtubeEmbedId: "",
    watchUrl: "https://www.youtube.com/c/gimbalabs",
    summary:
      "Highlighting builders from the Piece of Pie Hackathon, documenting reusable PBL tasks, and connecting new contributors to Cardano tooling repositories.",
    topics: ["Piece of Pie", "Cardano Bounties", "Contributor Onboarding"],
  },
  {
    number: 140,
    title: "From Learning to Building Useful Public Infrastructure",
    date: "Season 7 · Archive",
    youtubeEmbedId: "",
    watchUrl: "https://www.youtube.com/c/gimbalabs",
    summary:
      "Exploring how Gimbalabs bridges entry-level Cardano Starter Kits, four-month PPBL fellowships, and sustainable community-run infrastructure.",
    topics: ["Project-Based Learning", "PPBL", "Sustainability"],
  },
];

export interface TeamMember {
  name: string;
  handle: string;
  role: string;
  bio: string;
  initials: string;
  links: { label: string; href: string }[];
}

export const TEAM_STEWARDS: TeamMember[] = [
  {
    name: "James Dunseith",
    handle: "@jamesdunseith",
    role: "Co-Founder · PBL & Andamio Architect",
    bio: "Educator and Cardano builder designing project-based learning pathways, Plutus PBL curricula, and collaborative Open Spaces.",
    initials: "JD",
    links: [
      { label: "GitHub", href: "https://github.com/gimbalabs" },
      { label: "X", href: "https://x.com/gimbalabs" },
    ],
  },
  {
    name: "Roberto Mayen-Hess",
    handle: "@rcmorano",
    role: "Co-Founder · Dandelion Infrastructure Lead",
    bio: "Systems architect behind Dandelion APIs and Dandelion Lite, advancing decentralized node operations across Cardano.",
    initials: "RM",
    links: [
      { label: "Dandelion", href: "/dandelion" },
      { label: "GitHub", href: "https://github.com/GameChangerFinance/dandelion-lite" },
    ],
  },
  {
    name: "Juliane Montag",
    handle: "@julianemontag",
    role: "Co-Founder · Community & Governance Steward",
    bio: "Facilitates participatory governance, cross-ecosystem collaboration, and sustainable community commons.",
    initials: "JM",
    links: [
      { label: "Open Spaces", href: "/pbl/open-spaces" },
      { label: "Discord", href: "https://discord.gg/BvwrpTCcre" },
    ],
  },
  {
    name: "Newman Lanier",
    handle: "@Newman5",
    role: "Season 7 Brand & Community Steward",
    bio: "Co-stewards Gimbalabs visual communications, Open Spaces facilitation, and public documentation initiatives.",
    initials: "NL",
    links: [
      { label: "Brand Kit", href: "/brand-kit" },
      { label: "Discord", href: "https://discord.gg/cnWjbz3u2r" },
    ],
  },
  {
    name: "Jethro Adebisi",
    handle: "@adebisijethro",
    role: "Season 7 Brand Kit & Design Systems Lead",
    bio: "Steward of the Gimbalabs Public Brand Kit, accessible UI architecture, and web platform redesign.",
    initials: "JA",
    links: [
      { label: "Brand Kit", href: "/brand-kit" },
      { label: "GitHub", href: "https://github.com/adebisijethro" },
    ],
  },
  {
    name: "Gimbalabs Community",
    handle: "#builders",
    role: "DNOs, PPBL Fellows & Contributors",
    bio: "Dozens of active educators, node operators, and open-source maintainers building together every week.",
    initials: "GL",
    links: [
      { label: "Participate", href: "/participate" },
      { label: "Calendar", href: "/calendar" },
    ],
  },
];
