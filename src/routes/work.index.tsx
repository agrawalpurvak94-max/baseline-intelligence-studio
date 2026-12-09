import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CALENDLY_URL } from "@/components/site/Nav";
import { caseStudyBySlug, type CaseStudy } from "@/data/case-studies";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Selected Engineering Work — Enterprise AI & Data Engineering | Baseline AI" },
      {
        name: "description",
        content:
          "Selected engineering work by Baseline AI across manufacturing intelligence, SAP data integration, inventory reconciliation, finance operations and consultation intelligence.",
      },
      { property: "og:title", content: "Selected Engineering Work — Baseline AI" },
      {
        property: "og:description",
        content: "Engineering intelligent systems that solve real business problems.",
      },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkIndexPage,
});

/**
 * PUBLIC-SURFACE RULE (do not reintroduce):
 * no status badges, stage labels, progress indicators or internal delivery-stage notes
 * anywhere in the Work section. This is a portfolio of engineering capability, not a
 * project-management dashboard. Accuracy is maintained in the copy itself — nothing here
 * may be upgraded into a production, outcome or customer-approval claim.
 */

type CustomerGroup = {
  heading: string;
  blurb: string;
  slugs: string[];
};

const GROUPS: CustomerGroup[] = [
  {
    heading: "Pharmaceutical manufacturer — multi-plant operations",
    blurb:
      "One customer relationship spanning finance reporting, inventory valuation and the reconciliation engine underneath both. Each project is shown on its own, because each solved a distinct engineering problem.",
    slugs: [
      "sap-exports-manufacturing-intelligence-platform",
      "enterprise-data-quality-reconciliation-engine",
      "intelligent-inventory-reconciliation",
      "spreadsheet-to-intelligent-business-applications",
      "legacy-erp-process-modernisation",
    ],
  },
  {
    heading: "Elevate Now — consultation-led revenue operations",
    blurb:
      "Revenue generated inside live video consultations, with quality assurance engineered into the call itself rather than sampled afterwards.",
    slugs: ["ai-consultation-quality-revenue-acceleration"],
  },
  {
    heading: "Owner-managed group of businesses",
    blurb:
      "An individual managing several businesses, with automated financial visibility across accounts.",
    slugs: ["financial-intelligence-platform"],
  },
];

/** The four capability themes the portfolio speaks to. */
const THEMES: {
  name: string;
  blurb: string;
  to: string;
  slug: string;
  kind: "work" | "solution";
}[] = [
  {
    name: "Enterprise MIS AI",
    blurb: "SAP export families turned into one governed, reconciled calculation engine.",
    to: "/work/$slug",
    slug: "sap-exports-manufacturing-intelligence-platform",
    kind: "work",
  },
  {
    name: "Enterprise Inventory AI",
    blurb:
      "Inventory valuation reconciled against the customer's own workbook, discrepancy by discrepancy.",
    to: "/work/$slug",
    slug: "intelligent-inventory-reconciliation",
    kind: "work",
  },
  {
    name: "Finance Intelligence",
    blurb: "Bank alerts and statement PDFs consolidated into one deterministic-first pipeline.",
    to: "/work/$slug",
    slug: "financial-intelligence-platform",
    kind: "work",
  },
  {
    name: "Vision AI for Assembly-Line Defect Monitoring",
    blurb:
      "Visual inspection and defect detection on a moving line — a capability we engineer; see the solution for how we approach it.",
    to: "/solutions/$slug",
    slug: "industrial-ai-vision",
    kind: "solution",
  },
];

function CaseCard({ c, featured }: { c: CaseStudy; featured?: boolean }) {
  // Capability tags come from the project's own architecture labels — substantiated, not marketing.
  const tags = c.architecture.slice(0, 3);
  return (
    <Link
      to="/work/$slug"
      params={{ slug: c.slug }}
      className={`card-dark group flex h-full flex-col p-8 ${featured ? "md:p-12" : ""}`}
    >
      <h3 className={`text-display ${featured ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}>
        {c.title}
      </h3>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{c.tagline}</p>
      {tags.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-6 text-sm text-purple-soft transition-colors group-hover:text-white">
        Explore project →
      </div>
    </Link>
  );
}

function WorkIndexPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Selected engineering work"
        title={
          <>
            Engineering intelligent systems that{" "}
            <span className="text-muted-foreground">solve real business problems.</span>
          </>
        }
        lead="How Baseline AI approaches complex enterprise workflows, data engineering challenges and intelligent business applications through practical engineering and technology implementation. Customer identities are anonymised."
      />

      {/* Capability themes */}
      <section className="container-x py-12">
        <Reveal>
          <div className="text-eyebrow">What this portfolio covers</div>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {THEMES.map((t, i) => (
            <Reveal key={t.name} delay={i * 50}>
              {t.kind === "work" ? (
                <Link
                  to="/work/$slug"
                  params={{ slug: t.slug }}
                  className="card-dark group flex h-full flex-col p-6"
                >
                  <div className="text-base font-medium leading-snug">{t.name}</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.blurb}</p>
                </Link>
              ) : (
                <Link
                  to="/solutions/$slug"
                  params={{ slug: t.slug }}
                  className="card-dark group flex h-full flex-col p-6"
                >
                  <div className="text-base font-medium leading-snug">{t.name}</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.blurb}</p>
                </Link>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {GROUPS.map((g, gi) => {
        const items = g.slugs
          .map((s) => caseStudyBySlug(s))
          .filter((c): c is CaseStudy => Boolean(c));
        if (items.length === 0) return null;
        return (
          <section key={g.heading} className="container-x border-t border-white/5 py-16">
            <Reveal>
              <div className="text-eyebrow">{g.heading}</div>
              <p className="mt-3 max-w-2xl text-muted-foreground">{g.blurb}</p>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((c, i) => (
                <Reveal
                  key={c.slug}
                  delay={i * 60}
                  /* The grid child is this wrapper, so the column span must live here,
                     not on the card inside it. */
                  className={gi === 0 && i === 0 ? "md:col-span-2" : ""}
                >
                  <CaseCard c={c} featured={gi === 0 && i === 0} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      <section className="container-x border-t border-white/5 py-20">
        <Reveal>
          <div className="text-eyebrow">Solutions we build</div>
          <h2 className="text-display mt-4 max-w-2xl text-3xl md:text-5xl">
            The same engineering, applied to your operations.
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/solutions" className="btn-ghost">
            Explore solutions
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
