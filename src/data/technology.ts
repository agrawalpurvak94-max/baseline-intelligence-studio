// Technology ecosystems Baseline AI engineers on.
//
// POSITIONING RULE (do not relax): these are ecosystems and engineering capabilities, not
// partnerships. No entry here may carry "Partner", "Certified", "Solutions Partner", "Reseller"
// or "Strategic Alliance" wording, and no badge implying endorsement may be rendered, unless a
// formal relationship has been independently established and authorised for publication.
// Logos identify the ecosystem only. See TRADEMARK_NOTICE below.

export type Platform = {
  /** Key into logoMarks (src/data/logo-marks.ts) — omit where no logo is displayed. */
  logo?: string;
  name: string;
  /** What we engineer on this platform. Capability statements, not delivery claims. */
  blurb: string;
};

export type TechGroup = {
  slug: string;
  name: string;
  lead: string;
  platforms: Platform[];
};

/** The eight marks shown as logos on the homepage strip and the /technology page. */
export const featuredLogos = [
  "aws",
  "azure",
  "google-cloud",
  "sap",
  "snowflake",
  "databricks",
  "openai",
  "anthropic",
] as const;

export const techGroups: TechGroup[] = [
  {
    slug: "cloud-infrastructure",
    name: "Cloud Infrastructure",
    lead: "We architect and deploy on the cloud a customer already runs, or the one their requirements point to — not the one we happen to prefer.",
    platforms: [
      {
        logo: "aws",
        name: "Amazon Web Services",
        blurb:
          "Cloud infrastructure, cloud-native applications, data engineering workloads, AI deployment and infrastructure automation.",
      },
      {
        logo: "azure",
        name: "Microsoft Azure",
        blurb:
          "Enterprise cloud architecture, data platforms, analytics, AI applications and application modernisation across the Microsoft stack.",
      },
      {
        logo: "google-cloud",
        name: "Google Cloud",
        blurb:
          "Cloud infrastructure, data engineering, AI/ML workloads, GPU-backed model serving and scalable application deployment.",
      },
    ],
  },
  {
    slug: "enterprise-data-platforms",
    name: "Enterprise Data Platforms",
    lead: "The platform layer where enterprise data is modelled, governed and made reportable — including the SAP estate most manufacturers already run on.",
    platforms: [
      {
        logo: "sap",
        name: "SAP",
        blurb:
          "Enterprise data extraction and integration, SAP ECC and S/4HANA data engineering, SAP Datasphere, and manufacturing analytics built on SAP output. Our delivered SAP work is export- and extract-driven rather than live OData/RFC posting.",
      },
      {
        logo: "snowflake",
        name: "Snowflake",
        blurb:
          "Enterprise data warehousing, governed data platforms, data engineering and analytics models. Offered as an architecture we design and extend to, not as delivered customer experience.",
      },
      {
        logo: "databricks",
        name: "Databricks",
        blurb:
          "Lakehouse architecture, large-scale data processing, machine learning and forecasting workloads. Offered as an architecture we design and extend to, not as delivered customer experience.",
      },
      {
        name: "Microsoft Fabric · PostgreSQL · SQL Server",
        blurb:
          "The governed relational and lakehouse layer underneath our delivered calculation engines — layered schemas, versioned migrations and reconciled outputs. Delivered experience here is SQL Server and PostgreSQL.",
      },
    ],
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    lead: "Model choice is an engineering decision — made per workload against accuracy, latency, cost, data residency and whether the output is allowed to act without a human.",
    platforms: [
      {
        logo: "openai",
        name: "OpenAI",
        blurb:
          "LLM-powered applications, AI agents, document intelligence, retrieval-augmented generation and intelligent enterprise workflows.",
      },
      {
        logo: "anthropic",
        name: "Anthropic",
        blurb:
          "Claude-powered applications, AI agents, enterprise automation, document analysis and software engineering workflows.",
      },
      {
        name: "Open and regional models",
        blurb:
          "Self-hosted and regionally-hosted models where data residency or cost rules out an API — including GPU-served speech recognition for Indic and code-mixed languages.",
      },
    ],
  },
  {
    slug: "engineering-automation",
    name: "Engineering & Automation",
    lead: "The runtime and orchestration layer that makes any of the above survive contact with production.",
    platforms: [
      {
        name: "Python · Docker · Kubernetes · Terraform",
        blurb:
          "Application and pipeline engineering, containerisation, infrastructure as code and deployment automation.",
      },
      {
        name: "n8n · Redis",
        blurb:
          "Workflow orchestration, file and event intake, queueing and caching for pipelines that must run the same way every time.",
      },
      {
        name: "Power BI · Tableau · semantic models",
        blurb:
          "Governed reporting layers and enterprise semantic models built on top of a reconciled data foundation, not on top of a spreadsheet.",
      },
    ],
  },
];

/** Deployment targets we support. Reinforces the cloud-agnostic position. */
export const deploymentTargets = [
  "Amazon Web Services",
  "Microsoft Azure",
  "Google Cloud",
  "Customer-owned cloud accounts",
  "On-premises infrastructure",
  "Hybrid environments",
];

export const TRADEMARK_NOTICE =
  "All product and company names and logos are trademarks of their respective owners. Their inclusion identifies technology ecosystems relevant to our engineering capabilities and does not imply formal partnership, certification, sponsorship or endorsement.";

export const ECOSYSTEM_POSITION =
  "We select the right technology based on your architecture, business requirements, existing investments and deployment preferences.";
