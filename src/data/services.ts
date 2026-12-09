// The Services architecture behind the primary nav mega menu.
//
// Two columns, four services each. Every entry renders a real page at /services/<slug> —
// no entry exists purely to populate the menu.
//
// CONTENT RULE: these describe engineering capability and approach. They must not assert
// customer outcomes, delivery volumes, partner status or performance figures. Anything
// customer-specific belongs in src/data/case-studies.ts, where its evidence is tracked.

export type Service = {
  slug: string;
  /** "a" = Cloud & Platform Engineering, "b" = Data, AI & Software Engineering */
  column: "a" | "b";
  name: string;
  /** One line, mega menu only. Keep under ~95 characters so the two columns stay balanced. */
  menuBlurb: string;
  /** 24x24 stroke icon path, drawn with currentColor at strokeWidth 1.5. */
  icon: string;
  tagline: string;
  lead: string;
  problem: string;
  approach: { step: string; detail: string }[];
  capabilities: string[];
  technologies: string[];
  outcomes: string[];
  relatedSolutions?: string[];
  relatedWork?: string[];
  seoTitle: string;
  seoDescription: string;
};

export const SERVICE_COLUMNS = {
  a: {
    name: "Cloud & Platform Engineering",
    blurb: "Architecture, migration and the infrastructure underneath it.",
  },
  b: {
    name: "Data, AI & Software Engineering",
    blurb: "The data foundation, the intelligence on top, and the software around it.",
  },
} as const;

