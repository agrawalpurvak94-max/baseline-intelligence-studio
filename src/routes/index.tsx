import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { PurpleAurora } from "@/components/site/Background";
import { HeroField } from "@/components/site/HeroField";
import { ScrollStory } from "@/components/site/ScrollStory";
import { Reveal } from "@/components/site/Reveal";
import { TechEcosystem } from "@/components/site/TechEcosystem";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { CALENDLY_URL, LINKEDIN_URL } from "@/components/site/Nav";
import { caseStudyBySlug } from "@/data/case-studies";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Baseline AI — Enterprise AI & Engineering | From Complexity to Intelligence" },
      {
        name: "description",
        content:
          "Baseline AI designs, builds and deploys intelligent enterprise solutions across Data, AI, Cloud and Software. Cloud agnostic. AI native. Enterprise ready.",
      },
      { property: "og:title", content: "Baseline AI — Enterprise AI & Engineering" },
      {
        property: "og:description",
        content:
          "We design, build and deploy intelligent enterprise solutions across Data, AI, Cloud and Software. Cloud agnostic. AI native. Enterprise ready.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <ScrollStory />
      <WhatWeDo />
      <SolutionsPreview />
      <SelectedWork />
      <TechEcosystem />
      <HowWeWork />
      <Founder />
      <FinalCTA />
    </SiteLayout>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <PurpleAurora className="opacity-70" />
      <HeroField />
      <div className="container-x relative z-10 flex min-h-[100svh] flex-col items-center justify-center text-center">
        <Reveal>
          <div className="text-eyebrow">Baseline AI — Enterprise AI &amp; Engineering</div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="text-hero mt-8 max-w-6xl text-balance">
            FROM COMPLEXITY
            <br />
            <span className="bg-gradient-to-b from-white via-white to-purple-soft/70 bg-clip-text text-transparent">
              TO INTELLIGENCE.
            </span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-display mt-7 text-xl text-foreground/80 md:text-3xl">
            Engineering AI. Transforming enterprise.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <p className="mt-7 max-w-xl text-balance text-base text-muted-foreground md:text-lg">
            We design, build and deploy intelligent business systems across Data, AI, Cloud and
            Software — from modernising enterprise data platforms to putting AI applications into
            production.
          </p>
        </Reveal>
        <Reveal delay={340}>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.28em] text-purple-soft/90">
            Cloud agnostic &nbsp;·&nbsp; AI native &nbsp;·&nbsp; Enterprise ready
          </p>
        </Reveal>
        <Reveal delay={420}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/solutions" className="btn-primary justify-center">
                Explore our solutions
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link to="/work" className="btn-ghost justify-center">
                Explore our work
              </Link>
            </div>
            <button
              onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })}
              className="group inline-flex items-center gap-2 text-xs tracking-[0.28em] text-white/50 transition-colors hover:text-white/90"
            >
              SEE HOW WE WORK
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform group-hover:translate-y-0.5"
              >
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- WHAT WE DO ---------------- */
const CAPABILITY_AREAS = [
  {
    name: "Cloud & Platform Engineering",
    blurb:
      "Cloud strategy and architecture, enterprise migration, and the infrastructure and DevOps layer that keeps it running.",
    to: "cloud-consulting-architecture",
    icon: "M4 17h12a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.6-1.4A3.2 3.2 0 0 0 4 17Z M12 20v-3M8 20v-2M16 20v-2",
    span: "md:col-span-4",
  },
  {
    name: "Data Engineering & Analytics",
    blurb:
      "SAP integration, enterprise pipelines, lakehouse and warehouse modernisation, and governed reporting.",
    to: "enterprise-data-engineering-analytics",
    icon: "M4 19h16M7 19V9m5 10V5m5 14v-7",
    span: "md:col-span-2",
  },
  {
    name: "Enterprise AI & Automation",
    blurb:
      "LLM applications, agentic workflows and document intelligence — with human approval gates.",
    to: "enterprise-ai-agentic-ai",
    icon: "M12 4a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-6 0v-1a3 3 0 0 1 0-6V7a3 3 0 0 1 3-3Zm-6 7H4m16 0h-2M12 4V2m0 20v-2",
    span: "md:col-span-2",
  },
  {
    name: "Custom Software & Industrial AI",
    blurb: "Purpose-built enterprise applications, and vision systems for manufacturing quality.",
    to: "custom-software-development",
    icon: "M8 8 4 12l4 4m8-8 4 4-4 4m-2-11-4 14",
    span: "md:col-span-4",
  },
];

