import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CALENDLY_URL } from "@/components/site/Nav";
import { SERVICE_COLUMNS, servicesInColumn } from "@/data/services";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Cloud, Data, AI & Software Engineering | Baseline AI" },
      {
        name: "description",
        content:
          "Baseline AI services across cloud consulting and architecture, cloud migration, data platform modernisation, DevOps, enterprise data engineering, enterprise and agentic AI, industrial vision AI and custom software development.",
      },
      { property: "og:title", content: "Services — Baseline AI" },
      {
        property: "og:description",
        content:
          "Architecture through development, implementation and production deployment. Cloud agnostic. AI native. Enterprise ready.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesIndexPage,
});

function ServicesIndexPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title={
          <>
            From architecture <span className="text-muted-foreground">to production.</span>
          </>
        }
        lead="We take a business problem through architecture, development, implementation and deployment. Eight services across two engineering disciplines — selected to fit the problem, not to fill a statement of work."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/technology" className="btn-ghost">
            Technology ecosystem
          </Link>
        </div>
      </PageHero>

      <section className="container-x pb-24">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          {(["a", "b"] as const).map((col) => (
            <div key={col}>
              <Reveal>
                <div className="border-b border-white/5 pb-6">
                  <h2 className="text-display text-2xl md:text-3xl">{SERVICE_COLUMNS[col].name}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{SERVICE_COLUMNS[col].blurb}</p>
                </div>
              </Reveal>
              <div className="mt-8 grid gap-5">
                {servicesInColumn(col).map((s, i) => (
                  <Reveal key={s.slug} delay={i * 50}>
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="card-dark group block p-7"
                    >
                      <div className="flex items-start gap-4">
                        <ServiceIcon
                          d={s.icon}
                          className="mt-0.5 h-5 w-5 shrink-0 text-purple-soft"
                        />
                        <div>
                          <h3 className="text-lg font-medium tracking-tight">{s.name}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {s.menuBlurb}
                          </p>
                          <p className="mt-4 text-sm text-purple-soft transition-colors group-hover:text-white">
                            Explore service →
                          </p>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x border-t border-white/5 py-24">
        <Reveal>
          <div className="text-eyebrow">How we engage</div>
          <h2 className="text-display mt-5 max-w-3xl text-3xl md:text-5xl">
            Understand → Architect → Engineer → Deploy → Optimise.
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            The same sequence regardless of which services are involved. The first stage is always
            the business problem, and it is never skipped to get to the technology faster.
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
