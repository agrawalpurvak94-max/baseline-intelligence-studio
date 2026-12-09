import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { TechGroups } from "@/components/site/TechEcosystem";
import { CALENDLY_URL } from "@/components/site/Nav";
import { deploymentTargets, ECOSYSTEM_POSITION, TRADEMARK_NOTICE } from "@/data/technology";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology Ecosystem — Cloud, Data & AI Platforms | Baseline AI" },
      {
        name: "description",
        content:
          "The cloud, enterprise data and AI ecosystems Baseline AI engineers on — AWS, Azure, Google Cloud, SAP, Snowflake, Databricks, OpenAI and Anthropic. Technology independent. Engineering driven.",
      },
      { property: "og:title", content: "Technology Ecosystem — Baseline AI" },
      {
        property: "og:description",
        content:
          "Technology independent. Engineering driven. The platforms we engineer enterprise solutions on.",
      },
      { property: "og:url", content: "/technology" },
    ],
    links: [{ rel: "canonical", href: "/technology" }],
  }),
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Technology ecosystem"
        title={
          <>
            Technology independent.{" "}
            <span className="text-muted-foreground">Engineering driven.</span>
          </>
        }
        lead={ECOSYSTEM_POSITION}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/services" className="btn-ghost">
            Our services
          </Link>
        </div>
      </PageHero>

      <section className="container-x pb-8">
        <TechGroups />
      </section>

      {/* Deployment targets — the cloud-agnostic claim, stated concretely */}
      <section className="container-x border-t border-white/5 py-24">
        <Reveal>
          <div className="text-eyebrow">Where we deploy</div>
          <h2 className="text-display mt-5 max-w-3xl text-3xl md:text-5xl">
            Your cloud, your data centre, <span className="text-muted-foreground">or both.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            Deployment target is a customer decision driven by data residency, existing investment
            and operational preference. We support enterprise deployments into:
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {deploymentTargets.map((t, i) => (
            <Reveal key={t} delay={i * 40}>
              <li className="hairline surface-1 flex items-center gap-3 rounded-xl px-5 py-4 text-sm">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-purple-soft" />
                {t}
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Affiliation clarification — deliberately explicit, do not remove */}
      <section className="container-x border-t border-white/5 py-20">
        <Reveal>
          <div className="hairline surface-1 max-w-3xl rounded-3xl p-7 md:p-10">
            <div className="text-eyebrow">Affiliation</div>
            <p className="mt-4 text-foreground/90">
              We are an independent engineering company. We hold no partner, reseller or
              certification status with the vendors named on this page, and we do not present
              ourselves as having one. Logos identify the ecosystems our engineering work spans.
            </p>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground/70">
              {TRADEMARK_NOTICE}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container-x border-t border-white/5 py-24">
        <Reveal>
          <h2 className="text-display max-w-2xl text-3xl md:text-5xl">
            Not sure which platform fits?
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            That is an architecture question, and it is the first one we answer — before any
            platform is committed to.
          </p>
        </Reveal>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/work" className="btn-ghost">
            Selected engineering work
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