function WhatWeDo() {
  return (
    <section className="relative border-t border-white/5 py-28 md:py-40">
      <div className="container-x">
        <Reveal>
          <div className="text-eyebrow">What we do</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-display mt-6 max-w-4xl text-4xl md:text-6xl">
            FOUR DISCIPLINES.
            <br />
            <span className="text-muted-foreground">ONE ENGINEERING STANDARD.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-2xl text-muted-foreground">
            We take a business problem from architecture through development, implementation and
            production deployment — using the technology that fits the requirement, not a fixed
            stack.
          </p>
        </Reveal>

        {/* Asymmetric: two wide, two narrow */}
        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {CAPABILITY_AREAS.map((a, i) => (
            <Reveal key={a.name} delay={i * 60} className={a.span}>
              <Link
                to="/services/$slug"
                params={{ slug: a.to }}
                className="card-dark group flex h-full flex-col p-8"
              >
                <ServiceIcon d={a.icon} className="h-6 w-6 text-purple-soft" />
                <h3 className="text-display mt-6 text-2xl md:text-3xl">{a.name}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {a.blurb}
                </p>
                <span className="mt-auto pt-6 text-sm text-purple-soft transition-colors group-hover:text-white">
                  Explore →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <div className="mt-10">
            <Link to="/services" className="btn-ghost">
              All services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- SOLUTIONS ---------------- */
const SOLUTION_PILLARS = [
  {
    name: "Manufacturing Intelligence",
    blurb: "MIS automation, production reporting, reconciliation and operational visibility.",
    slug: "manufacturing-operations-visibility",
  },
  {
    name: "Enterprise Data Modernisation",
    blurb: "SAP integration, lakehouse platforms and governed analytics.",
    slug: "enterprise-data-engineering",
  },
  {
    name: "Industrial AI & Vision AI",
    blurb: "Assembly-line defect monitoring, automated inspection and quality intelligence.",
    slug: "industrial-ai-vision",
  },
  {
    name: "Enterprise AI & Automation",
    blurb: "Agentic workflows, document intelligence and intelligent business applications.",
    slug: "ai-agentic-systems",
  },
];

function SolutionsPreview() {
  return (
    <section className="relative border-t border-white/5 py-28 md:py-36">
      <div className="container-x">
        <Reveal>
          <div className="text-eyebrow">Solutions</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-display mt-6 max-w-3xl text-4xl md:text-6xl">
            Organised around the problem,
            <br />
            <span className="text-muted-foreground">not the technology.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] md:grid-cols-2">
          {SOLUTION_PILLARS.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <Link
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="surface-1 group flex h-full flex-col p-8 transition-colors hover:bg-white/[0.045] md:p-10"
              >
                <h3 className="text-display text-2xl md:text-3xl">{s.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
                <span className="mt-6 text-sm text-purple-soft transition-colors group-hover:text-white">
                  Explore →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <div className="mt-10">
            <Link to="/solutions" className="btn-ghost">
              All solutions
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- SELECTED WORK ---------------- */
const WORK_SLUGS = [
  "sap-exports-manufacturing-intelligence-platform",
  "intelligent-inventory-reconciliation",
  "ai-consultation-quality-revenue-acceleration",
  "financial-intelligence-platform",
];

function SelectedWork() {
  const proof = [
    { m: "17,061 FORMULAS", l: "Reverse-engineered into one deterministic engine" },
    { m: "858 TESTS", l: "Backing the calculation engine, automated" },
    { m: "95 DECISIONS", l: "Individually logged, not bulk-assumed" },
  ];
  const items = WORK_SLUGS.map((s) => caseStudyBySlug(s)).filter(Boolean);

  return (
    <section className="relative overflow-hidden border-t border-white/5 py-32 md:py-44">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in oklab, var(--purple-deep) 32%, transparent), transparent 70%)",
            filter: "blur(90px)",
          }}
        />
      </div>
      <div className="container-x relative">
        <Reveal>
          <div className="text-eyebrow">Selected work</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-display mt-6 max-w-4xl text-5xl md:text-7xl">
            A SPREADSHEET
            <br />
            <span className="text-muted-foreground">BECOMES AN ENGINE.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-2xl text-muted-foreground">
            A pharmaceutical manufacturer's month-end reporting ran on a 25-tab workbook no one
            could fully audit. We reverse-engineered it into a deterministic SQL Server engine —
            every rule traced, every number reconciled against an independent calculation path.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {proof.map((p, i) => (
            <Reveal key={p.m} delay={200 + i * 80}>
              <div className="card-dark flex h-full flex-col justify-between gap-4 p-6">
                <div className="text-display bg-gradient-to-r from-white to-purple-soft bg-clip-text text-2xl text-transparent md:text-3xl">
                  {p.m}
                </div>
                <div className="text-sm text-muted-foreground">{p.l}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {items.map((c, i) =>
            c ? (
              <Reveal key={c.slug} delay={i * 60}>
                <Link
                  to="/work/$slug"
                  params={{ slug: c.slug }}
                  className="card-dark group flex h-full flex-col p-8"
                >
                  <h3 className="text-display text-xl md:text-2xl">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.tagline}</p>
                  <span className="mt-auto pt-6 text-sm text-purple-soft transition-colors group-hover:text-white">
                    Explore project →
                  </span>
                </Link>
              </Reveal>
            ) : null,
          )}
        </div>

        <Reveal delay={320}>
          <div className="mt-10">
            <Link to="/work" className="btn-ghost">
              All engineering work
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- HOW WE WORK ---------------- */
const STAGES = [
  {
    name: "Understand",
    detail:
      "The business problem, the process around it, and what success actually has to look like.",
  },
  {
    name: "Architect",
    detail: "The target design, the constraints it has to respect, and the trade-offs we rejected.",
  },
  {
    name: "Engineer",
    detail:
      "Built against a rule register, with reconciliation and tests, not against a deadline alone.",
  },
  {
    name: "Deploy",
    detail:
      "Into your environment, with the pipeline, monitoring and runbook it needs to be operated.",
  },
  {
    name: "Optimise",
    detail: "Measure what it does in practice, and improve the parts that matter.",
  },
];

function HowWeWork() {
  return (
    <section className="border-t border-white/5 py-28 md:py-36">
      <div className="container-x">
        <Reveal>
          <div className="text-eyebrow">How we work</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-display mt-6 max-w-3xl text-3xl md:text-5xl">
            Understand → Architect → Engineer → Deploy → Optimise.
          </h2>
        </Reveal>
        <ol className="mt-14 grid gap-8 md:grid-cols-3 lg:grid-cols-5">
          {STAGES.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <li className="border-t border-white/10 pt-5">
                <div className="font-mono text-[11px] tracking-[0.2em] text-purple-soft/80">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-3 text-base font-medium">{s.name}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- FOUNDER ---------------- */
function Founder() {
  return (
    <section className="relative border-t border-white/5 py-32 md:py-44">
      <div className="container-x">
        <Reveal>
          <h2 className="text-display max-w-4xl text-5xl md:text-7xl">
            BUSINESS THINKING.
            <br />
            <span className="text-muted-foreground">TECHNOLOGY EXECUTION.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid items-start gap-12 md:grid-cols-[auto_1fr]">
          <Reveal delay={120}>
            <div className="relative">
              <img
                src="/images/purvak-agrawal.jpg"
                alt="Purvak, founder of Baseline AI"
                width={408}
                height={408}
                loading="lazy"
                className="h-56 w-56 rounded-2xl border border-white/10 object-cover"
              />
              <div
                className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(closest-side, color-mix(in oklab, var(--purple) 30%, transparent), transparent)",
                  filter: "blur(30px)",
                }}
              />
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="max-w-xl">
              <p className="text-display text-2xl leading-snug text-foreground/90 md:text-3xl">
                Baseline AI was founded on a simple belief:
                <br />
                <span className="text-muted-foreground">
                  Technology should adapt to how a business needs to work — not the other way
                  around.
                </span>
              </p>
              <div className="mt-10">
                <div className="text-sm font-medium text-foreground">Purvak</div>
                <div className="mt-1 text-sm text-muted-foreground">Founder, Baseline AI</div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-purple-soft transition-colors hover:text-white"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05A4.17 4.17 0 0 1 17.6 8.7c4 0 4.4 2.5 4.4 5.78V21h-4v-5.66c0-1.35-.03-3.08-1.9-3.08-1.9 0-2.2 1.46-2.2 2.98V21h-4V9Z" />
                  </svg>
                  Connect on LinkedIn
                </a>
              </div>
              <p className="mt-8 max-w-md text-sm text-muted-foreground">
                Professional experience across leading global technology environments, including
                Google and Microsoft.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FINAL CTA ---------------- */
function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setPos({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-white/5 py-40 md:py-56">
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-300"
        style={{
          background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, color-mix(in oklab, var(--purple) 35%, transparent), transparent 60%)`,
        }}
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="text-display mx-auto max-w-5xl text-5xl md:text-7xl lg:text-8xl">
            YOUR BUSINESS
            <br />
            <span className="bg-gradient-to-b from-white to-purple-soft bg-clip-text text-transparent">
              HAS THE DATA.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-display mt-10 text-2xl text-muted-foreground md:text-4xl">
            Let's put it to work.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <div className="mt-14">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-base"
            >
              Book a strategy conversation
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
