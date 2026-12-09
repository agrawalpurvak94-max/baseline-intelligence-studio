import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { CALENDLY_URL } from "@/components/site/Nav";
import { serviceBySlug, type Service } from "@/data/services";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/case-studies";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = serviceBySlug(params.slug);
    if (!s) throw notFound();
    return { s };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [{ title: "Not found — Baseline AI" }, { name: "robots", content: "noindex" }],
      };
    const { s } = loaderData;
    return {
      meta: [
        { title: s.seoTitle },
        { name: "description", content: s.seoDescription },
        { property: "og:title", content: `${s.name} — Baseline AI` },
        { property: "og:description", content: s.tagline },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/services/${s.slug}` },
      ],
      links: [{ rel: "canonical", href: `/services/${s.slug}` }],
    };
  },
  component: ServicePage,
  notFoundComponent: () => (
    <SiteLayout>
      <PageHero eyebrow="Service" title="Service not found" />
    </SiteLayout>
  ),
});

function ServicePage() {
  const { s } = Route.useLoaderData() as { s: Service };
  const relatedSolutions = solutions.filter((x) => s.relatedSolutions?.includes(x.slug));
  const relatedWork = caseStudies.filter(
    (x) => s.relatedWork?.includes(x.slug) && x.category === "implementation",
  );

  return (
    <SiteLayout>
      <PageHero eyebrow={s.name} title={s.tagline} lead={s.lead}>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/services" className="btn-ghost">
            All services
          </Link>
        </div>
      </PageHero>

      {/* The business problem */}
      <section className="container-x max-w-3xl py-16">
        <Reveal>
          <div className="text-eyebrow">The problem</div>
          <p className="mt-5 text-lg leading-relaxed text-foreground/90">{s.problem}</p>
        </Reveal>
      </section>

      {/* Approach */}
      <section className="container-x border-t border-white/5 py-20">
        <Reveal>
          <div className="text-eyebrow">How we approach it</div>
          <h2 className="text-display mt-5 max-w-2xl text-3xl md:text-4xl">
            The implementation sequence.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {s.approach.map((a, i) => (
            <Reveal key={a.step} delay={i * 50}>
              <li className="border-t border-white/10 pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-display text-xl text-purple-soft/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-medium">{a.step}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Capabilities + technology — asymmetric, not a uniform card grid */}
      <section className="container-x border-t border-white/5 py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <div className="text-eyebrow">What this includes</div>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {s.capabilities.map((c) => (
                  <li
                    key={c}
                    className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-foreground/90"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={80}>
              <div className="text-eyebrow">Technology</div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.technologies.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground/60">
                Platform selection is driven by your architecture and existing investments.{" "}
                <Link to="/technology" className="text-purple-soft hover:text-white">
                  See the technology ecosystem →
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="container-x border-t border-white/5 py-20">
        <Reveal>
          <div className="text-eyebrow">What you get</div>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {s.outcomes.map((o, i) => (
            <Reveal key={o} delay={i * 60}>
              <div className="card-dark h-full p-6">
                <ServiceIcon d={s.icon} className="h-5 w-5 text-purple-soft/70" />
                <p className="mt-4 text-sm leading-relaxed text-foreground/90">{o}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {(relatedSolutions.length > 0 || relatedWork.length > 0) && (
        <section className="container-x border-t border-white/5 py-20">
          <div className="grid gap-12 md:grid-cols-2">
            {relatedSolutions.length > 0 && (
              <div>
                <Reveal>
                  <div className="text-eyebrow">Related solutions</div>
                </Reveal>
                <div className="mt-6 grid gap-3">
                  {relatedSolutions.map((r) => (
                    <Link
                      key={r.slug}
                      to="/solutions/$slug"
                      params={{ slug: r.slug }}
                      className="card-dark block p-5"
                    >
                      <div className="text-base font-medium">{r.title}</div>
                      <p className="mt-1.5 text-sm text-muted-foreground">{r.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {relatedWork.length > 0 && (
              <div>
                <Reveal>
                  <div className="text-eyebrow">Related work</div>
                </Reveal>
                <div className="mt-6 grid gap-3">
                  {relatedWork.map((r) => (
                    <Link
                      key={r.slug}
                      to="/work/$slug"
                      params={{ slug: r.slug }}
                      className="card-dark block p-5"
                    >
                      <div className="text-base font-medium">{r.title}</div>
                      <p className="mt-1.5 text-sm text-muted-foreground">{r.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="container-x border-t border-white/5 py-24">
        <Reveal>
          <h2 className="text-display max-w-2xl text-3xl md:text-5xl">
            Let's start with the problem, not the platform.
          </h2>
        </Reveal>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/services" className="btn-ghost">
            All services
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