export const services: Service[] = [
  // ───────────────────────── Column A — Cloud & Platform Engineering
  {
    slug: "cloud-consulting-architecture",
    column: "a",
    name: "Cloud Consulting & Architecture",
    menuBlurb: "Cloud strategy, platform selection, technical advisory and cost optimisation.",
    icon: "M4 17h12a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.6-1.4A3.2 3.2 0 0 0 4 17Z M12 20v-3M8 20v-2M16 20v-2",
    tagline: "The architecture decision comes before the platform commitment — not after it.",
    lead: "Most cloud regret is an architecture problem wearing a billing problem's clothes. We assess what you run today, what it costs, and what your workloads actually require, then specify the target architecture and the order of operations to reach it.",
    problem:
      "Platform selection usually happens under commercial pressure — a licence renewal, a vendor's roadmap, an internal mandate — and the architecture is reverse-engineered to fit it afterwards. The result is a stack nobody chose on technical grounds: workloads in the wrong service tier, data egress nobody modelled, and a migration path that only works if the next three assumptions hold.",
    approach: [
      {
        step: "Assess",
        detail:
          "Current estate, workload profiles, data gravity, integration surface and run-rate cost — documented, not estimated from a questionnaire.",
      },
      {
        step: "Constrain",
        detail:
          "Data residency, compliance obligations, existing licence investment and in-house skills are written down as constraints before any platform is named.",
      },
      {
        step: "Specify",
        detail:
          "A target architecture with the reasoning for each component, and the trade-offs we rejected, so the decision survives a change of personnel.",
      },
      {
        step: "Sequence",
        detail:
          "A migration and build order that keeps the business running — what moves first, what must move together, what stays where it is.",
      },
      {
        step: "Model cost",
        detail:
          "Run-rate cost against the target architecture, including the line items that usually surface after go-live: egress, storage tiering, idle compute, licence coupling.",
      },
    ],
    capabilities: [
      "Cloud strategy and platform selection",
      "Target-state infrastructure architecture",
      "Workload placement and service-tier design",
      "Cloud cost modelling and optimisation",
      "Technical due diligence and advisory",
      "Architecture review of an existing estate",
    ],
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "On-premises and hybrid",
      "Terraform",
      "Kubernetes",
    ],
    outcomes: [
      "A target architecture with the reasoning on record, not just a diagram",
      "Platform choice defensible on technical grounds to an incoming CTO",
      "Run-rate cost understood before commitment, not discovered after",
    ],
    relatedSolutions: ["enterprise-ai-architecture", "enterprise-ai-deployment"],
    seoTitle:
      "Cloud Consulting & Architecture — Cloud Strategy and Platform Selection | Baseline AI",
    seoDescription:
      "Cloud strategy, infrastructure architecture, platform selection, technical advisory and cloud cost optimisation — cloud-agnostic, engineering-led, with the reasoning on record.",
  },
  {
    slug: "cloud-migration-deployment",
    column: "a",
    name: "Cloud Migration & Deployment",
    menuBlurb: "Enterprise migration, workload deployment and cloud-native implementation.",
    icon: "M12 16V4m0 0L8 8m4-4 4 4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
    tagline: "Migration is a sequencing problem. The hard part is what runs during the move.",
    lead: "We move enterprise workloads without asking the business to stop. That means running old and new in parallel until the new output is trusted, reconciling the two, and keeping a rollback path open until the cutover is genuinely behind you.",
    problem:
      "A migration that is technically correct can still fail commercially, because the business cannot verify the new system while the old one is switched off. Without a parallel-run and reconciliation step, cutover becomes an act of faith — and the first disputed number sends everyone back to the spreadsheet they were supposed to retire.",
    approach: [
      {
        step: "Inventory",
        detail:
          "Workloads, dependencies, integration points and the data each one actually needs — including the undocumented ones.",
      },
      {
        step: "Plan the cutover",
        detail:
          "Migration waves, the parallel-run window, the reconciliation checks, and the rollback trigger for each wave.",
      },
      {
        step: "Build the target",
        detail: "Infrastructure as code, so the environment can be rebuilt rather than remembered.",
      },
      {
        step: "Run in parallel",
        detail:
          "Old and new produce the same period's output; differences are reconciled and explained, not averaged away.",
      },
      {
        step: "Cut over",
        detail: "Only once the reconciliation is clean and the owner of the output agrees it is.",
      },
      {
        step: "Decommission",
        detail: "The old path is retired deliberately, after the new one has carried a full cycle.",
      },
    ],
    capabilities: [
      "Enterprise workload migration",
      "Cloud-native implementation and re-platforming",
      "Parallel-run and reconciliation-gated cutover",
      "Infrastructure modernisation",
      "Environment provisioning as code",
      "Legacy decommissioning",
    ],
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Terraform",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "SQL Server",
    ],
    outcomes: [
      "Cutover gated on reconciled output rather than a go-live date",
      "A rollback path that stays open until the new system has carried a full cycle",
      "Environments rebuildable from code, not from institutional memory",
    ],
    relatedSolutions: ["legacy-application-modernisation", "enterprise-ai-deployment"],
    relatedWork: ["legacy-erp-process-modernisation"],
    seoTitle: "Cloud Migration & Deployment — Enterprise Cloud Migration Services | Baseline AI",
    seoDescription:
      "Enterprise cloud migration, workload deployment, cloud-native implementation and infrastructure modernisation — with parallel-run reconciliation before cutover.",
  },
  {
    slug: "data-platform-modernisation",
    column: "a",
    name: "Data Platform Modernisation",
    menuBlurb: "Modernising enterprise databases, warehouses, lakes and analytics platforms.",
    icon: "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    tagline: "A modern platform that nobody trusts is a more expensive version of the old one.",
    lead: "We modernise the layer your reporting depends on — schema, lineage, migrations and reconciliation — so the output can be defended line by line. The platform is chosen second; the governance model is designed first.",
    problem:
      "Warehouse modernisation usually ships a new technology and keeps the old failure mode: calculations nobody can trace, loads that silently half-complete, and a reporting layer whose numbers are argued about every month. Moving that to a lakehouse makes it faster, not trustworthy.",
    approach: [
      {
        step: "Model the layers",
        detail:
          "A layered schema with explicit control, reference, staging, core, reporting and calculation separation — so every object has one job.",
      },
      {
        step: "Version the structure",
        detail:
          "Schema changes ship as versioned migrations, applied the same way in every environment.",
      },
      {
        step: "Rebuild the rules",
        detail:
          "Calculation logic is extracted from spreadsheets and legacy jobs rule by rule, each one logged and confirmable, not reverse-engineered in bulk.",
      },
      {
        step: "Reconcile independently",
        detail:
          "An independent calculation path recomputes the same result; the two are diffed on every run, not audited once a year.",
      },
      {
        step: "Govern the lineage",
        detail:
          "Run identifiers, hash-verified inputs and retention rules, so any figure traces back to the load that produced it.",
      },
      {
        step: "Expose reporting",
        detail:
          "A governed semantic layer on top — Power BI, Tableau or the customer's existing tool.",
      },
    ],
    capabilities: [
      "Layered warehouse and lakehouse schema design",
      "Versioned schema migrations",
      "Business-rule extraction from legacy spreadsheets and jobs",
      "Independent reconciliation and data-quality controls",
      "Lineage, run identity and governed retention",
      "Semantic models and governed reporting layers",
    ],
    technologies: [
      "SQL Server",
      "PostgreSQL",
      "Microsoft Fabric",
      "Snowflake",
      "Databricks",
      "Power BI",
      "Tableau",
      "Python",
    ],
    outcomes: [
      "Every reported figure traceable to a named rule and a specific load",
      "Structural change that ships as a migration rather than a manual edit",
      "An independent check on the numbers before anyone reports on them",
    ],
    relatedSolutions: ["enterprise-data-engineering", "manufacturing-operations-visibility"],
    relatedWork: [
      "enterprise-data-quality-reconciliation-engine",
      "spreadsheet-to-intelligent-business-applications",
    ],
    seoTitle: "Data Platform Modernisation — Enterprise Data Warehouse & Lakehouse | Baseline AI",
    seoDescription:
      "Modernisation of enterprise databases, data warehouses, data lakes and analytics platforms — layered schemas, versioned migrations and independent reconciliation.",
  },
  {
    slug: "infrastructure-devops-engineering",
    column: "a",
    name: "Infrastructure & DevOps Engineering",
    menuBlurb: "Docker, Kubernetes, Terraform, CI/CD, automation and deployment engineering.",
    icon: "M12 4.5 19 8v8l-7 3.5L5 16V8l7-3.5Zm0 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
    tagline:
      "If the environment cannot be rebuilt from a repository, it is not infrastructure. It is an artefact.",
    lead: "We build the delivery and runtime layer that lets a system be deployed, observed and recovered without the person who built it. Containerisation, infrastructure as code, pipelines, monitoring and the operational runbook that goes with them.",
    problem:
      "Plenty of good systems are effectively unmaintainable: deployed by hand, configured from memory, observable only when someone notices the output is wrong. The engineering is sound and the operations are a single point of failure.",
    approach: [
      {
        step: "Containerise",
        detail:
          "Services packaged so they run identically on a laptop, a GPU instance and a production host.",
      },
      {
        step: "Codify",
        detail:
          "Infrastructure declared as code and versioned, so environments are reproducible and drift is visible.",
      },
      {
        step: "Automate delivery",
        detail:
          "Build, test and deploy pipelines, with migrations applied as a gated step rather than a manual one.",
      },
      {
        step: "Instrument",
        detail:
          "Logs, run metrics and failure alerting wired in at build time, not retrofitted after an incident.",
      },
      {
        step: "Write the runbook",
        detail:
          "Start, stop, restore, rotate credentials, and what to do when a load half-completes — documented for whoever is on call.",
      },
    ],
    capabilities: [
      "Containerisation and service packaging",
      "Infrastructure as code",
      "CI/CD pipeline engineering",
      "Deployment and migration automation",
      "Monitoring, logging and alerting",
      "GPU and inference host provisioning",
      "Operational runbooks and recovery procedures",
    ],
    technologies: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "Python",
      "Redis",
      "n8n",
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
    ],
    outcomes: [
      "Environments rebuildable from a repository rather than from memory",
      "Deployments that are repeatable, logged and reversible",
      "Failures that announce themselves instead of being found in the output",
    ],
    relatedSolutions: ["enterprise-ai-deployment", "intelligent-automation"],
    seoTitle: "Infrastructure & DevOps Engineering — Kubernetes, Terraform, CI/CD | Baseline AI",
    seoDescription:
      "Docker, Kubernetes, Terraform, CI/CD, infrastructure automation, monitoring and deployment engineering for enterprise data and AI workloads.",
  },

  // ───────────────────────── Column B — Data, AI & Software Engineering
  {
    slug: "enterprise-data-engineering-analytics",
    column: "b",
    name: "Enterprise Data Engineering & Analytics",
    menuBlurb: "SAP integration, ETL/ELT, lakehouse architecture, Snowflake, Fabric and Power BI.",
    icon: "M4 19h16M7 19V9m5 10V5m5 14v-7",
    tagline:
      "Deterministic pipelines, reconciled output, and a rule register instead of a spreadsheet.",
    lead: "The core of what we do: taking enterprise data out of SAP exports, ERPs, operational systems and spreadsheets, and turning it into a governed pipeline whose output Finance and Operations will actually sign their name to.",
    problem:
      "Enterprise reporting frequently runs on an analyst, a workbook and a monthly deadline. It is repeatable in principle and manual in practice — which makes it unauditable in practice. When a number is questioned, there is no record of which rule produced it, only someone's memory of what they did that month.",
    approach: [
      {
        step: "Extract",
        detail:
          "Source data ingested as it actually arrives — SAP report exports, ERP extracts, operational files, APIs.",
      },
      {
        step: "Register the rules",
        detail:
          "Each business rule is extracted and logged individually; anything ambiguous becomes an open question for the owner rather than an assumption.",
      },
      {
        step: "Compute",
        detail:
          "A governed calculation engine applies the rules in a stated order, every run, whoever triggers it.",
      },
      {
        step: "Reconcile",
        detail:
          "An independent implementation recomputes the same figures and the two are diffed, so an error has to occur twice in the same direction to escape.",
      },
      {
        step: "Publish",
        detail:
          "Output delivered in the shape the business already reports in — the existing workbook format, a dashboard, or a semantic model.",
      },
    ],
    capabilities: [
      "SAP data extraction and integration",
      "ETL/ELT and enterprise data pipelines",
      "Lakehouse and warehouse architecture",
      "Business-rule extraction and rule registers",
      "Independent reconciliation engines",
      "Power BI and semantic modelling",
      "Manufacturing and finance analytics",
    ],
    technologies: [
      "SAP ECC & S/4HANA exports",
      "SQL Server",
      "PostgreSQL",
      "Snowflake",
      "Databricks",
      "Microsoft Fabric",
      "Power BI",
      "Python",
      "n8n",
    ],
    outcomes: [
      "Output reconciled against an independent calculation path on every run",
      "Every column traceable to a named, confirmable business rule",
      "A pipeline that behaves the same way regardless of who runs it",
    ],
    relatedSolutions: [
      "enterprise-data-engineering",
      "sap-data-integration-analytics",
      "finance-operations",
    ],
    relatedWork: [
      "sap-exports-manufacturing-intelligence-platform",
      "enterprise-data-quality-reconciliation-engine",
      "spreadsheet-to-intelligent-business-applications",
    ],
    seoTitle: "Enterprise Data Engineering & Analytics — SAP Data Integration | Baseline AI",
    seoDescription:
      "SAP data integration, ETL/ELT, enterprise data pipelines, lakehouse architecture, Snowflake, Databricks, Microsoft Fabric and Power BI — engineered as deterministic, reconciled pipelines.",
  },
  {
    slug: "enterprise-ai-agentic-ai",
    column: "b",
    name: "Enterprise AI & Agentic AI",
    menuBlurb: "Generative AI, LLM applications, agents, RAG and enterprise AI integration.",
    icon: "M12 4a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-6 0v-1a3 3 0 0 1 0-6V7a3 3 0 0 1 3-3Zm-6 7H4m16 0h-2M12 4V2m0 20v-2",
    tagline: "Models draft. Named humans decide. Everything is attributable.",
    lead: "We build LLM and agentic systems that retrieve from governed data, produce a draft or a recommendation, and hand it to an accountable reviewer. No autonomous write into a system of record, and every output tied to the model version and prompt that produced it.",
    problem:
      "Enterprise AI projects stall for two reasons: the model is given data nobody governs, or it is given authority nobody is willing to underwrite. Both are architecture failures, not model failures — and both are fixable before a single prompt is written.",
    approach: [
      {
        step: "Scope the retrieval",
        detail:
          "The system sees only the data it is permissioned and scoped to see; retrieval boundaries are part of the design, not a later control.",
      },
      {
        step: "Constrain the output",
        detail:
          "Structured, schema-validated output rather than free text, so downstream systems can rely on its shape.",
      },
      {
        step: "Gate the action",
        detail: "Any write to a system of record passes through a named human approver.",
      },
      {
        step: "Pin and log",
        detail:
          "Model version, prompt version, retrieved context, output and reviewer are stored together for audit.",
      },
      {
        step: "Evaluate",
        detail:
          "Accuracy measured against a defined rubric on representative cases — before the system is put in front of anyone who depends on it.",
      },
    ],
    capabilities: [
      "LLM application engineering",
      "AI agents and agentic workflows",
      "Retrieval-augmented generation over governed data",
      "Document intelligence and extraction",
      "Human-approval workflows for write actions",
      "Model version pinning, audit logging and evaluation",
      "Custom MCP server development",
    ],
    technologies: [
      "OpenAI",
      "Anthropic",
      "Open and regionally-hosted models",
      "Python",
      "Redis",
      "PostgreSQL",
      "n8n",
      "Docker",
    ],
    outcomes: [
      "Every output attributable to a model version, prompt and reviewer",
      "No autonomous write to a system of record",
      "Measured accuracy against a stated rubric rather than a demo impression",
    ],
    relatedSolutions: [
      "ai-agentic-systems",
      "document-intelligence",
      "custom-mcp-server-development",
      "enterprise-ai-deployment",
    ],
    relatedWork: ["ai-consultation-quality-revenue-acceleration"],
    seoTitle: "Enterprise AI & Agentic AI — LLM Applications, Agents and RAG | Baseline AI",
    seoDescription:
      "Generative AI, LLM applications, AI agents, retrieval-augmented generation, intelligent automation and enterprise AI integration — engineered with human approval gates and full attribution.",
  },
  {
    slug: "computer-vision-industrial-ai",
    column: "b",
    name: "Computer Vision & Industrial AI",
    menuBlurb: "Visual inspection, assembly-line defect detection and quality intelligence.",
    icon: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Zm10-2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
    tagline: "Inspection that holds up when the line speeds up and the lighting changes.",
    lead: "Vision systems for manufacturing quality: defect detection on a moving line, visual inspection against a defined standard, and the operator workflow that decides what happens when the model is unsure.",
    problem:
      "A vision model that performs well on a curated dataset frequently fails on the line, because the line is not curated — lighting drifts, parts present at new angles, and a defect class that appeared twice in training appears hourly in production. The engineering problem is the operating envelope, not the architecture.",
    approach: [
      {
        step: "Define the standard",
        detail:
          "What counts as a defect, decided with the quality function and written down as a classifiable specification, not an example set.",
      },
      {
        step: "Characterise the envelope",
        detail:
          "Lighting, presentation, line speed, part variants and the conditions under which the system is allowed to answer at all.",
      },
      {
        step: "Build and evaluate",
        detail:
          "Model trained and measured per defect class, with false-accept and false-reject reported separately — the two have very different costs.",
      },
      {
        step: "Design the handoff",
        detail:
          "Low-confidence cases route to an operator rather than being forced into a verdict; the escalation path is part of the system.",
      },
      {
        step: "Deploy at the edge",
        detail:
          "Inference close to the line, with results logged for traceability and model versions pinned per deployment.",
      },
      {
        step: "Monitor drift",
        detail:
          "Live performance tracked against the evaluation baseline so degradation surfaces before quality does.",
      },
    ],
    capabilities: [
      "Assembly-line defect detection",
      "Automated visual inspection",
      "Production anomaly detection",
      "Quality intelligence and defect analytics",
      "Edge inference deployment",
      "Operator escalation workflows",
      "Model drift monitoring",
    ],
    technologies: [
      "Python",
      "Computer vision models",
      "Docker",
      "GPU inference hosts",
      "Edge deployment",
      "PostgreSQL",
    ],
    outcomes: [
      "False-accept and false-reject measured and reported separately per defect class",
      "An explicit operating envelope, and an escalation path outside it",
      "Inspection results logged and traceable to a pinned model version",
    ],
    relatedSolutions: [
      "industrial-ai-vision",
      "quality-assurance-automation",
      "manufacturing-operations-visibility",
    ],
    seoTitle: "Computer Vision & Industrial AI — Assembly Line Defect Detection | Baseline AI",
    seoDescription:
      "Industrial vision AI for manufacturing: visual inspection, assembly-line defect detection, production anomaly detection and quality intelligence, with measured false-accept and false-reject rates.",
  },
  {
    slug: "custom-software-development",
    column: "b",
    name: "Custom Software Development",
    menuBlurb: "Enterprise applications, APIs, workflow systems and software modernisation.",
    icon: "M8 8 4 12l4 4m8-8 4 4-4 4m-2-11-4 14",
    tagline: "When the process is the competitive advantage, the software has to fit the process.",
    lead: "Purpose-built applications for workflows no package supports: review and approval systems, operational dashboards, internal tools, APIs and the modernisation of applications that still run the business but can no longer be changed safely.",
    problem:
      "Businesses with genuinely distinctive operations end up with two bad options: bend the process to fit a package, or run it in spreadsheets and email. Both work until the volume rises, and then both produce the same symptom — the people who understand the process become the only control over it.",
    approach: [
      {
        step: "Model the domain",
        detail:
          "The real entities, states and transitions the business runs on — before any screen is designed.",
      },
      {
        step: "Design the workflow",
        detail:
          "The steps work actually moves through, including the exceptions, which are where packaged software usually gives up.",
      },
      {
        step: "Build the interfaces",
        detail:
          "Tools shaped around the job rather than the data model, so the people doing the work will actually use them.",
      },
      {
        step: "Integrate",
        detail:
          "Connected to the systems around it, with writes to systems of record deliberately gated.",
      },
      {
        step: "Instrument and hand over",
        detail:
          "Logging, audit trail, deployment pipeline and documentation, so the system outlives the engagement.",
      },
    ],
    capabilities: [
      "Enterprise and internal applications",
      "Review, approval and workflow systems",
      "Operations dashboards and portals",
      "API design and integration layers",
      "Legacy application modernisation",
      "AI-native application engineering",
    ],
    technologies: [
      "Python",
      "TypeScript / React",
      "PostgreSQL",
      "SQL Server",
      "Redis",
      "Docker",
      "n8n",
    ],
    outcomes: [
      "Software shaped around the workflow rather than the workflow around a package",
      "Exception handling designed in, not bolted on",
      "An auditable system of work instead of an institutional memory",
    ],
    relatedSolutions: [
      "custom-software",
      "legacy-application-modernisation",
      "intelligent-automation",
    ],
    relatedWork: [
      "spreadsheet-to-intelligent-business-applications",
      "intelligent-inventory-reconciliation",
      "financial-intelligence-platform",
    ],
    seoTitle: "Custom Software Development — Enterprise Applications & APIs | Baseline AI",
    seoDescription:
      "Enterprise applications, APIs, workflow systems, custom business platforms and legacy software modernisation — built around the process, with audit trails and gated writes.",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesInColumn = (column: "a" | "b") => services.filter((s) => s.column === column);
