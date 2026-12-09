import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CALENDLY_URL } from "@/components/site/Nav";
import { caseStudyBySlug, caseStudies, type CaseStudy } from "@/data/case-studies";
import { solutions } from "@/data/solutions";

/**
 * PUBLIC-SURFACE RULE (do not reintroduce):
 * this page renders no status badge, stage label, progress indicator or disclosure banner.
 * Project maturity is conveyed by the accuracy of the copy itself, which must never be
 * upgraded into a production, outcome or customer-approval claim it cannot support.
 */

const SOLUTION_REDIRECTS: Record<string, string> = {
  "enterprise-data-foundation-manufacturing": "enterprise-data-engineering",
  "enterprise-knowledge-intelligence-mcp": "enterprise-ai-deployment",
  "enterprise-ai-deployment-existing-it": "enterprise-ai-deployment",
  "industrial-ai-vision-manufacturing-quality": "industrial-ai-vision",
  "multi-agent-enterprise-workflows": "ai-agentic-systems",
  "ai-assisted-pharmaceutical-documentation-qa": "pharmaceutical-documentation-qa",
  "enterprise-data-ai-platform-architecture": "enterprise-ai-architecture",
};

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const target = SOLUTION_REDIRECTS[params.slug];
    if (target)
      throw redirect({ to: "/solutions/$slug", params: { slug: target }, statusCode: 301 });
    const c = caseStudyBySlug(params.slug);
    if (!c || c.category !== "implementation") throw notFound();
    return { c };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [{ title: "Not found — Baseline AI" }, { name: "robots", content: "noindex" }],
      };
    const { c } = loaderData;
    return {
      meta: [
        { title: `${c.title} — Baseline AI` },
        { name: "description", content: c.tagline },
        { property: "og:title", content: `${c.title} — Baseline AI` },
        { property: "og:description", content: c.tagline },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/work/${c.slug}` },
      ],
      links: [{ rel: "canonical", href: `/work/${c.slug}` }],
    };
  },
  component: WorkPage,
  notFoundComponent: () => (
    <SiteLayout>
      <PageHero eyebrow="Project" title="Project not found" />
    </SiteLayout>
  ),
});

function WorkPage() {
  const { c } = Route.useLoaderData() as { c: CaseStudy };
  const related = caseStudies.filter(
    (x) => c.relatedCaseStudies?.includes(x.slug) && x.category === "implementation",
  );
  const relatedSolutions = solutions.filter((s) => c.relatedCapabilities?.includes(s.slug));

  return (
    <SiteLayout>
      <PageHero eyebrow="Engineering work" title={c.title} lead={c.tagline}>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/work" className="btn-ghost">
            All work
          </Link>
        </div>
      </PageHero>

      {/* 1 — Project overview */}
      <section className="container-x max-w-3xl py-16">
        <Reveal>
          <div className="text-eyebrow">Project overview</div>
          <p className="mt-5 text-lg leading-relaxed text-foreground/90">
            {c.sections.businessContext}
          </p>
        </Reveal>
      </section>

      {/* 2 — Business challenge */}
      <section className="container-x max-w-3xl space-y-12 border-t border-white/5 py-16">
        <Reveal>
          <div className="text-eyebrow">Business challenge</div>
          <p className="mt-5 text-foreground/90">{c.sections.operationalProblem}</p>
        </Reveal>
        <Reveal>
          <div className="text-eyebrow">Why existing approaches fall short</div>
          <p className="mt-5 text-foreground/90">{c.sections.whyInsufficient}</p>
        </Reveal>
      </section>

      {/* 3 — Solution architecture */}
      <section className="container-x border-t border-white/5 py-16">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <div className="text-eyebrow">Solution architecture</div>
            <p className="mt-5 text-foreground/90">{c.sections.proposedSolution}</p>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <div className="hairline surface-1 mt-10 rounded-3xl p-6 md:p-10">
            <pre className="overflow-x-auto whitespace-pre font-mono text-[11px] leading-relaxed text-foreground/80 md:text-xs">
              {c.sections.architectureDiagram}
            </pre>
          </div>
        </Reveal>
        {c.architecture.length > 0 && (
          <Reveal delay={80}>
            <ol className="mt-6 grid gap-3 md:grid-cols-4">
              {c.architecture.map((a, i) => (
                <li key={a} className="rounded-xl border border-white/10 bg-black/40 p-4">
                  <div className="text-[10px] text-muted-foreground">Stage {i + 1}</div>
                  <div className="mt-1 text-sm font-medium">{a}</div>
                </li>
              ))}
            </ol>
          </Reveal>
        )}
      </section>

      {/* 4 — Engineering and implementation */}
      <section className="container-x max-w-3xl space-y-14 border-t border-white/5 py-16">
        <Reveal>
          <div className="text-eyebrow">Data and application integration</div>
          <p className="mt-5 text-foreground/90">{c.sections.integrations}</p>
        </Reveal>

        <Reveal>
          <div className="text-eyebrow">End-to-end workflow</div>
          <ol className="mt-6 space-y-5">
            {c.sections.workflow.map((w, i) => (
              <li key={w.step} className="flex gap-4">
                <div className="text-display w-8 shrink-0 text-lg text-purple-soft/80">{i + 1}</div>
                <div>
                  <div className="text-sm font-medium">{w.step}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{w.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          <div className="text-eyebrow">Engineering methodology</div>
          <p className="mt-5 text-foreground/90">{c.sections.methodology}</p>
        </Reveal>

        <Reveal>
          <div className="text-eyebrow">Security and governance</div>
          <p className="mt-5 text-foreground/90">{c.sections.security}</p>
        </Reveal>

        <Reveal>
          <div className="text-eyebrow">Deployment approach</div>
          <p className="mt-5 text-foreground/90">{c.sections.deployment}</p>
        </Reveal>
      </section>

      {/* 5 + 6 — Key capabilities and technology ecosystem */}
      <section className="container-x border-t border-white/5 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <div className="text-eyebrow">Key capabilities</div>
              <p className="mt-5 max-w-xl text-foreground/90">{c.sections.challenge}</p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={80}>
              <div className="text-eyebrow">Technology ecosystem</div>
              <ul className="mt-6 grid gap-2">
                {c.sections.techStack.map((t) => (
                  <li
                    key={t}
                    className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-foreground/90"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-muted-foreground/60">
                <Link to="/technology" className="text-purple-soft hover:text-white">
                  See the full technology ecosystem →
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7 — Business value */}
      <section className="container-x border-t border-white/5 py-16">
        <Reveal>
          <h2 className="text-display text-3xl md:text-5xl">Business value</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {c.sections.benefits.map((b, i) => (
            <Reveal key={b} delay={i * 60}>
              <div className="card-dark h-full p-6">
                <p className="text-sm leading-relaxed text-foreground/90">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8 — Related solutions and work */}
      {(related.length > 0 || relatedSolutions.length > 0) && (
        <section className="container-x border-t border-white/5 py-16">
          <div className="grid gap-10 md:grid-cols-2">
            {related.length > 0 && (
              <div>
                <div className="text-eyebrow">Related work</div>
                <div className="mt-5 grid gap-3">
                  {related.map((r) => (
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
            {relatedSolutions.length > 0 && (
              <div>
                <div className="text-eyebrow">Related solutions</div>
                <div className="mt-5 grid gap-3">
                  {relatedSolutions.map((s) => (
                    <Link
                      key={s.slug}
                      to="/solutions/$slug"
                      params={{ slug: s.slug }}
                      className="card-dark block p-5"
                    >
                      <div className="text-base font-medium">{s.title}</div>
                      <p className="mt-1.5 text-sm text-muted-foreground">{s.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9 — Contact CTA */}
      <section className="container-x border-t border-white/5 py-20">
        <Reveal>
          <h2 className="text-display max-w-2xl text-3xl md:text-5xl">
            Want to talk about something like this?
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Book a Strategy Call
          </a>
          <Link to="/work" className="btn-ghost">
            All work
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
